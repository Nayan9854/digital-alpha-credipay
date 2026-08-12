# Technical Decisions

## Server-Side Pagination, Filtering and Sorting

The supplied dataset contains 10,000 transactions.

Instead of sending the complete dataset to the browser, the API supports
server-side pagination, searching, filtering, and sorting.

For example:

`GET /api/transactions?page=1&limit=50`

This allows the frontend to render only the current page while PostgreSQL
handles the data query.

This approach reduces the amount of data transferred to the browser and keeps
the transaction table responsive.

## PostgreSQL

PostgreSQL is used because it is explicitly required by the assessment.

It is also appropriate for:

- Relational transaction data
- Filtering and sorting
- Aggregations for spending analytics
- Persistent user balances
- Transactional reward redemption

## FastAPI

FastAPI was selected because the assessment allows Python with FastAPI or
Flask.

FastAPI also provides:

- Type-driven request validation
- Pydantic schema integration
- Automatic OpenAPI documentation
- Swagger UI for API testing

The API can be tested locally at `/docs`.

## SQLAlchemy

SQLAlchemy is used as the ORM/database layer.

It keeps database models and persistence logic separate from the API route
handlers and makes database operations easier to maintain.

## Pydantic

Pydantic schemas are used for validating API requests and serializing API
responses.

This keeps the API contract explicit between the frontend and backend.

## React State

The frontend uses local React state for:

- Transaction filters
- Pagination state
- Selected transaction
- Reward selection
- Redemption loading state
- Error and success messages

A global state-management library was not considered necessary for the scope
of this application.

## Recharts

Recharts is used for the spending-by-category visualization.

It provides the required interactive chart while keeping the implementation
small and maintainable.

Clicking a category in the chart updates the transaction filtering state.

## Hand-Built Transaction Table

The transaction table is implemented using standard React and HTML elements
rather than a third-party table component.

This provides direct control over:

- Pagination
- Sorting
- Filtering
- Row interactions
- Transaction detail modal
- Responsive behavior

## Reward Redemption

Reward redemption is implemented on the backend rather than relying only on
frontend state.

The backend validates:

1. Whether the requested reward exists.
2. Whether the user has enough coins.
3. The coin deduction and balance update.

The updated balance is returned to the frontend after a successful redemption.

This keeps PostgreSQL as the source of truth for the user's coin balance.

## Error, Loading and Empty States

The frontend explicitly handles:

- API loading
- API failures
- Retry after an API failure
- Empty transaction results
- Redemption loading state
- Redemption errors

This prevents failed or empty API responses from leaving the interface in an
ambiguous state.

## Dataset Normalization

The supplied transaction JSON is treated as source data and is not modified.

Data normalization happens during seeding so that the original dataset remains
available for reproducibility while the PostgreSQL representation satisfies
the application's data constraints.