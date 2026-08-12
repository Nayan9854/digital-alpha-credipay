# AI Usage

AI tools were used during development for:
- project scaffolding and boilerplate
- debugging
- API/query suggestions
- UI implementation ideas
- documentation drafts

## Examples of rejected or corrected AI output

### Example 1 — rendering all transactions
An initial approach could render all 10,000 transactions in the browser. I rejected that approach and used server-side pagination/filtering/sorting because the assignment explicitly emphasizes smooth performance with the full dataset.

### Example 2 — optimistic reward balance
A naive implementation can subtract coins in the UI before the backend confirms redemption. I avoided making the UI authoritative. The backend validates the reward and balance, updates PostgreSQL, and returns the new balance before the UI commits the change.

All generated code was reviewed and adapted before use.
