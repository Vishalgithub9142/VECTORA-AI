# Vectora AI

An AI interview studio: paste a job description, upload your resume, and get a complete interview
strategy — match score, technical and behavioural questions with model answers, a skill-gap report,
a day-by-day preparation plan, and a resume rewritten for the role.

Built as a MERN app (Express 5 + MongoDB, React 19) on top of Google Gemini.

## Features

- **Interview strategy generation** — Gemini returns a strictly-typed JSON report (`matchScore`,
  `technicalQuestion[]`, `behaviouralQuestion[]`, `skillGap[]`, `preparationPlan[]`).
- **Tailored resume PDF** — Gemini drafts ATS-friendly HTML, Puppeteer renders it to PDF with
  JavaScript and all network requests disabled.
- **Accounts** — JWT in an `httpOnly` cookie, bcrypt hashing, token blacklist for instant logout.
- **Report history** — scoped per user, summary payloads only for the list view.
- **Hardened API** — helmet, tiered rate limits, Joi validation, PDF sniffing and size caps.

## Tech stack

| Layer | Tools |
| --- | --- |
| Backend | Node 20+, Express 5, Mongoose 9, Joi, Multer, pdf-parse, Puppeteer, `@google/genai` |
| Frontend | React 19, React Router 7, Tailwind CSS 4, Vite 8, axios |
| Tooling | Jest + Supertest (backend), ESLint 10 (frontend) |

## Project structure

```
Backend/
  app.js                 express app: helmet, rate limits, CORS, routes, error handler
  server.js              env validation, DB connection, graceful shutdown
  config/database.js
  controllers/           auth, interview
  middlewares/           auth (JWT + blacklist), upload (PDF only, 3 MB)
  models/                user, interviewReport, tokenBlacklist
  services/ai.service.js Gemini report + Puppeteer PDF
  tests/                 end-to-end API suite with mocked AI
Frontend/
  src/
    shared/              design system: ui primitives, layout shell, lib helpers
    features/auth/       context, hooks, api, login/register pages
    features/Interview/  context, hooks, api, dashboard + report pages, components
```

## Getting started

### Backend

```bash
cd Backend
npm install
cp .env.example .env      # then fill in the values
npm run dev               # http://localhost:3000
```

Required environment variables:

| Variable | Notes |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | At least 32 characters |
| `GOOGLE_GENAI_API_KEY` | Google AI Studio key |
| `FRONTEND_URL` | e.g. `http://localhost:5173` |
| `PORT` | Defaults to `3000` |
| `MONGODB_TEST_URI` | Only for tests; database name must contain `test` |

### Frontend

```bash
cd Frontend
npm install
npm run dev               # http://localhost:5173
```

`VITE_API_URL` points at the API (see `.env.development` / `.env.production`).

## API

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Create an account, sets the auth cookie |
| `POST` | `/api/auth/login` | Sign in |
| `POST` | `/api/auth/logout` | Blacklist the token and clear the cookie |
| `GET` | `/api/auth/get-me` | Current user (protected) |
| `POST` | `/api/interview/` | Generate a report — multipart: `resume` (PDF), `jobDescription`, `selfDescription` |
| `GET` | `/api/interview/` | List the user's reports (summary only) |
| `GET` | `/api/interview/report/:id` | Full report |
| `POST` | `/api/interview/resume/pdf/:id` | Tailored resume PDF |

Rate limits: 100 requests / 15 min globally, 20 / 15 min on auth, 5 / hour on report and PDF
generation.

## Testing

```bash
cd Backend
npm test
```

The suite connects to `MONGODB_TEST_URI` (the database name must include `test`), seeds fixtures,
wipes the collections afterwards and mocks Gemini, Puppeteer and pdf-parse.

## Design system

The frontend uses Tailwind CSS 4 with design tokens declared in `src/index.css`. The visual language
is a warm cream "paper" surface (`bg-canvas`, `bg-surface`, `text-ink`, `text-muted`) framed by a
violet → rose → ember gradient, with the same gradient reused for primary buttons, the logo accent and
headline words (`.bg-brand-gradient`, `.text-gradient`). Shared primitives live in `src/shared/ui`
(`Button`, `TextField`, `PasswordField`, `TextAreaField`, `Badge`, `ScoreRing`, `Toast`, …), and all
pages share the `AppShell` app frame or the split-screen `AuthLayout`.
