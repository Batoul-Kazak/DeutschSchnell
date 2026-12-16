# DeutschSchnell

A German learning web app with structured courses from A1 to C1, interactive lessons and quizzes, timed level tests, and progress tracking. Built with React and TypeScript.

**Live demo:** https://deutsch-schnell.vercel.app/

## Features

- **Courses by level (A1–C1)** with lessons and quizzes in a guided order
- **Lessons** with vocabulary (filterable by word type), dialogues, grammar and reading sections
- **Quizzes** with five question types: reading, flashcards, matching, fill-in-the-blank and writing
- **Level tests** with a countdown timer, scoring and feedback by score range
- **Progress saved locally** in the browser, so learners can continue where they left off
- **Search** across lessons, events, instructors and FAQs, with keyboard navigation
- **Light and dark theme**
- **Contact form** with validation
- **Admin dashboard** with charts (currently sample data)
- Responsive landing page with smooth-scroll navigation

## Tech stack

| Area                 | Tools                      |
| -------------------- | -------------------------- |
| Framework            | React 18, TypeScript, Vite |
| Routing              | React Router               |
| Data fetching        | TanStack Query             |
| Forms                | React Hook Form            |
| Styling              | Tailwind CSS               |
| Charts and animation | Recharts, Framer Motion    |

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build     # type-check and create the production build in dist/
npm run preview   # preview the production build locally
npm run lint      # run ESLint
```

## Project structure

```
src/
  components/   reusable UI and landing-page sections
  context/      theme and learner-progress providers
  hooks/        custom hooks (search, timer, test logic, courses)
  pages/        route-level pages (lessons, quizzes, tests, admin)
  constants/    static content and configuration
  types/        shared TypeScript types
public/
  data/         course, lesson, quiz and test content as JSON
```

## Content and data

All learning content is stored as static JSON in `public/data` and loaded with TanStack Query:

- `courses.json` and `level-metadata.json` for the course catalog and test levels
- `lessons/<level>/` for each level's manifest, lessons and quizzes
- `tests/<level>.json` for level test questions

Progress and theme are stored in the browser's `localStorage`.

## Deployment

The app is deployed on [Vercel](https://vercel.com). A `vercel.json` rewrite sends all routes to `index.html`, so direct links and page refreshes work with client-side routing.

## Roadmap

- Connect to an ASP.NET backend for authentication, progress sync and content management
- Validate API responses with Zod
- Replace the admin dashboard's sample data with real analytics
- Add unit tests for scoring and test logic
