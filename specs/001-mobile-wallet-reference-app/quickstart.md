# Quickstart: Mobile Wallet Reference App

## Prerequisites

- Node.js 22 or newer
- npm 10 or newer

## Install

```bash
npm install
```

## Run Web Preview

```bash
npm run web
```

The Expo preview opens the public mock mobile wallet. No real funds, real
custody, live signing, live KYT, vendor integration, or private endpoint is used.

## Validate

```bash
npm run typecheck
npm test
```

## Demo Flow

1. Select the mock customer.
2. Review onboarding state, wallet status, balance, and sandbox deposit address.
3. Open Send and review the stablecoin payment simulation.
4. Submit the mock payment to see approval pending or risk state.
5. Open Activity for synthetic lifecycle history.
6. Open Support for recovery UX without seed phrases or private keys.
