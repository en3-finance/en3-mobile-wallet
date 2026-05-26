# Feature Specification: Mobile Wallet Reference App

**Feature Branch**: `001-mobile-wallet-reference-app`

**Created**: 2026-05-26

**Status**: Draft

**Input**: User description: "Build a React Native / Expo reference mobile wallet for bank and fintech digital-asset account experiences using mock onboarding, account overview, wallet creation, balance, deposit address, stablecoin send, transaction simulation, approval pending, transaction history, and support/recovery flows."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Preview Account And Wallet Status (Priority: P1)

A product or partner reviewer opens the public reference app, selects a mock
customer profile, and sees a bank-style account overview with onboarding state,
wallet creation status, available stablecoin balance, and deposit address.

**Why this priority**: This is the minimum useful demo because it proves the app
can present wallet account state without custody, private keys, or real funds.

**Independent Test**: Can be tested by launching the preview app, selecting the
mock customer, and confirming the overview shows onboarding, wallet status,
balance, and deposit address from synthetic data.

**Acceptance Scenarios**:

1. **Given** the app is opened with mock data available, **When** the reviewer
   selects the demo customer, **Then** the app displays the customer's account
   state, wallet creation status, available balance, and sandbox deposit address.
2. **Given** a wallet is still being created, **When** the reviewer views the
   overview, **Then** the app shows a clear creation progress state instead of
   implying funds are available.

---

### User Story 2 - Simulate A Stablecoin Payment (Priority: P2)

A reviewer enters a recipient and amount for a stablecoin payment, previews the
simulation result, and sees whether the transaction is ready to submit, blocked,
or pending approval.

**Why this priority**: Stablecoin payment review is the core value of the
reference wallet, but it must remain explicitly simulated and sandbox-only.

**Independent Test**: Can be tested by entering the demo payment values and
confirming the app shows simulation, risk, and approval states without creating a
real transaction.

**Acceptance Scenarios**:

1. **Given** the reviewer has a mock active wallet and sufficient balance,
   **When** they enter a payment amount and recipient, **Then** the app displays
   a simulation result with fees, estimated settlement, and risk state.
2. **Given** the simulated payment requires review, **When** the reviewer submits
   it, **Then** the app displays an approval pending state and explains that no
   real funds moved.

---

### User Story 3 - Review Activity And Support Options (Priority: P3)

A reviewer opens transaction history and support/recovery screens to understand
how a bank or fintech customer would see payment lifecycle and help states.

**Why this priority**: Activity and recovery screens complete the mobile
reference journey while keeping operational controls private.

**Independent Test**: Can be tested by navigating to activity and support screens
and confirming lifecycle states and support guidance are populated from mock data.

**Acceptance Scenarios**:

1. **Given** mock transactions exist, **When** the reviewer opens activity,
   **Then** the app lists transactions with readable lifecycle states such as
   pending approval, settled, or failed simulation.
2. **Given** the reviewer opens support and recovery, **When** they inspect
   recovery options, **Then** the app shows customer-support guidance without
   exposing seed phrases, private keys, custody operations, or vendor claims.

---

### Edge Cases

- Mock data is missing, malformed, or temporarily unavailable.
- Wallet creation is pending or failed, so balance and send actions must be
  unavailable or clearly disabled.
- A simulated send amount is greater than the available mock balance.
- A risk simulation returns "review" or "blocked" and must prevent any claim
  that a real screening decision or transaction occurred.
- Transaction history contains an unknown lifecycle state.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The app MUST let reviewers select or confirm a mock customer before
  showing wallet account data.
- **FR-002**: The app MUST show onboarding state, wallet creation status, balance,
  and sandbox deposit address from synthetic mock data.
- **FR-003**: The app MUST label wallet, balance, deposit, send, simulation, and
  approval flows as mock, sandbox, or reference-only.
- **FR-004**: The app MUST provide a stablecoin payment form with recipient,
  amount, asset, network, and note fields suitable for a bank-style payment flow.
- **FR-005**: The app MUST show transaction simulation details before displaying
  any submitted or approval-pending state.
- **FR-006**: The app MUST show risk and approval states using mock values only
  and MUST NOT imply live screening, vendor integration, or production policy
  enforcement.
- **FR-007**: The app MUST show transaction history from mock data with readable
  payment lifecycle states.
- **FR-008**: The app MUST include support and recovery UX that avoids seed
  phrases, private keys, and custody internals.
- **FR-009**: The app MUST be easy to preview locally, including a web preview
  path when practical.
- **FR-010**: The app MUST include documentation for the reference flow, screens,
  and alignment to En3 API contracts without exposing private endpoints.
- **FR-011**: The app MUST include focused validation through typecheck, tests,
  or build checks appropriate to the implemented public reference app.

### Key Entities *(include if feature involves data)*

- **Mock Customer**: Synthetic customer profile selected during onboarding; key
  attributes include name, customer type, onboarding state, support tier, and
  recovery status.
- **Wallet Account**: Synthetic wallet account state; key attributes include
  wallet ID, status, asset balances, network, and sandbox deposit address.
- **Payment Simulation**: Mock send preview; key attributes include recipient,
  amount, asset, network, estimated fee, risk state, and approval requirement.
- **Transaction**: Synthetic lifecycle record; key attributes include direction,
  amount, counterparty, status, timestamp, and reference ID.
- **Support Case**: Reference support/recovery state; key attributes include
  topic, status, and customer-facing guidance.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A reviewer can open the local preview and reach account overview in
  under 2 minutes after dependencies are installed.
- **SC-002**: A reviewer can complete the mock customer selection and inspect
  wallet status, balance, and deposit address in under 60 seconds.
- **SC-003**: A reviewer can complete a simulated stablecoin payment review and
  reach a risk or approval state in under 90 seconds.
- **SC-004**: 100% of payment, custody, risk, approval, and recovery screens
  visible in the app contain clear mock, sandbox, or reference-only framing.
- **SC-005**: The repository includes documented local run instructions and at
  least one validation command that completes successfully in a public clone.

## Assumptions

- The first iteration is a public reference implementation backed entirely by
  static synthetic data.
- The app targets partner diligence, product review, and mobile engineering
  exploration, not production customer use.
- No authentication, real wallet creation, live custody, real transaction
  submission, or live compliance vendor integration is in scope.
- Expo web preview is acceptable for the first iteration when native build issues
  would exceed MVP scope.
