# Research: Mobile Wallet Reference App

## Decision: Use Expo with React Native Web for first preview

**Rationale**: Expo provides the shortest path to a local mobile-style preview
and supports web preview without requiring native build setup. This fits the
constitution requirement that public reference apps be easy to preview locally.

**Alternatives considered**: Native iOS/Android projects were rejected for the
first iteration because platform build setup would add complexity without
improving the mock reference flow. A plain web app was rejected because the goal
is a React Native / Expo mobile wallet reference.

## Decision: Keep all product state in static synthetic JSON

**Rationale**: Static mock files under `mock/` make the public/private boundary
clear and avoid accidental live API, custody, risk, ledger, or treasury behavior.

**Alternatives considered**: A local mock server was rejected for MVP scope
because it adds infrastructure without changing the visible reference behavior.
Fake vendor SDKs were rejected because they could imply real integrations.

## Decision: Implement a compact single-app shell with screen tabs

**Rationale**: A tabbed mobile shell lets each required flow be previewed quickly
without adding navigation dependencies or native routing complexity.

**Alternatives considered**: A full navigation stack was rejected for the first
iteration because the required flows can be independently demonstrated with
local state and segmented navigation.

## Decision: Validate with TypeScript and mock data tests

**Rationale**: Typechecking covers React Native TypeScript wiring, while a small
Node test catches malformed mock data. This is lightweight enough for public CI
and local use.

**Alternatives considered**: Native device tests and end-to-end mobile testing
were rejected for MVP scope because they are slower and less reliable in a
public clone.
