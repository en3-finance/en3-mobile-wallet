# API Contract Alignment

This repository does not call live SandBank APIs. It mirrors expected
mobile-facing state shapes with static mock data so reviewers can inspect UX and
integration boundaries without exposing private infrastructure.

## Alignment Points

| Mobile Surface | Public Mock Shape | Boundary |
| --- | --- | --- |
| Customer selection | `mock/user.json` | Customer identity and onboarding systems |
| Account overview | `mock/mobile-wallet-state.json.walletState` | Wallet provisioning and account systems |
| Balances | `mock/mobile-wallet-state.json.balances[]` | Account balance systems |
| Deposit address | `mock/mobile-wallet-state.json.depositAddress` | Address assignment systems |
| Send simulation | `simulationDefaults` plus local helper | Payment simulation and review rules |
| Approval state | `approvalState` mock values | Approval and operating controls |
| Activity | `mock/transactions.json` | Public lifecycle status and event display |
| Support/recovery | `supportCases[]` | Support workflows and private operational playbooks |

## Public Contract Files

Spec Kit captures the SandBank mock data contract in
`specs/001-sandbank-demo/plan.md`.

## Explicit Non-Goals

- No production endpoints.
- No real screening vendor integrations.
- No production payment, settlement, treasury, or policy logic.
- No customer-specific deployment configuration.
