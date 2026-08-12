# Technical Decisions

## Server-side pagination
The dataset contains about 10,000 transactions. The API supports pagination, filtering, searching and sorting so the browser only renders the current page.

## PostgreSQL
PostgreSQL is used because it is explicitly required by the assignment and is appropriate for relational filtering, aggregation and transactional redemption.

## FastAPI
FastAPI was selected because the assignment explicitly asks for Python with FastAPI or Flask. It also provides type-driven request validation and interactive API documentation.

## SQLAlchemy
SQLAlchemy separates persistence logic from route handlers and keeps the database layer maintainable.

## React state
The app uses local React state for dashboard filters, selected transaction, and redemption modal state. No global state library is necessary for this scope.

## Recharts
Recharts provides the required interactive category spending chart without requiring custom chart primitives.
