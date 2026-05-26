# SandBank Mobile Wallet Preview

Status: public reference / sandbox artifact. This repository demonstrates a
React Native / Expo mobile wallet experience for bank and fintech account
flows. Public boundary: all data is synthetic, all actions are local previews,
and the app does not include real funds, live endpoints, signing material,
production account systems, private operational logic, customer deployments, or
security-sensitive configuration.

## What This Repo Is

`en3-mobile-wallet` is a public SandBank reference app for account-style
stablecoin payment experiences. It is intended for product and mobile UX review
with Expo web preview as the first supported path.

The app uses static synthetic JSON from `mock/` and can be previewed locally
with Expo, including web preview.

## What It Demonstrates

- Mock customer selection and onboarding state.
- Account overview with wallet created state.
- Stablecoin balances and sandbox deposit address.
- Stablecoin payment form and local payment simulation.
- Shared mock risk, approval, transaction status, and public event names.
- Synthetic transaction history.
- Support and recovery UX without recovery secrets or signing material.

## Intentionally Out Of Scope

- Real funds, live wallet creation, or live transaction submission.
- Real screening, address-risk, or vendor integrations.
- Production account ledgers, treasury movement, settlement systems, or policy
  enforcement.
- Customer deployments, third-party names, regulatory approvals, certifications,
  fundraising, corporate activity, or strategic buyer claims.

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
2. Review onboarding, wallet created state, balances, and sandbox deposit
   address.
3. Open Send and run the mock stablecoin payment simulation.
4. Show the approval pending state for the simulated payment.
5. Open Activity to inspect synthetic transaction lifecycle states and public
   mock events.
6. Open Support to review recovery UX without exposing production operations.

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
- [SandBank Spec Kit plan](specs/001-sandbank-demo/plan.md)
