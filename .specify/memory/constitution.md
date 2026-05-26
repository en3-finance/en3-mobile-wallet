<!--
Sync Impact Report
Version change: template -> 1.0.0
Modified principles:
- Template Principle 1 -> Mobile-First Banking UX
- Template Principle 2 -> Public Reference Truthfulness
- Template Principle 3 -> No Custody or Real Funds
- Template Principle 4 -> Mock Compliance and Risk Boundaries
- Template Principle 5 -> Previewable, Testable MVPs
Added sections:
- Public Repository Security Boundaries
- Development Workflow and Quality Gates
Removed sections:
- Placeholder Section 2
- Placeholder Section 3
Templates requiring updates:
- UPDATED .specify/templates/plan-template.md reviewed; existing Constitution Check gate remains valid
- UPDATED .specify/templates/spec-template.md reviewed; no mandatory section changes required
- UPDATED .specify/templates/tasks-template.md reviewed; task quality guidance remains valid
- UPDATED README.md reviewed; public reference framing is aligned
Follow-up TODOs: none
-->
# En3 Mobile Wallet Constitution

## Core Principles

### I. Mobile-First Banking UX
The app MUST present wallet experiences as bank and fintech account flows, not as
trading or self-custody crypto tooling. Screens MUST use clear account language,
large readable text, and stablecoin payment framing. The app MUST avoid seed
phrases, private-key prompts, trading charts, and jargon-heavy user journeys.

Rationale: This repository demonstrates regulated digital-asset account
experiences for banks, fintechs, payment providers, and remittance products.

### II. Public Reference Truthfulness
Public artifacts MUST be accurate about their maturity and scope. The repository
MUST NOT claim production readiness, audited MPC/TSS, live customers, pilots,
bank partnerships, regulatory approval, vendor integrations, or compliance
certifications unless those claims are directly proven by public code and docs.

Rationale: Public reference repos are diligence and integration aids, not a place
for private commercial, regulatory, or deployment claims.

### III. No Custody or Real Funds
Public code MUST NOT include production cryptography, signing orchestration,
private keys, seed phrases, real funds, real custody, customer deployments,
private endpoints, internal deployment configuration, or real RPC URLs. Wallet,
deposit, payment, approval, ledger, treasury, and transaction flows MUST be mock,
sandbox, or reference-only and labeled accordingly.

Rationale: Production custody, signing, policy enforcement, risk logic, ledger
infrastructure, treasury execution, and customer deployments are private by
design.

### IV. Mock Compliance and Risk Boundaries
Compliance-readiness surfaces MAY show KYT, sanctions, address-risk,
transaction-simulation, and approval states only as interfaces, mocked responses,
or sandbox reference flows. Public code MUST NOT include fake vendor integrations
or imply that displayed risk states are real screening decisions.

Rationale: The public app can demonstrate product orchestration without
misrepresenting regulated operational controls.

### V. Previewable, Testable MVPs
Each feature MUST favor a small working implementation over broad unfinished
scaffolding. The mobile reference app MUST be easy to preview locally, SHOULD
support web preview when practical, and MUST include focused validation through
typechecks, tests, or build checks appropriate to the change.

Rationale: Partner and engineering reviewers need runnable reference behavior
that is easy to inspect and hard to mistake for production infrastructure.

## Public Repository Security Boundaries

Public repositories MUST NOT expose secrets, personal access tokens, API keys,
passwords, private key material, production RPC URLs, customer data, private
partner names, fundraising details, grant context, M&A targets, internal
deployment configuration, or deck-sensitive material.

Reference data MUST be synthetic. Mock customer, transaction, approval, balance,
and address data MUST be clearly non-production. Documentation MUST preserve the
boundary between public reference flows and private En3 infrastructure.

## Development Workflow and Quality Gates

Changes MUST inspect the existing repository before editing and MUST preserve
useful existing files. Spec Kit artifacts MUST be kept under `specs/<feature-id>/`
for feature work and MUST cover specification, plan, tasks, and contracts when
external interfaces or UI state contracts are relevant.

Implementation tasks MUST be traceable to user stories or quality gates. New
screens and state flows MUST use mock data unless the repository already contains
a public sandbox contract for that behavior. Lightweight GitHub Actions are
allowed only when they are likely to pass in a public clone.

Before commit, changes MUST run the available validation commands where
practical and MUST scan for obvious secret patterns including GitHub token
prefixes, OpenAI-style key prefixes, private-key headers, password assignments,
API key assignments, and secret assignments.

## Governance

This constitution supersedes conflicting feature specs, plans, task lists, and
runtime guidance for this repository. Amendments require an update to this file,
a Sync Impact Report, and review of affected Spec Kit templates and public docs.

Versioning follows semantic versioning:
- MAJOR for backward-incompatible principle removals or redefinitions.
- MINOR for new principles, new governed sections, or materially expanded rules.
- PATCH for clarifications, typo fixes, and non-semantic refinements.

Every feature plan MUST include a Constitution Check. Any violation of a MUST
requires changing the spec, plan, or tasks before implementation unless the
constitution itself is amended in a separate explicit change.

**Version**: 1.0.0 | **Ratified**: 2026-05-26 | **Last Amended**: 2026-05-26
