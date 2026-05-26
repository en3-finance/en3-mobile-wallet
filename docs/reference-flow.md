# Mobile Wallet Reference Flow

This flow is a public reference journey for bank and fintech digital-asset
account experiences. All data is synthetic and all wallet, payment, risk,
approval, and recovery behavior is mock/sandbox only.

## Flow

1. Reviewer opens the Expo app.
2. Reviewer selects the mock customer from `mock/user.json`.
3. Account overview displays onboarding state, wallet creation status, stablecoin
   balances, and a sandbox deposit address from `mock/mobile-wallet-state.json`.
4. Reviewer opens Send and enters or accepts the default stablecoin payment
   details.
5. App runs a local mock simulation and displays estimated fee, settlement,
   risk state, and approval requirement.
6. Reviewer shows the approval pending state. No real transaction is created,
   signed, submitted, screened, or settled.
7. Reviewer opens Activity to inspect synthetic transaction lifecycle states from
   `mock/transactions.json`.
8. Reviewer opens Support to inspect recovery guidance without seed phrases,
   private keys, signing shares, or custody operations.

## Private Boundary

Production cryptography, signing orchestration, policy enforcement, risk logic,
ledger infrastructure, treasury execution, reconciliation, sweeping, and customer
deployments are private by design and are not implemented in this public repo.
