# Implementation Plan: Mobile Wallet Reference App

**Branch**: `001-mobile-wallet-reference-app` | **Date**: 2026-05-26 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-mobile-wallet-reference-app/spec.md`

## Summary

Build a public React Native / Expo TypeScript reference mobile wallet that lets
reviewers preview mock customer onboarding, wallet status, sandbox deposit,
stablecoin payment simulation, approval/risk states, transaction history, and
support/recovery UX. All state is synthetic JSON and all payment, risk, approval,
wallet, and recovery surfaces are labeled as mock/sandbox/reference-only.

## Technical Context

**Language/Version**: TypeScript 6.x with React Native components

**Primary Dependencies**: Expo 56, React 19, React Native 0.85, React Native Web,
Lucide React Native icons

**Storage**: Static synthetic JSON under `mock/`; no persistent local storage

**Testing**: TypeScript typecheck plus Node test for mock data shape

**Target Platform**: Expo local preview with web preview as the first supported path

**Project Type**: Mobile reference app with web preview

**Performance Goals**: Local preview reaches account overview in under 2 minutes
after dependency installation; in-app flows complete within the spec criteria.

**Constraints**: No seed phrases, no private keys, no real funds, no custody,
no live compliance vendor integration, no private endpoints, no production RPC
URLs, and no production readiness claims.

**Scale/Scope**: One public reference app with four primary view groups:
customer/account overview, send simulation, transaction activity, and
support/recovery.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Mobile-First Banking UX**: PASS. The app is a bank-style account and payment
  UX, not a trading or self-custody wallet.
- **Public Reference Truthfulness**: PASS. All flows are documented as public
  reference/sandbox behavior.
- **No Custody or Real Funds**: PASS. Static synthetic JSON only; no signing,
  private keys, seed phrases, real funds, or live endpoints.
- **Mock Compliance and Risk Boundaries**: PASS. KYT/risk/approval states are
  mock interface states only.
- **Previewable, Testable MVPs**: PASS. Scope is a small Expo app with web
  preview and lightweight validation.

Post-design re-check: PASS. Research, data model, contracts, and quickstart keep
the same public mock-only boundary.

## Project Structure

### Documentation (this feature)

```text
specs/001-mobile-wallet-reference-app/
+-- spec.md
+-- plan.md
+-- research.md
+-- data-model.md
+-- quickstart.md
+-- contracts/
|   +-- mock-data-contract.md
+-- tasks.md
```

### Source Code (repository root)

```text
.
+-- App.tsx
+-- index.ts
+-- app.json
+-- package.json
+-- tsconfig.json
+-- mock/
|   +-- mobile-wallet-state.json
|   +-- transactions.json
|   +-- user.json
+-- src/
|   +-- components/
|   +-- data/
|   +-- screens/
|   +-- theme/
|   +-- types/
+-- tests/
|   +-- mock-data.test.mjs
+-- docs/
    +-- reference-flow.md
    +-- screens.md
    +-- api-contract-alignment.md
```

**Structure Decision**: Use the repository root as the Expo app root so public
mock data, docs, and validation commands are easy to discover in a fresh clone.
The existing `apps/mobile-wallet/` directory remains documentation for the app
role and points to the root preview entry point.

## Complexity Tracking

No constitution violations or complexity exceptions are required.
