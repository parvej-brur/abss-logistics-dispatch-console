# ABSS Logistics Dispatch Console

Frontend foundation for a three-route logistics dispatch console. This prompt establishes the app structure and shared infrastructure; operational workflows are planned for the next implementation phase.

## Stack

- React and TypeScript with Vite
- Material UI with Emotion
- Redux Toolkit and React Redux
- React Router
- Firebase Authentication foundation
- DummyJSON request helper
- dnd-kit dependencies reserved for dispatch and route interactions

## Structure

```text
src/
  app/                 App providers, router, store, and theme
  components/layout/   Shared route layout
  config/              Environment validation
  features/             Auth and shipment domain types and state
  lib/                  Firebase and DummyJSON clients
  pages/                Login, workspace, and admin route entry points
  test/                 Vitest setup
  main.tsx              Browser entry point
```

## Setup

Use Node.js 20.19+ or 22.13+ and npm. Install dependencies and create a local environment file:

```sh
npm install
cp .env.example .env
```

Fill the Firebase values from your Firebase project and role values from the accounts configured for your assessment. Firebase initialization reports missing values when the service is wired into the app. Do not commit `.env`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | Firebase web app API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Authentication domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_APP_ID` | Firebase web app ID |
| `VITE_ADMIN_EMAIL` | Configured admin account email |
| `VITE_DRIVER_EMAIL` | Configured driver account email |
| `VITE_DRIVER_UID` | Configured driver account UID |

Demo credentials are not included because none were supplied with the project.

## Scripts

```sh
npm run dev        # Start the Vite development server
npm run build      # Typecheck and create a production build
npm run preview    # Preview the production build
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript project checks
npm test           # Run Vitest once
```

## Planned features

- Firebase sign-in, role routing, and route guards
- DummyJSON shipment seeding
- Admin assignment board and shipment management table
- Driver delivery workspace, manifests, and route ordering
- Redux-backed delivery status and priority updates
