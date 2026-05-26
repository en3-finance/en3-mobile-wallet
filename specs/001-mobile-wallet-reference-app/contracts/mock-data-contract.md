# Contract: Mock Mobile Wallet Data

This contract describes the static JSON files used by the public reference app.
The contract is not a live API and does not define production En3 endpoints.

## `mock/user.json`

Required top-level fields:
- `id` string
- `displayName` string
- `customerType` one of `individual`, `business`
- `relationship` string
- `onboardingState` one of `not_started`, `in_review`, `complete`, `rejected`
- `supportTier` string
- `recoveryStatus` one of `available`, `in_review`, `locked`
- `lastVerifiedAt` ISO date string

## `mock/mobile-wallet-state.json`

Required top-level fields:
- `userId` string matching `mock/user.json.id`
- `walletId` string
- `onboardingState` string
- `walletState` one of `creating`, `active`, `review_required`, `failed`
- `depositAddress.label` string
- `depositAddress.value` sandbox address string
- `depositAddress.network` sandbox/test network string
- `balances[]` with `asset`, `network`, `available`, and `pending`
- `limits.singlePayment` decimal string
- `limits.dailyRemaining` decimal string
- `simulationDefaults` with recipient, amount, fee, risk, approval, and settlement fields
- `supportCases[]` with topic, status, and message fields

## `mock/transactions.json`

Required top-level value: array of transactions.

Each transaction requires:
- `id` string
- `type` one of `deposit`, `send`, `simulation`
- `counterparty` string
- `asset` string
- `amount` decimal string
- `network` sandbox/test network string
- `status` one of `settled`, `pending_approval`, `simulated`, `failed`, `blocked`
- `riskState` one of `clear`, `review`, `blocked`
- `createdAt` ISO timestamp string
- `reference` synthetic reference string

## Boundary Rules

- Data MUST be synthetic and safe for a public repository.
- Data MUST NOT include real customer information, private endpoints, real RPC
  URLs, secrets, private keys, seed phrases, or live vendor identifiers.
- Payment, approval, risk, and recovery states MUST be treated as mock interface
  states only.
