import Card from "../ui/Card";

type Props = {
  totalSpend: number;
  successfulSpend: number;
  transactionCount: number;
  coinBalance: number;
};

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function StatsCards({
  totalSpend,
  successfulSpend,
  transactionCount,
  coinBalance,
}: Props) {
  const cards = [
    ["Total Spend", money(totalSpend), "Across visible transactions"],
    ["Successful Spend", money(successfulSpend), "Successful payments"],
    ["Transactions", transactionCount.toLocaleString("en-IN"), "Matching records"],
    ["Coin Balance", `${coinBalance.toLocaleString("en-IN")} 🪙`, "Available to redeem"],
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(([label, value, helper]) => (
        <Card key={label} className="p-5">
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-400">{helper}</p>
        </Card>
      ))}
    </div>
  );
}
