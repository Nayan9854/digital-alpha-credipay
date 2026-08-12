# Assumptions

## Demo User

The dashboard represents one demo user because authentication and multi-user
support are not required by the assessment brief.

The user's coin balance is persisted in PostgreSQL.

## Transaction Rewards

Successful transactions earn reward coins based on the transaction amount.

The implemented rule is:

`floor(amount / 100)`

with a maximum of 50 coins per successful transaction.

Failed transactions earn zero coins.

Negative transaction amounts do not produce negative reward coins.

## Transaction Dataset

The supplied dataset contains exactly 10,000 transaction records.

The original JSON dataset is preserved and is not modified by the application.

The seed process handles data-quality issues found in the supplied dataset,
including duplicate transaction IDs, missing categories, and multiple timestamp
formats.

## Duplicate Transaction IDs

The supplied dataset contains 40 duplicate transaction IDs.

All 10,000 source records are imported into PostgreSQL while maintaining
database-level uniqueness for the internal transaction records.

The duplicate records are normalized during the seed process rather than
discarding source transactions.

## Missing Categories

Some source transactions do not contain a category.

These transactions are stored with:

`Uncategorized`

This allows all supplied records to be imported without losing transactions.

## Timestamp Formats

The supplied dataset contains multiple timestamp representations, including:

- ISO 8601 timestamps
- `DD/MM/YYYY HH:MM:SS`
- Unix timestamps

The seed process parses these formats before storing the normalized timestamp
in PostgreSQL.

## Rewards Catalogue

Rewards are fixed demo catalogue items and are not editable by the user.

## Redemption

Reward redemption is handled transactionally by the backend.

The backend validates the reward and the user's available coin balance before
deducting coins.

The frontend updates the displayed balance only after receiving a successful
API response.

## Pagination and Filtering

Transaction pagination, filtering, searching, and sorting are performed on
the backend.

The frontend requests only the required page instead of loading all 10,000
transactions into the browser at once.