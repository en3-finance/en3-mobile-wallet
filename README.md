# En3 Mobile Wallet

Status: public reference / sandbox artifact. This repository demonstrates a
React Native / Expo mobile wallet experience for bank and fintech digital-asset
account flows. It does not contain production custody, signing, policy
enforcement, risk logic, ledger infrastructure, treasury execution, customer
deployments, private endpoints, or production secrets.

## What This Repo Is

`en3-mobile-wallet` is a public reference mobile wallet for account-style
stablecoin payment experiences. It is intended for product, mobile engineering,
and partner diligence review against En3-style Wallet-as-a-Service flows.

The app uses static synthetic JSON from `mock/` and can be previewed locally
with Expo, including web preview.

## What It Demonstrates

- Mock customer selection and onboarding state.
- Account overview with wallet creation status.
- Stablecoin balances and sandbox deposit address.
- Stablecoin payment form and transaction simulation.
- Mock risk and approval pending states.
- Synthetic transaction history.
- Support and recovery UX without seed phrases or private keys.

## Intentionally Out Of Scope

- Production signing or custody.
- Seed phrases, private keys, MPC/TSS claims, or HSM integrations.
- Real funds, live wallet creation, or live transaction submission.
- Real KYT, sanctions, address-risk, or vendor integrations.
- Production ledger, treasury, reconciliation, sweeping, or policy enforcement.
- Customer deployments, partner names, regulatory approvals, or compliance
  certifications.

## Local Run

Prerequisites:

- Node.js 22 or newer
- npm 10 or newer

Install dependencies:

```bash
npm install
```

Run Expo web preview:

```bash
npm run web
```

Validate:

```bash
npm run typecheck
npm test
```

## Demo Flow

1. Select the mock customer.
2. Review onboarding, wallet creation status, balances, and sandbox deposit
   address.
3. Open Send and run the mock stablecoin payment simulation.
4. Show the approval pending state for the simulated payment.
5. Open Activity to inspect synthetic transaction lifecycle states.
6. Open Support to review recovery UX without custody internals.

## Mock Data

- `mock/user.json`: synthetic customer profile.
- `mock/mobile-wallet-state.json`: wallet, balance, deposit, simulation, limits,
  and support state.
- `mock/transactions.json`: synthetic payment and deposit lifecycle records.

## Reference Docs

- [Reference flow](docs/reference-flow.md)
- [Screens](docs/screens.md)
- [API contract alignment](docs/api-contract-alignment.md)
- [Mobile security notes](docs/mobile-security-notes.md)
- [Spec Kit plan](specs/001-mobile-wallet-reference-app/plan.md)

## Related En3 Repositories

- [en3-api-spec](https://github.com/en3-finance/en3-api-spec)
- [en3-reference-bank](https://github.com/en3-finance/en3-reference-bank)
- `en3-docs`
- `en3-wallet-sdk`
- `en3-admin-console`
- `en3-web-wallet`
- `en3-chain-integrations`
