<div align="center">
  <br />

# SubTrackify — Subscription Tracker

A full-stack Subscription Management System consisting of:

- Backend: Node.js + Express API with MongoDB (Mongoose), authentication, reminder workflows and email notifications.
- Frontend: React (Vite) single-page dashboard for managing subscriptions, user profile and settings.

This README documents the real project architecture, API, key workflows, environment variables and how to run the project locally.

Demo placeholders

- Live Demo: <DEMO_LINK>
- API Base URL: <API_URL>
- Frontend URL: <FRONTEND_URL>

## Overview

SubTrackify helps users keep track of recurring subscriptions (price, billing frequency, renewal dates, payment method and category). Key capabilities implemented in this repo:

- User sign-up / sign-in with JWT-based authentication.
- CRUD operations for subscriptions (create, list, delete; update is scaffolded but commented out).
- Automatic reminder workflows using Upstash Workflows; reminder emails are sent via Nodemailer.
- Rate-limiting and bot protection via Arcjet middleware.
- Frontend SPA with pages for sign-in/sign-up, dashboard (active/expired/upcoming), add-subscription and user settings.

## Repository structure (top-level)

backend/

- app.js # Express application entry
- config/ # Configuration for env, arcjet, upstash, nodemailer
- controllers/ # Route handlers (auth, user, subscription, workflow)
- database/ # MongoDB connection helper
- middlewares/ # Auth, error handler, arcjet protection
- models/ # Mongoose models (User, Subscription)
- routes/ # Express routers
- utils/ # Email templates and send-email helper

frontend/

- src/
  - App.jsx # App routes and auth gating
  - api/apiConfig.js # Axios instance and interceptors
  - context/ # React context providers (User, Subscriptions)
  - pages/ # SignIn, SignUp, Home (dashboard), Subscriptions, Settings
  - components/ # Layout, Sidebar, Header, Subscription cards, modals, Spinner, etc.
  - index.css, main.jsx # App bootstrap and styles

## Tech stack

- Backend: Node.js, Express, Mongoose (MongoDB), JWT (jsonwebtoken), bcryptjs, Nodemailer, Upstash Workflows
- Middleware / Protection: Arcjet (@arcjet/node)
- Frontend: React (Vite), Tailwind CSS, Axios, React Router

## Environment variables

The backend loads environment variables from files named like `.env.development.local` (see `backend/config/env.js`). Important variables used by the code:

| Variable       | Purpose                                                  |
| -------------- | -------------------------------------------------------- |
| PORT           | Server port the API listens on                           |
| NODE_ENV       | Node environment (development/production)                |
| SERVER_URL     | Public server URL (used by workflows)                    |
| DB_URI         | MongoDB connection string                                |
| JWT_SECRET     | Secret for signing JWTs                                  |
| JWT_EXPIRES_IN | JWT expiry (e.g. '7d')                                   |
| ARCJET_ENV     | Arcjet environment config                                |
| ARCJET_KEY     | Arcjet API key for protection middleware                 |
| QSTASH_TOKEN   | Upstash QStash token (workflow client)                   |
| QSTASH_URL     | Upstash QStash base URL                                  |
| EMAIL_PASSWORD | Password / app-password for the configured email account |

Make sure to create an environment file in `backend/` such as `.env.development.local` with these variables when running locally.

## Backend — Architecture and key files

- `backend/app.js` — Express app setup, CORS (frontend origin `http://localhost:5173`), JSON parsing, Arcjet protection middleware, route registration and DB connect on start.
- `backend/config/upstash.js` — Exports `workflowClient` configured with `QSTASH_URL` and `QSTASH_TOKEN` to trigger Upstash Workflows.
- `backend/config/arcjet.js` — Arcjet protection configured with token bucket rate limiter and bot detection.
- `backend/config/nodemailer.js` — Nodemailer transporter using a Gmail account (configured via `EMAIL_PASSWORD`).

### Models

- `User` (Mongoose model) — fields:

  - name: String (required, 2–50 chars)
  - email: String (required, unique, validated)
  - password: String (required, hashed)

- `Subscription` (Mongoose model) — fields:
  - name: String (required)
  - price: Number (required, >= 0)
  - currency: String (USD/EUR/INR)
  - frequency: String (daily/weekly/monthly/yearly)
  - category: String (enum)
  - paymentMethod: String (required)
  - status: String (active/cancelled/expired)
  - startDate: Date (required, must be in the past)
  - renewalDate: Date (optional — auto-calculated from startDate + frequency)
  - user: ObjectId (ref User, required)

Subscription model also auto-calculates `renewalDate` before save (if not provided) and sets `status` to `expired` if renewal date is in the past.

### API routes (backend)

Base URL (development): http://localhost:<PORT> (set via env)

Auth

- POST /auth/sign-up — Create new user. Request body: { name, email, password }. Returns a JWT and user object.
- POST /auth/sign-in — Sign in. Request body: { email, password }. Returns JWT and user.
- POST /auth/sign-out — Sign out (frontend-driven; server returns a success message).

Users (protected — require Authorization: Bearer <token>)

