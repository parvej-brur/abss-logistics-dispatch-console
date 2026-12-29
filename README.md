# ABSS Logistics Dispatch Console

React and TypeScript frontend for the ABSS logistics dispatch assessment. The current implementation includes the shared application shell and Firebase email/password authentication with UID-based Admin and Driver role routing.

## Stack

- React, TypeScript, and Vite
- Material UI
- React Router
- Firebase Authentication
- Redux Toolkit

## Setup

Use Node.js 20.19+ or 22.13+ and npm.

```sh
npm install
cp .env.example .env.local
```

Fill `.env.local` with the Firebase web app values and the UIDs of the Admin and Driver Firebase users. This file is ignored by Git.

| Variable | Purpose |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | Firebase web app API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Authentication domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_APP_ID` | Firebase web app ID |
| `VITE_ADMIN_UID` | UID mapped to the Admin role |
| `VITE_DRIVER_UID` | UID mapped to the Driver role |
| `VITE_ADMIN_EMAIL` | Admin demo account email used by the fill helper |
| `VITE_DRIVER_EMAIL` | Driver demo account email used by the fill helper |
| `VITE_ADMIN_DEMO_PASSWORD` | Optional Admin demo fill helper password |
| `VITE_DRIVER_DEMO_PASSWORD` | Optional Driver demo fill helper password |

The password variables are optional. When configured, Vite includes them in the client bundle so the login page can offer a fill helper. Use only disposable assessment demo accounts for that feature. Do not commit `.env.local` or put private Firebase service account credentials in this app.

## Firebase setup

1. Create a Firebase project and add a Web App.
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Create the Admin and Driver demo users and copy their UIDs into `.env.local`.
4. Add `localhost` to Authentication authorized domains for local testing.
5. Set the Firebase web app values from the Firebase console in `.env.local`.

The app maps roles by Firebase UID. Email or profile fields cannot grant a role. Client-side route guards are for this assessment and do not replace server-side authorization or Firebase security rules in a production system.

## Routes

- `/login` — email/password sign-in
- `/admin` — Admin-only route
- `/workspace` — Driver-only route

The Admin and Driver pages are still placeholders; their dispatch and delivery workflows are planned as later features.

## Commands

```sh
npm run dev
npm run lint
npm run typecheck
npm run build
npm test
```
