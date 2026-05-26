# Security Policy

Do not report vulnerabilities through public issues. Do not disclose security-sensitive findings publicly.

Production custody, signing infrastructure, policy enforcement, ledger infrastructure, treasury execution, and customer deployments are not contained in En3 public repositories.

Public repositories contain documentation, mock contracts, sandbox examples, and reference interfaces only. They must not include private keys, seed phrases, access tokens, production API hosts, customer data, internal deployment configuration, or real infrastructure details.

This repository's mobile app uses static synthetic JSON in `mock/` and local
simulation helpers only. Do not replace those files with customer data, private
endpoints, production RPC URLs, vendor credentials, signing material, or real
payment data.

Contact the En3 team through existing partner channels while a dedicated security contact is being finalized.
