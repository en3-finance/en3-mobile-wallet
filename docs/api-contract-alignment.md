# API Contract Alignment

This repository does not call live En3 APIs. It mirrors expected mobile-facing
state shapes with static mock data so teams can review UX and integration
boundaries without exposing private infrastructure.

## Alignment Points

| Mobile Surface | Public Mock Shape | Expected Private/System Boundary |
| --- | --- | --- |
| Customer selection | `mock/user.json` | Bank or fintech customer identity and onboarding systems |
| Wallet overview | `mock/mobile-wallet-state.json.walletState` | Wallet orchestration and account provisioning |
| Balances | `mock/mobile-wallet-state.json.balances[]` | Ledger and reconciliation systems |
| Deposit address | `mock/mobile-wallet-state.json.depositAddress` | Address assignment and custody infrastructure |
| Send simulation | `simulationDefaults` plus local helper | Transaction simulation, policy, risk, and fee estimation |
| Approval state | `approvalState` mock values | IAM/RBAC, policies, approvals, and audit trail |
| Activity | `mock/transactions.json` | Webhook-driven lifecycle and ledger history |
| Support/recovery | `supportCases[]` | Bank support, recovery, and private operational playbooks |

## Public Contract Files

Spec Kit captures the mock data contract in
`specs/001-mobile-wallet-reference-app/contracts/mock-data-contract.md`.

Related En3 repositories:

- [en3-api-spec](https://github.com/en3-finance/en3-api-spec)
- [en3-reference-bank](https://github.com/en3-finance/en3-reference-bank)

## Explicit Non-Goals

- No production endpoints.
- No real RPC URLs.
- No fake compliance vendor integrations.
- No production signing, custody, ledger, treasury, sweeping, or policy logic.
- No customer or partner-specific deployment configuration.
