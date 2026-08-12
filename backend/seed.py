import json
from datetime import datetime
from pathlib import Path

from sqlalchemy import func, select

from app.database import Base, SessionLocal, engine
from app.models import Reward, Transaction, User


DATA_FILE = Path(__file__).parent / "data" / "transactions.json"


REWARDS = [
    {
        "name": "₹100 Cashback",
        "description": "Instant cashback reward.",
        "coin_cost": 200,
        "reward_type": "cashback",
    },
    {
        "name": "Amazon ₹250 Voucher",
        "description": "A digital shopping voucher.",
        "coin_cost": 500,
        "reward_type": "voucher",
    },
    {
        "name": "Swiggy ₹250 Voucher",
        "description": "A digital food delivery voucher.",
        "coin_cost": 500,
        "reward_type": "voucher",
    },
    {
        "name": "Flipkart ₹500 Voucher",
        "description": "A digital shopping voucher.",
        "coin_cost": 900,
        "reward_type": "voucher",
    },
    {
        "name": "Myntra ₹500 Voucher",
        "description": "A digital fashion voucher.",
        "coin_cost": 900,
        "reward_type": "voucher",
    },
]


def parse_timestamp(value):
    if isinstance(value, (int, float)):
        # Supports Unix seconds or milliseconds.
        seconds = value / 1000 if value > 10_000_000_000 else value
        return datetime.fromtimestamp(seconds)

    value = value.strip()

    # Format 1: ISO 8601
    # Example: 2025-10-03T21:03:27Z
    try:
        return datetime.fromisoformat(
            value.replace("Z", "+00:00")
        )
    except ValueError:
        pass

    # Format 2: DD/MM/YYYY HH:MM:SS
    # Example: 12/10/2025 16:24:49
    return datetime.strptime(
        value,
        "%d/%m/%Y %H:%M:%S"
    )


def get_unique_external_id(
    original_id,
    seen_ids,
):
    """
    Keep the original transaction ID when it is unique.

    If the supplied dataset contains a duplicate ID,
    suffix the subsequent occurrence with -DUP-N.
    """
    original_id = str(original_id)

    if original_id not in seen_ids:
        seen_ids[original_id] = 0
        return original_id

    seen_ids[original_id] += 1

    return f"{original_id}-DUP-{seen_ids[original_id]}"


def main():
    if not DATA_FILE.exists():
        raise FileNotFoundError(
            f"Missing {DATA_FILE}. "
            "Put the supplied transactions.json file there."
        )

    # Development seed:
    # Start with a completely clean database.
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

    with SessionLocal() as db:
        with DATA_FILE.open("r", encoding="utf-8") as file:
            data = json.load(file)

        user = User(
            name="Demo User",
            coin_balance=0,
        )

        db.add(user)

        for reward_data in REWARDS:
            db.add(Reward(**reward_data))

        db.commit()

        coin_balance = 0
        batch = []

        # Tracks transaction IDs already seen in the JSON.
        seen_ids = {}

        duplicate_count = 0

        for item in data:
            status = str(item["status"]).upper()
            amount = float(item["amount"])

            # Successful transactions earn coins.
            # Maximum 50 coins per transaction.
            coins = (
               min(max(int(amount // 100), 0), 50)
               if status == "SUCCESS"
               else 0
            )

            coin_balance += coins

            original_id = str(item["id"])

            external_id = get_unique_external_id(
                original_id,
                seen_ids,
            )

            if external_id != original_id:
                duplicate_count += 1

            batch.append(
                Transaction(
                    external_id=external_id,
                    timestamp=parse_timestamp(
                        item["timestamp"]
                    ),
                    merchant=str(item["merchant"]),
                    category=str(
                        item.get("category")
                        or "Uncategorized"
                    ),
                    amount=amount,
                    currency=str(
                        item.get("currency", "INR")
                    ),
                    status=status,
                    payment_method=str(
                        item["payment_method"]
                    ),
                    coins_earned=coins,
                )
            )

        db.add_all(batch)

        user.coin_balance = coin_balance

        db.commit()

        count = db.scalar(
            select(func.count()).select_from(Transaction)
        )

        print()
        print("========================================")
        print("        CrediPay Database Seed")
        print("========================================")
        print(f"Source records:       {len(data)}")
        print(f"Imported transactions: {count}")
        print(f"Duplicate IDs fixed:  {duplicate_count}")
        print(f"Demo user coins:      {coin_balance}")
        print("========================================")
        print("Seed complete!")
        print()


if __name__ == "__main__":
    main()