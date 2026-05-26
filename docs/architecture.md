# Architecture

The SandBank mobile wallet preview is a React Native and TypeScript application
that demonstrates wallet interface flows through public, documented boundaries.

## Components

- Mobile UI shell for Expo web preview.
- Static synthetic mock data under `mock/`.
- Local payment simulation helper.
- Shared status and public event label helpers.
- Screen-level React Native components for onboarding, overview, send,
  activity, and support.

## Public Boundary

Production account systems, signing services, screening controls,
security-sensitive release controls, and customer-specific backend integrations
are not part of this public repository.
