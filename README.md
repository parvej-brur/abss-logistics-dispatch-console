<a id="top"></a>

<div align="center">
  <img src="public/brand/abss-login-lockup.svg" alt="ABSS Route Dispatch" width="210" />

# ABSS Logistics Dispatch Console

### Shipment dispatch and delivery operations in one workspace

An operations console with role-based Admin dispatch and Driver route workflows. Sign in with Firebase, review sample shipment data, assign work, reorder stops, and record delivery outcomes.

<p>
  <img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white" />
  <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" />
  <img alt="Material UI 9" src="https://img.shields.io/badge/Material_UI-9-007FFF?logo=mui&logoColor=white" />
  <img alt="Firebase Authentication" src="https://img.shields.io/badge/Firebase-Auth-FFCA28?logo=firebase&logoColor=222" />
  <img alt="Redux Toolkit" src="https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white" />
</p>

<p>
  <a href="http://routedispatch.netlify.app/"><img alt="Planned site · coming soon" src="https://img.shields.io/badge/Planned_Site-routedispatch.netlify.app-0B7565?style=for-the-badge&logo=netlify&logoColor=white" /></a>
</p>

**[Preview](#preview)** · **[Product tour](#product-tour)** · **[Getting started](#getting-started)**
</div>

---

<details>
<summary><strong>Table of contents</strong></summary>

- [Preview](#preview)
- [Product tour](#product-tour)
- [About the project](#about-the-project)
- [Overview](#overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Pages and routes](#pages-and-routes)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Architecture](#architecture)
- [API and data fetching](#api-and-data-fetching)
- [Project status and scope](#project-status-and-scope)
- [State management](#state-management)
- [Performance decisions](#performance-decisions)
- [Loading, error and empty states](#loading-error-and-empty-states)
- [Accessibility and responsive design](#accessibility-and-responsive-design)
- [Author](#author)

</details>

---

## Preview

<p align="center">
  <a href="docs/preview.mp4">
    <img src="docs/preview.gif" alt="ABSS Logistics Dispatch Console walkthrough: sign in, assign a shipment, review a driver route and parcel manifest, then record delivery." width="100%" />
  </a>
</p>

<p align="center"><sub>Click the animation to open the full-quality MP4.</sub></p>

<p align="center"><sub>Walkthrough records are fictional. The planned <a href="http://routedispatch.netlify.app/">routedispatch.netlify.app</a> site is not live yet.</sub></p>

The walkthrough covers sign in, shipment assignment, route sequencing, parcel manifests and delivery confirmation.

```mermaid
flowchart LR
  A[Sign in with Firebase] --> B{UID role}
  B -->|Admin| C[Dispatch console]
  B -->|Driver| D[Driver workspace]
  C --> E[Filter and assign shipments]
  E --> F[Manage driver queue]
  D --> G[Reorder route stops]
  G --> H[Record delivery or issue]
```

<p align="right"><a href="#top">Back to top</a></p>

---

## Product tour

### Sign in

<p align="center"><img src="docs/screenshots/login.png" alt="ABSS Route Dispatch sign-in page with the delivery illustration and Admin and Driver demo entry points" width="100%" /></p>

<p align="center"><sub>Firebase sign-in routes each account into its assigned Admin or Driver workspace.</sub></p>

### Admin dispatch console

<p align="center"><img src="docs/screenshots/admin.png" alt="Screenshot of the ABSS Admin dispatch desk, unassigned shipment pool, active driver queue, and shipment register" width="100%" /></p>

<p align="center"><sub>Review the shipment register, assign work from the unassigned pool, and keep the active driver queue in view.</sub></p>

### Driver workspace

<p align="center"><img src="docs/screenshots/driver.png" alt="Screenshot of the ABSS Driver workspace with route progress, assigned stops, parcel manifests, and delivery actions" width="100%" /></p>

<p align="center"><sub>Drivers review their route and parcel manifests, reorder stops, mark deliveries, or report an issue.</sub></p>

<p align="right"><a href="#top">Back to top</a></p>

---

## About the project

> **A practical dispatch workflow, built around the people moving each shipment.**
>
> _Review the queue &nbsp;·&nbsp; Sequence the route &nbsp;·&nbsp; Close the delivery loop_

ABSS Logistics Dispatch Console is a responsive React application for demonstrating last-mile logistics workflows. It combines shipment data, role-aware navigation, and operational controls in separate Admin and Driver workspaces.

<table>
  <tr>
    <td width="33%" valign="top">
      <h4>Role-aware access</h4>
      Firebase handles sign-in while a UID allowlist maps users to Admin or Driver routes.
    </td>
    <td width="33%" valign="top">
      <h4>Operational state</h4>
      Redux Toolkit manages shipment loading, errors, mapping warnings, and in-session dispatch changes.
    </td>
    <td width="33%" valign="top">
      <h4>Responsive workspaces</h4>
      Material UI layouts adapt the shipment register and route sequence to desktop and mobile screens.
    </td>
  </tr>
</table>

Demo shipment records are assembled from the [DummyJSON users](https://dummyjson.com/users) and [carts](https://dummyjson.com/carts) endpoints. Assignment, status changes, delivery notes and route order remain in client-side Redux state for the active session.

<p align="right"><a href="#top">Back to top</a></p>

---

## Overview

ABSS Logistics Dispatch Console is a browser-based dispatch demonstration for two roles. Admins review shipment records and assign work to the driver queue; drivers manage their stop order, inspect parcel manifests, and record delivery outcomes. Firebase Authentication protects the workspaces, while the shipment workflow is held in Redux Toolkit in the current browser session.

<p align="right"><a href="#top">Back to top</a></p>

---

## Features

| Area | Included workflow |
| --- | --- |
| Sign-in and access | Firebase Email/Password sign-in, UID-based Admin and Driver role mapping, and guarded workspace routes |
| Shipment register | Search by tracking ID or recipient, filter by status, priority, and city, paginate results, and open shipment details |
| Dispatch | Review the unassigned pool and active driver queue; assign a shipment by action or drag and drop |
| Driver route | Reorder assigned stops with pointer or keyboard controls and browse the route in pages |
| Delivery | View each parcel manifest, mark an active stop delivered, or record a failed-delivery note |
| Feedback | Loading skeletons, request retry states, mapping warnings, and empty or no-match states |

Shipment and delivery changes are client-side demo state. They are not sent to a shipment-management backend and do not survive a browser refresh.

<p align="right"><a href="#top">Back to top</a></p>

---

## Tech stack

| Technology | Use in this project |
| --- | --- |
| React 19 and TypeScript | UI components and typed application code |
| Vite 8 | Development server and production build |
| Material UI 9 | Interface components, icons, and responsive styling |
| React Router 7 | Client-side routes and lazy-loaded page modules |
| Redux Toolkit and React Redux | Normalized shipment state, async loading, selectors, and dispatch actions |
| Firebase 12 | Email/Password authentication and auth-state observation |
| dnd-kit | Pointer and keyboard drag-and-drop for dispatch assignment and route ordering |
| Vitest and Testing Library | Unit and component test tooling |

<p align="right"><a href="#top">Back to top</a></p>

---

## Pages and routes

| Route | Screen | Access |
| --- | --- | --- |
| `/login` | Sign in and choose a configured demo shortcut | Public |
| `/admin` | Dispatch board and shipment register | Firebase account mapped to the Admin UID |
| `/workspace` | Driver route workspace | Firebase account mapped to the Driver UID |
| `/` and unknown paths | Redirect to `/login` | Public |

After authentication, the route guard redirects a user who opens the other role’s workspace to the route for their configured role. The UID mapping and guard run in the browser; they are a demo access-control flow, not a production authorization boundary.

<p align="right"><a href="#top">Back to top</a></p>

---

## Getting started

### Prerequisites

| Requirement | Version / Setup |
| --- | --- |
| Node.js | `^20.19.0` or `>=22.12.0` |
| npm | Included with Node.js |
| Firebase | A project with Email/Password authentication enabled |
| Demo accounts | One Firebase account for the Admin role and one for the Driver role |

### 1. Clone and install

```bash
git clone https://github.com/parvej-brur/abss-logistics-dispatch-console.git
cd abss-logistics-dispatch-console
npm install
```

### 2. Create the local environment file

```bash
cp .env.example .env.local
```

Fill `.env.local` using the setting names in `.env.example`. Enable **Email/Password** authentication in Firebase and add `localhost` to the authorized domains. The UID values determine workspace access, while the email addresses prefill the demo login buttons. Demo passwords are optional: leaving a password variable blank disables the corresponding one-click demo shortcut.

> [!NOTE]
> `.env.local` is ignored by Git and should remain on your machine. Vite exposes `VITE_` variables to browser code, so never store private server credentials or service-account secrets in this file.

### Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin / Dispatch Manager | `admin@abss-demo.com` | `AdminDemo@2026` |
| Normal User / Driver | `driver@abss-demo.com` | `DriverDemo@2026` |

### 3. Start the application

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run TypeScript project checks and create the production build |
| `npm run preview` | Serve the production build locally for a preview |
| `npm run lint` | Run ESLint across the project |
| `npm run typecheck` | Run TypeScript project checks |
| `npm test` | Run the Vitest suite once |

<p align="right"><a href="#top">Back to top</a></p>

---

## Project structure

This project uses a feature-oriented layout: workflow UI stays under `src/features`, application-wide setup stays under `src/app`, and shared layout, hooks, and clients have dedicated homes. Authentication and shipment tests sit beside the code they cover; shared test setup lives under `src/test`.

```text
.
├── docs/
│   ├── screenshots/                # Login, Admin, and Driver product tour captures
│   ├── preview.gif                 # Inline README walkthrough
│   └── preview.mp4                 # Full-resolution walkthrough
├── public/                         # Static assets served from the site root
│   ├── brand/                      # ABSS marks and lockups
│   ├── images/                     # Login and Driver illustrations
│   └── favicon.*
├── src/
│   ├── app/                        # App providers, route table, store, and MUI theme
│   │   ├── providers/
│   │   ├── router/
│   │   ├── store/
│   │   └── theme/
│   ├── components/layout/          # Shared application layout
│   ├── config/                     # Firebase and role configuration
│   ├── features/
│   │   ├── auth/                   # Firebase session, UID roles, route guard, role test
│   │   ├── dispatch/               # Admin assignment board, register, and details dialog
│   │   ├── driver/                 # Driver summary, route sequence, stop and failure UI
│   │   └── shipments/              # DummyJSON requests, mapping, types, Redux slice, tests
│   ├── hooks/                      # Shared hooks, including useDebounce
│   ├── lib/                        # Firebase initialization and DummyJSON fetch client
│   ├── pages/                      # Login, Admin, and Driver route components
│   ├── test/                       # Vitest and Testing Library setup
│   ├── App.tsx                     # Application composition root
│   ├── index.css                   # Global styles
│   └── main.tsx                    # Browser entry point
├── .env.example                    # Local configuration template
├── .gitignore
├── eslint.config.js                # ESLint rules
├── index.html                      # Vite HTML entry and document metadata
├── package.json                    # Scripts and dependencies
├── package-lock.json               # Locked npm dependency tree
├── tsconfig*.json                  # TypeScript project configuration
└── vite.config.ts                  # Vite, alias, build splitting, and Vitest setup
```

`src/features/shipments` owns the shared shipment model and Redux state used by both workspaces; `dispatch` and `driver` contain their respective workflow interfaces. Vite uses the root `index.html` as the application entry point, while files under `public/` are served from site-root paths.

<p align="right"><a href="#top">Back to top</a></p>

---

## Architecture

```mermaid
flowchart TD
  A[Firebase auth state] --> B[UID role mapping]
  B --> C[Guarded Admin or Driver route]
  C --> D[Shipment bootstrap]
  D --> E[Fetch DummyJSON users and carts in parallel]
  E --> F[Map cart and user records to shipments]
  F --> G[Redux Toolkit shipment entity state]
  G --> H[Admin dispatch and register]
  G --> I[Driver route and delivery actions]
```

This is a client-rendered Vite and React single-page application. React Router lazy-loads the Login, Admin, and Driver page modules in the browser. Firebase authentication state controls route access; shipment loading and mutations live in the shipments slice, and the Admin and Driver views select the data they need. Shipment mutations currently update the in-memory client store only.

<p align="right"><a href="#top">Back to top</a></p>

---

## API and data fetching

The app loads demonstration records from DummyJSON. The users and carts requests run together, then the mapper joins each cart to its user and creates the shipment model used by both workspaces.

| Request | Purpose |
| --- | --- |
| `https://dummyjson.com/users?limit=25` | Recipient identity and address source records |
| `https://dummyjson.com/carts?limit=20` | Cart items, quantities, prices, and totals used to build manifests and COD values |

The mapper joins records by `cart.userId` and `user.id`, not by array position. It derives tracking IDs from cart IDs, uses each cart’s discounted total for COD (falling back to its total), and rotates the Express, Standard, and Fragile priorities. The first three matched carts seed the Driver route; later matched carts begin unassigned. A cart without a matching user is skipped and surfaced as a mapping warning.

The async thunk stores loading, success, and failure status in Redux. Assignment, route order, delivery status, and failure notes are local Redux changes; there is no shipment write API in this implementation.

<p align="right"><a href="#top">Back to top</a></p>

---

## Project status and scope

This repository implements the client-side assessment workflow with Firebase sign-in and DummyJSON demonstration shipments. Firebase authenticates accounts, while the configured UID mapping assigns the Admin and Driver roles in the browser. Frontend route guards alone do not secure production operations; production authorization and shipment mutations would need enforcement by a trusted backend.

Shipment assignment, route order, delivery status, and failure notes are held in the Redux store for the current session. Refreshing the page reloads the seed data and clears those workflow changes. The repository includes focused Vitest coverage for role mapping, shipment mapping, and shipment reducer behavior.

<p align="right"><a href="#top">Back to top</a></p>

---

## State management

- **Authentication:** Firebase’s auth observer supplies the signed-in user; a configured UID mapping identifies the Admin or Driver role.
- **Shipment data:** Redux Toolkit’s entity adapter stores normalized records. A thunk loads the initial dataset, and memoized selectors derive the unassigned pool, driver route, and route summary.
- **Interaction state:** Search/filter values, pagination, open dialogs, and notices are component state. A shared `useDebounce` hook delays shipment search updates by 300 ms.
- **Persistence:** Shipment assignment, reordering, delivery status, and failure notes exist in memory only and reset when the page reloads. Firebase handles authentication persistence separately.

<p align="right"><a href="#top">Back to top</a></p>

---

## Performance decisions

- Page modules are lazy-loaded through React Router, with a page fallback while a module loads.
- The users and carts seed requests run concurrently, and the thunk condition avoids repeating a completed or already-running initial load.
- Shipment records use Redux Toolkit’s entity adapter and memoized selectors for derived lists and route totals.
- Shipment search is debounced by 300 ms; register and driver route lists use pagination (10 and 5 rows per page by default).

These are implementation choices; the project does not claim measured performance benchmarks.

<p align="right"><a href="#top">Back to top</a></p>

---

## Loading, error and empty states

- The Admin and Driver workspaces show layout-matched skeletons while shipment data is loading.
- A failed seed request exposes an error and retry action.
- The Admin register distinguishes an empty dataset from filters with no matches and offers a filter reset for the latter.
- The Admin and Driver surfaces show a warning when a cart could not be joined to a user record.
- Driver delivery actions provide an on-screen notice, and a failed delivery requires a note before it is recorded.

<p align="right"><a href="#top">Back to top</a></p>

---

## Accessibility and responsive design

Material UI layouts use responsive breakpoints for the Admin register and Driver workspace. The shipment search and filter controls have labels, icon-only actions include accessible names, and the sortable lists support keyboard interaction through dnd-kit’s keyboard sensor. Components use section headings and list semantics to keep the operational content navigable.

<p align="right"><a href="#top">Back to top</a></p>

---

## Author

<table>
  <tr>
    <td width="200" align="center" valign="top">
      <a href="https://github.com/parvej-brur"><img src="https://github.com/parvej-brur.png?size=240" width="140" alt="Parvej Sikdar"></a>
      <br><br>
      <a href="https://github.com/parvej-brur"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white"></a>
      <br>
      <a href="https://www.linkedin.com/in/parvej-sikdar/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"></a>
    </td>
    <td valign="top">
      <h3>Parvej Sikdar</h3>
      <b>Software Engineer (Frontend)</b>
      <p>
        I build production React, Next.js and TypeScript products and cross-platform React Native
        apps, with 4+ years of experience. As a sole frontend engineer, I owned architecture,
        deployment and store releases. I am seeking a role with ownership of architecture and delivery.
      </p>
      <p>
        <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-323330?style=flat-square&logo=javascript&logoColor=F7DF1E">
        <img alt="React" src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB">
        <img alt="Next.js" src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white">
        <img alt="React_Native" src="https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB">
        <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white">
        <img alt="Python" src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white">
      </p>
    </td>
  </tr>
</table>

<p align="right"><a href="#top">Back to top</a></p>
