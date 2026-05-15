# en3-mobile-wallet

Public demo mobile wallet for iOS and Android, designed for enterprise wallet infrastructure use cases across EVM-compatible ecosystems.

Status: Early public preview

## Overview

This repository will contain the public demo mobile wallet surface for en3. It is intended for financial institutions evaluating wallet infrastructure interfaces, mobile wallet flows, and network-agnostic EVM integration patterns.

## Planned Stack

The planned stack is:

- React Native.
- TypeScript.
- EVM-compatible network configuration.
- Demo wallet flows.
- Local demo mode.
- Integration with en3 platform APIs through documented boundaries.

No production mobile wallet code has been added yet.

## What This Repository Contains

- Public demo mobile wallet documentation.
- iOS and Android placeholder structure.
- Demo scope notes.
- Mobile security notes.
- EVM network support notes.

## What This Repository Does Not Contain

- Production MPC.
- Real custody backend.
- Compliance engine.
- Country-specific policy logic.
- App-store-ready builds.
- Production customer deployments.
- Private policies.
- Production secrets.

## Enterprise Wallet Infrastructure Context

The mobile wallet is one interface in the broader en3 enterprise wallet infrastructure stack. Production custody, policy logic, and release operations are handled by private platform services.

## Public Demo And Integration Boundary

The public demo should use placeholder configuration, local demo mode, and documented platform API boundaries. It should not publish production custody logic or private backend code.

## Security And Custody Boundary

This repository is not production custody infrastructure. Do not add private keys, seed phrases, production credentials, customer data, private policies, or regulated compliance material.

## Roadmap

- Add a React Native project scaffold.
- Add demo wallet navigation.
- Add placeholder EVM network selection.
- Add documented API boundary examples.
- Add mobile security review checklist.

## Contact

Website: https://en3.finance

