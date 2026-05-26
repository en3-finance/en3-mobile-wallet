# Source

This directory contains the React Native / Expo TypeScript source for the public
SandBank wallet preview.

## Structure

- `components/`: shared mobile UI primitives and account widgets.
- `data/`: typed mock data loader, status/event formatting, and local simulation
  helper.
- `screens/`: overview, send, activity, and support screens.
- `theme/`: bank/fintech style tokens.
- `types/`: wallet, transaction, simulation, and support data types.

All source code is reference-only. Production account systems, signing services,
screening decisions, policy enforcement, settlement systems, and customer
deployments belong outside this public repository.
