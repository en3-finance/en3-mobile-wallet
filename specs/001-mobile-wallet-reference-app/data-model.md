# Data Model: Mobile Wallet Reference App

## MockCustomer

Represents the synthetic reviewer-selected customer.

Fields:
- `id`: stable synthetic identifier such as `customer_demo_001`
- `displayName`: customer-facing name
- `customerType`: `individual` or `business`
- `relationship`: bank/fintech relationship label
- `onboardingState`: `not_started`, `in_review`, `complete`, or `rejected`
- `supportTier`: customer support tier label
- `recoveryStatus`: `available`, `in_review`, or `locked`
- `lastVerifiedAt`: ISO date string for mock profile verification

Validation rules:
- Must not contain real customer data.
- Must make onboarding state clear before wallet account data is shown.

## WalletAccount

Represents synthetic wallet account state.

Fields:
- `userId`: links to `MockCustomer.id`
- `walletId`: synthetic wallet identifier
- `onboardingState`: mirrors the customer onboarding state
- `walletState`: `creating`, `active`, `review_required`, or `failed`
- `depositAddress`: sandbox-only address label and value
- `balances`: list of asset balance records
- `limits`: per-payment and daily mock limits
- `simulationDefaults`: default send form values
- `latestTransactionStatus`: latest mock lifecycle state

Validation rules:
- Deposit address must be labeled as sandbox/reference-only.
- Send actions are unavailable unless `walletState` is `active`.

## Balance

Represents a synthetic available and pending stablecoin balance.

Fields:
- `asset`: stablecoin ticker such as `USDC`
- `network`: public sandbox/test network label
- `available`: decimal string
- `pending`: decimal string

Validation rules:
- Must be display-only; no real funds are represented.

## PaymentSimulation

Represents a mock stablecoin payment preview.

Fields:
- `recipientLabel`: customer-readable recipient name
- `recipientAddress`: sandbox address value
- `amount`: decimal string
- `asset`: stablecoin ticker
- `network`: sandbox/test network label
- `note`: optional payment memo
- `estimatedFee`: decimal string
- `riskState`: `clear`, `review`, or `blocked`
- `approvalState`: `not_required`, `pending`, or `blocked`
- `estimatedSettlement`: customer-readable settlement estimate

Validation rules:
- Simulation must be shown before any approval-pending state.
- Risk and approval states are mock interface states only.

## Transaction

Represents a synthetic payment or deposit lifecycle item.

Fields:
- `id`: stable synthetic identifier
- `type`: `deposit`, `send`, or `simulation`
- `counterparty`: readable counterparty label
- `asset`: stablecoin ticker
- `amount`: decimal string
- `network`: sandbox/test network label
- `status`: `settled`, `pending_approval`, `simulated`, `failed`, or `blocked`
- `riskState`: `clear`, `review`, or `blocked`
- `createdAt`: ISO timestamp string
- `reference`: synthetic reference ID

Validation rules:
- Unknown statuses display as review-needed instead of implying settlement.

## SupportCase

Represents the support and recovery UX state.

Fields:
- `topic`: readable support topic
- `status`: `open`, `available`, or `resolved`
- `message`: customer-facing guidance

Validation rules:
- Must not expose seed phrases, private keys, custody internals, or vendor claims.
