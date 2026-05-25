# Mobile Wallet Reference Flow

1. Customer completes onboarding in the bank or fintech app.
2. The product backend requests an En3 wallet through the sandbox API.
3. The mobile app displays wallet status and stablecoin balances.
4. The deposit flow displays a sandbox address and supported network.
5. The send flow submits a transaction for simulation.
6. Policy or risk signals may require approval or review.
7. Transaction history updates from webhook-driven backend state.
8. Support and recovery screens provide UX states without exposing custody operations.
