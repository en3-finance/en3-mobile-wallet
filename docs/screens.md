# Reference Screens

| Screen | Demonstrates | Mock Source |
| --- | --- | --- |
| Mock Customer Selection | Reviewer selects the synthetic customer before account data appears. | `mock/user.json` |
| Account Overview | Customer relationship, onboarding state, wallet status, balances, and deposit address. | `mock/user.json`, `mock/mobile-wallet-state.json` |
| Send | Stablecoin payment form for recipient, amount, asset, network, and note. | `mock/mobile-wallet-state.json` |
| Simulation / Risk | Estimated fee, settlement, mock risk state, and mock approval state. | Local simulation helper |
| Approval Pending | Customer-facing pending state after simulation. | Local UI state |
| Activity | Synthetic transaction lifecycle history. | `mock/transactions.json` |
| Support / Recovery | Support cases and recovery guidance without custody internals. | `mock/mobile-wallet-state.json` |

## Screen Rules

- Screens must keep bank and fintech account framing.
- Screens must label payment, custody, risk, approval, and recovery behavior as
  mock, sandbox, or reference-only.
- Screens must not ask for seed phrases, private keys, or signing material.
- Screens must not imply real vendor screening, real policy enforcement, or real
  production readiness.