- GET /users — List all users (admin-style endpoint; available in code).
- GET /users/:id — Get user profile (protected, returns user without password).
- PUT /users/:id — Update user (only allowed for the same user; validates name, email, password length).
- DELETE /users/:id — Delete user and cascade-delete subscriptions (transactional).

Subscriptions (protected)

- POST /subscriptions — Create a subscription. Body contains subscription fields. On create the server triggers a reminder workflow (Upstash) for that subscription.
- DELETE /subscriptions/:id — Delete a subscription (ownership enforced).
- GET /subscriptions/user/:id — Get all subscriptions for a user (ownership enforced).
- GET /subscriptions/upcoming-renewals — Placeholder endpoint returning a simple message (implemented as a stub).

Workflows

- POST /workflows/subscription/reminder — Endpoint used by the Upstash workflow system. The workflow implementation (`backend/controllers/workflow.controller.js`) runs scheduled sleeps and sends reminder emails via Nodemailer at 7/5/2/1 days before renewal.

### Auth flow

1. User signs up via `/auth/sign-up`. Server creates a user (password hashed with bcrypt) and returns a JWT signed with `JWT_SECRET`.
2. Frontend stores the JWT in localStorage and sets Authorization headers on API requests.
3. Protected routes use `auth.middleware.js` which verifies the JWT and loads the user into `req.user`.

### Reminders and Upstash Workflows

- When a subscription is created, the backend triggers an Upstash Workflow via `workflowClient.trigger(...)` pointing to the server's `/workflows/subscription/reminder` endpoint and passing the `subscriptionId`.
- The workflow code sleeps until each reminder time then calls `sendReminderEmail` to deliver emails.
- Emails are sent via Nodemailer using the configured Gmail account and `EMAIL_PASSWORD` app password.

### Arcjet protection

- Arcjet middleware runs early in `app.js` and enforces rate limiting and bot detection using `@arcjet/node` and rules defined in `backend/config/arcjet.js` (token bucket, detectBot, shield rules). If a request is denied the middleware returns 429/403 accordingly.

## Frontend — Overview

- Tech: React (Vite), Tailwind CSS, Axios
- Entry: `frontend/src/main.jsx` and `frontend/src/App.jsx` manage routing and auth gating.
- Authentication: Token stored in localStorage, `api/apiConfig.js` adds `Authorization: Bearer <token>` header. `UserContext` reads current user via `/users/:id`.
- Pages:
  - SignIn, SignUp: handle authentication flows and save JWT.
  - Home: Dashboard showing tabs (Active, Expired, Upcoming Renewals, Insights).
  - Subscriptions: Form to add a new subscription (client-side validation).
  - Settings: Profile update and account deletion UI (uses modal pattern consistent with subscription delete confirmation).

Key frontend behaviors

- `Subscriptions` page validates fields (name, price, paymentMethod, startDate) and converts types before calling `createSub` from `SubContext` which hits POST /subscriptions.
- API client (`api/apiConfig.js`) handles 401 redirects to /sign-in, and retries on 429 with exponential backoff.

## Local development — quick start

Prerequisites

- Node.js (v18+ recommended)
- MongoDB instance (local or hosted) and connection URI
- Upstash QStash credentials (optional if you want workflows to run)

1. Backend

```bash
cd backend
npm install
# create .env.development.local with the variables listed above (PORT, DB_URI, JWT_SECRET, ...)
# Example minimal env for local testing:
# PORT=5500
# DB_URI=mongodb://localhost:27017/subtrackify
# JWT_SECRET=your_jwt_secret
# JWT_EXPIRES_IN=7d
# SERVER_URL=http://localhost:5500
# QSTASH_URL=<your_upstash_url>
# QSTASH_TOKEN=<your_upstash_token>
# EMAIL_PASSWORD=<gmail_app_password>

npm run dev
```

The server will start and connect to MongoDB. Create a user via /auth/sign-up to receive a JWT.

2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on Vite (default port 5173). It expects the API at the backend base URL configured in `frontend/src/api/apiConfig.js` (default `http://localhost:5500`). Update that if your backend uses a different port or host.

3. Running workflows locally

- Workflows are triggered by the server when creating subscriptions. To test reminders locally without Upstash, you can call the workflow endpoint directly with a subscription ID:

```bash
# trigger reminder workflow (example)
curl -X POST http://localhost:5500/workflows/subscription/reminder -H "Content-Type: application/json" -d '{"subscriptionId":"<SUBSCRIPTION_ID>"}'
```

Note: In production the Upstash Workflow client triggers the workflow and the workflow's `serve` function runs scheduled sleeps. For development you can call the endpoint to exercise the handler logic.

## API reference (summary)

Auth

- POST /auth/sign-up

  - body: { name, email, password }
  - response: { success, data: { token, user } }

- POST /auth/sign-in
  - body: { email, password }
  - response: { success, data: { token, user } }

Users (protected)

- GET /users — list users
- GET /users/:id — get user profile
- PUT /users/:id — update current user's profile (name/email/password)
- DELETE /users/:id — delete user and associated subscriptions

Subscriptions (protected)

