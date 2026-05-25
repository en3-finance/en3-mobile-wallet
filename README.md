# En3 Mobile Wallet

Status: public reference / sandbox artifact. This repository is intended to document and demonstrate the En3 integration surface. Production cryptography, signing orchestration, policy enforcement, risk logic, ledger infrastructure, treasury execution, and customer deployments are private by design.

## What This Repo Is

`en3-mobile-wallet` is a React Native reference mobile wallet for bank and fintech digital-asset account experiences.

## Who It Is For

This repo is for product, mobile engineering, and partner diligence teams reviewing mobile wallet flows against En3 sandbox APIs.

## What It Demonstrates

- Account onboarding.
- Wallet creation.
- Deposit.
- Send stablecoin.
- Approval and risk state.
- Transaction history.
- Support and recovery UX.

## Intentionally Out Of Scope

This repo does not contain production signing, custody, policy enforcement, risk logic, ledger infrastructure, treasury execution, app-store-ready production code, customer deployments, private endpoints, or production secrets.

## Reference Docs

- [Reference flow](docs/reference-flow.md)
- [Screens](docs/screens.md)
- [App skeleton](apps/mobile-wallet/README.md)

## Related En3 Repositories

- `en3-docs`
- `en3-api-spec`
- `en3-wallet-sdk`
- `en3-admin-console`
- `en3-reference-bank`
- `en3-web-wallet`
- `en3-chain-integrations`
