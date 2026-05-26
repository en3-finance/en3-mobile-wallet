# SandBank Reference Screens

Public boundary: every screen uses synthetic SandBank data and local preview
state only. No real funds, live endpoints, signing material, customer data,
production payment systems, private operational logic, or strategic business
claims are included.

| Screen | Demonstrates | Mock Source |
| --- | --- | --- |
| Onboarding / Customer Selection | Reviewer selects the synthetic customer before account data appears. | `mock/user.json` |
| Account Overview | Customer relationship, onboarding state, wallet created state, balances, and deposit address. | `mock/user.json`, `mock/mobile-wallet-state.json` |
| Wallet Created State | Completed wallet setup steps and next preview action. | `mock/mobile-wallet-state.json.walletCreation` |
| Deposit Address | Synthetic address display with reference-only marker. | `mock/mobile-wallet-state.json.depositAddress` |
| Send Payment | Stablecoin payment form for recipient, amount, asset, network, and note. | `mock/mobile-wallet-state.json` |
| Approval Pending | Customer-facing pending state after local simulation. | Local UI state |
| Transaction History | Synthetic lifecycle history using shared statuses and public event names. | `mock/transactions.json` |
| Support / Recovery | Support cases and recovery guidance without production operations. | `mock/mobile-wallet-state.json` |

## Shared Statuses

- Wallet states: `creating`, `active`, `review_required`, `failed`
- Transaction statuses: `settled`, `pending_approval`, `simulated`, `failed`,
  `blocked`
- Risk states: `clear`, `review`, `blocked`
- Approval states: `not_required`, `pending`, `blocked`

## Public Events

- `customer.selected`
- `account.onboarding_completed`
- `wallet.created`
- `deposit.address_displayed`
- `payment.simulated`
- `payment.approval_pending`
- `payment.blocked`
- `support.recovery_available`

The public event set intentionally excludes internal ledger, audit, and
reconciliation event names.

## Screen Rules

- Screens must keep bank and fintech account framing.
- Screens must label payment, risk, approval, and recovery behavior as mock,
  sandbox, or reference-only.
- Screens must not request recovery secrets or signing material.
- Screens must not imply real vendor screening, real policy enforcement, or
  production readiness.
