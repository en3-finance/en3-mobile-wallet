# Source

This directory contains the React Native / Expo TypeScript source for the public
reference wallet.

## Structure

- `components/`: shared mobile UI primitives and account widgets.
- `data/`: typed mock data loader, status formatting, and local simulation
  helper.
- `screens/`: overview, send, activity, and support screens.
- `theme/`: bank/fintech style tokens.
- `types/`: wallet, transaction, simulation, and support data types.

All source code is reference-only. Production custody, MPC/TSS, signing,
compliance decisions, policy enforcement, ledger infrastructure, treasury
execution, and customer deployments belong outside this public repository.