- POST /subscriptions

  - body: { name, price, currency, frequency, category, paymentMethod, startDate }
  - response: { success, data: { subscription, workflowRunId } }

- GET /subscriptions/user/:id

  - response: { success, data: [ subscriptions ] }

- DELETE /subscriptions/:id

Workflows

- POST /workflows/subscription/reminder
  - payload: { subscriptionId }

## Features (implemented)

- User registration, login and JWT-based auth
- Subscription creation with validation and server-side renewal calculations
- Upstash-based reminder workflows with scheduled reminder emails (7/5/2/1 days before renewal)
- Arcjet protection: rate limiting and bot detection
- Frontend dashboard with tabs for Active/Expired/Upcoming/Insights
- Add subscription form with client-side validation and helpful error messages
- Account settings: update profile, delete account (deletes subscriptions)

## Notes and security

- Keep `JWT_SECRET`, database credentials and `EMAIL_PASSWORD` out of source control.
- Arcjet keys and Upstash tokens must be kept secret.
- For sending email via Gmail you should use an app password (or an email provider intended for programmatic sending).

## License

There is no top-level LICENSE file in this repository. Check with the project owner if you need a specific open-source license added.

---

Overwrite README.md with the completely regenerated version.
</a>
<br />

  <div>
    <img src="https://img.shields.io/badge/node.js-339933?style=for-the-badge&logo=Node.js&logoColor=white" alt="node.js" />
    <img src="https://img.shields.io/badge/express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="express.js" />
    <img src="https://img.shields.io/badge/-MongoDB-13aa52?style=for-the-badge&logo=mongodb&logoColor=white" alt="mongodb" />
  </div>

  <h3 align="center">A Subscription Management System API</h3>

   <div align="center">
     Build this project step by step with our detailed tutorial on <a href="https://www.youtube.com/@javascriptmastery/videos" target="_blank"><b>JavaScript Mastery</b></a> YouTube. Join the JSM family!
    </div>
</div>

## 📋 <a name="table">Table of Contents</a>

1. 🤖 [Introduction](#introduction)
2. ⚙️ [Tech Stack](#tech-stack)
3. 🔋 [Features](#features)
4. 🤸 [Quick Start](#quick-start)
5. 🕸️ [Snippets (Code to Copy)](#snippets)
6. 🔗 [Assets](#links)
7. 🚀 [More](#more)

## 🚨 Tutorial

## <a name="introduction">🤖 Introduction</a>

Build a **production-ready Subscription Management System API** that handles **real users, real money, and real business logic**.

Authenticate users using JWTs, connect a database, create models and schemas, and integrate it with ORMs. Structure the architecture of your API to ensure scalability and seamless communication with the frontend.

## <a name="tech-stack">⚙️ Tech Stack</a>

- Node.js
- Express.js
- MongoDB

## <a name="features">🔋 Features</a>

👉 **Advanced Rate Limiting and Bot Protection**: with Arcjet that helps you secure the whole app.

👉 **Database Modeling**: Models and relationships using MongoDB & Mongoose.

👉 **JWT Authentication**: User CRUD operations and subscription management.

👉 **Global Error Handling**: Input validation and middleware integration.

👉 **Logging Mechanisms**: For better debugging and monitoring.

👉 **Email Reminders**: Automating smart email reminders with workflows using Upstash.

and many more, including code architecture and reusability

## <a name="quick-start">🤸 Quick Start</a>

Follow these steps to set up the project locally on your machine.

**Prerequisites**

Make sure you have the following installed on your machine:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/en)
- [npm](https://www.npmjs.com/) (Node Package Manager)

**Cloning the Repository**

```bash
git clone https://github.com/rakshitpoonia/SubTrackify.git
cd SubTrackify
```

**Installation**

Install the project dependencies using npm:

```bash
npm install
```

**Set Up Environment Variables**

Create a new file named `.env.local` in the root of your project and add the following content:

```env
# PORT
PORT=5500
SERVER_URL="http://localhost:5500"

# ENVIRONMENT
NODE_ENV=development

# DATABASE
DB_URI=

# JWT AUTH
JWT_SECRET=
JWT_EXPIRES_IN="1d"

# ARCJET
ARCJET_KEY=
ARCJET_ENV="development"

# UPSTASH
QSTASH_URL=http://127.0.0.1:8080
QSTASH_TOKEN=

# NODEMAILER
EMAIL_PASSWORD=
```

**Running the Project**

```bash
npm run dev
```

Open [http://localhost:5500](http://localhost:5500) in your browser or any HTTP client to test the project.

## <a name="snippets">🕸️ Snippets</a>

<details>
<summary><code>Dummy JSON Data</code></summary>

```json
{
  "name": "Netflix",
  "price": 649,
  "currency": "INR",
  "frequency": "monthly",
  "category": "Entertainment",
  "startDate": "2025-01-20T00:00:00.000Z",
  "paymentMethod": "Credit Card"
}
```

</details>

## <a name="links">🔗 Links</a>

- **Arcjet** - [https://launch.arcjet.com/4g2R2e4](https://launch.arcjet.com/4g2R2e4)
- **Upstash** - [https://bit.ly/42ealiN](https://bit.ly/42ealiN)
