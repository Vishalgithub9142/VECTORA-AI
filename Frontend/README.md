# Vectora AI — frontend

React 19 + Vite 8 + Tailwind CSS 4 single-page app for the Vectora AI interview studio.

## Scripts

```bash
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run lint     # eslint
```

`VITE_API_URL` (see `.env.development` / `.env.production`) is the backend base URL.

## Structure

```
src/
  index.css               Tailwind entry + design tokens (@theme), base styles, animations
  app.routes.jsx          route table: /login, /register, /home, /interview/:interviewId, 404
  shared/
    layout/               AppShell (app chrome) and AuthLayout (login/register split screen)
    ui/                   Button, Badge, Spinner, Skeleton, ScoreRing, Toast, FormField,
                          CopyButton, EmptyState, Logo, PageLoader
    lib/                  cn() class helper, date/byte formatters
    pages/                NotFound
  features/auth/          AuthProvider, useAuth, auth.api, Login/Register pages
  features/Interview/     InterviewProvider, useInterview, interview.api,
                          Home (create plan + history), Interview (report dashboard),
                          components (ResumeDropzone, ReportCard, QuestionCard,
                          RoadmapDay, SkillGapList, GeneratingOverlay)
```

## Conventions

- Pages are presentational; data fetching and mutations live in the `useAuth` / `useInterview` hooks
  backed by context providers.
- All HTTP goes through the feature `*.api.js` modules (`withCredentials: true`).
- Styling uses Tailwind utilities plus the tokens in `index.css`. Prefer the shared UI primitives
  over ad-hoc markup.
- User feedback uses the toast system (`useToast`) rather than `alert()`.
- Layouts are phone-first: test at 320 px width. Use `dvh` (not `vh`/`min-h-screen`) for full-height
  frames, 16 px form controls on mobile (so iOS does not zoom on focus), horizontal scrollers
  (`.scrollbar-none`) for tab bars, and `safe-area` padding for fixed/floating elements.
