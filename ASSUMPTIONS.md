# Assumptions

1. The dashboard represents one demo user because authentication is not required by the brief.
2. Successful transactions earn coins; failed transactions earn zero coins.
3. Coins are calculated as `floor(amount / 100)` and capped at 50 coins per transaction because the brief does not specify the numerical cap.
4. Coin redemption is handled transactionally by the backend; the frontend updates the displayed balance only after a successful API response.
5. Rewards are fixed demo catalogue items and are not editable by the user.
