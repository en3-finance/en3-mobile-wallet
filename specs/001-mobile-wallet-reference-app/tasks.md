# Tasks: Mobile Wallet Reference App

**Input**: Design documents from `/specs/001-mobile-wallet-reference-app/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: TypeScript typecheck and Node mock data tests are included because the
feature request requires practical validation.

**Organization**: Tasks are grouped by user story to enable independent
implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the Expo TypeScript app and local validation commands.

- [X] T001 Create Expo app package scripts and dependencies in package.json
- [X] T002 Add Expo app registration and app metadata in index.ts and app.json
- [X] T003 Add TypeScript compiler settings for React Native JSON imports in tsconfig.json
- [X] T004 Add repository ignore rules for Node, Expo, builds, logs, and environment files in .gitignore
- [X] T005 [P] Add lightweight CI validation workflow in .github/workflows/ci.yml

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared mock data, types, theme, and validation required by all screens.

- [X] T006 Add synthetic customer data in mock/user.json
- [X] T007 Add synthetic wallet state, deposit address, balances, limits, simulation defaults, and support cases in mock/mobile-wallet-state.json
- [X] T008 Add synthetic transaction history in mock/transactions.json
- [X] T009 Add mock data validation test in tests/mock-data.test.mjs
- [X] T010 Add wallet domain TypeScript types in src/types/wallet.ts
- [X] T011 Add typed mock data loader in src/data/mockData.ts
- [X] T012 [P] Add bank/fintech mobile theme tokens in src/theme/theme.ts
- [X] T013 [P] Add shared UI primitives in src/components/Badge.tsx, src/components/InfoRow.tsx, src/components/Section.tsx, and src/components/TabBar.tsx

**Checkpoint**: Foundation ready - user story implementation can now begin.

---

## Phase 3: User Story 1 - Preview Account And Wallet Status (Priority: P1) MVP

**Goal**: Reviewer selects a mock customer and sees onboarding, wallet status,
balance, and sandbox deposit details.

**Independent Test**: Launch web preview, select the mock customer, and confirm
account overview displays synthetic account state.

- [X] T014 [US1] Implement app shell, customer selection state, and overview tab routing in App.tsx
- [X] T015 [US1] Implement account overview screen in src/screens/OverviewScreen.tsx
- [X] T016 [P] [US1] Implement balance and wallet status components in src/components/BalanceCard.tsx and src/components/WalletStatusCard.tsx
- [X] T017 [US1] Display sandbox deposit address and mock-only labels in src/screens/OverviewScreen.tsx

**Checkpoint**: User Story 1 is independently previewable.

---

## Phase 4: User Story 2 - Simulate A Stablecoin Payment (Priority: P2)

**Goal**: Reviewer completes a stablecoin payment form and sees simulation,
risk, and approval-pending states without moving real funds.

**Independent Test**: Enter demo payment values and confirm simulation and
approval state are displayed from mock logic.

- [X] T018 [US2] Implement mock payment simulation helper in src/data/simulation.ts
- [X] T019 [US2] Implement send payment screen and form state in src/screens/SendScreen.tsx
- [X] T020 [US2] Show simulation fee, settlement, risk, and approval pending panels in src/screens/SendScreen.tsx
- [X] T021 [US2] Disable or explain send action when wallet state or balance makes payment unavailable in src/screens/SendScreen.tsx

**Checkpoint**: User Story 2 is independently previewable.

---

## Phase 5: User Story 3 - Review Activity And Support Options (Priority: P3)

**Goal**: Reviewer can inspect transaction lifecycle history and recovery/support
UX without custody internals.

**Independent Test**: Open Activity and Support tabs and confirm synthetic
lifecycle states plus recovery guidance appear.

- [X] T022 [US3] Implement transaction activity screen in src/screens/ActivityScreen.tsx
- [X] T023 [US3] Implement support and recovery screen in src/screens/SupportScreen.tsx
- [X] T024 [P] [US3] Add status formatting helpers in src/data/status.ts
- [X] T025 [US3] Integrate Activity and Support tabs into App.tsx

**Checkpoint**: All user stories are independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Documentation, validation, and public repository hygiene.

- [X] T026 [P] Update public README with scope, local run instructions, demo flow, validation commands, and related repository links in README.md
- [X] T027 [P] Update reference flow and screen documentation in docs/reference-flow.md and docs/screens.md
- [X] T028 [P] Add API contract alignment documentation in docs/api-contract-alignment.md
- [X] T029 [P] Update app, source, and security notes in apps/mobile-wallet/README.md, src/README.md, and SECURITY.md
- [X] T030 Run npm install to produce package-lock.json
- [X] T031 Run validation commands npm run typecheck and npm test
- [X] T032 Scan repository for obvious secret patterns and record results in CODEX_REPORT.md
- [X] T033 Add final Spec Kit and implementation report in CODEX_REPORT.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion - blocks all user stories.
- **User Stories (Phase 3+)**: Depend on Foundational completion.
- **Polish (Phase 6)**: Depends on implemented user stories.

### User Story Dependencies

- **US1 (P1)**: Can start after Foundational phase.
- **US2 (P2)**: Can start after Foundational phase; uses the app shell from US1.
- **US3 (P3)**: Can start after Foundational phase; integrates with the app shell.

### Parallel Opportunities

- T005 can run in parallel with other setup files.
- T012 and T013 can run in parallel after mock data paths are known.
- T016 can run in parallel with T015 because it creates separate components.
- T024 can run in parallel with T022 and T023.
- T026 through T029 can run in parallel once screens are implemented.

---

## Parallel Example: User Story 1

```bash
Task: "Implement balance and wallet status components in src/components/BalanceCard.tsx and src/components/WalletStatusCard.tsx"
Task: "Implement account overview screen in src/screens/OverviewScreen.tsx"
```

## Parallel Example: User Story 3

```bash
Task: "Implement transaction activity screen in src/screens/ActivityScreen.tsx"
Task: "Implement support and recovery screen in src/screens/SupportScreen.tsx"
Task: "Add status formatting helpers in src/data/status.ts"
```

---

## Implementation Strategy

### MVP First

1. Complete Phase 1 and Phase 2.
2. Complete US1 to make the account overview previewable.
3. Validate the overview locally.
4. Add US2 and US3 incrementally.

### Validation

1. Install dependencies with `npm install`.
2. Run `npm run typecheck`.
3. Run `npm test`.
4. Run the secret pattern scan before final commit.
