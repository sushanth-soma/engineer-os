# ENGINEER OS

Personal Software Engineering Mastery Platform

**Tagline:** Think deeper. Design better. Build systems that scale.

A fully working, private, self-learning website for becoming a competitive software engineer (₹30–40 LPA product-based roles). Built with Next.js 16 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Supabase Auth + PostgreSQL, and Row Level Security.

---

## What's inside

- **Dashboard** — welcome back, streak, completion %, hours, continue-learning, recent notes
- **My Roadmap** — all 8 tracks with modules/chapters/lessons and lock-state progression
- **Learn / Lesson Workspace** — distraction-free lesson with markdown content, embedded YouTube videos, notes (autosave), knowledge checks, mark-complete, prev/next
- **DSA Practice** — problems with difficulty, hints, test cases, attempts tracking
- **LLD Studio / System Design Lab** — tracks for low-level and high-level design
- **CS Fundamentals** — core computer science track
- **Engineering Thinking** — real-world decision scenarios
- **Projects** — project-based learning section
- **Revision Center** — spaced repetition flashcards (Day 1, 3, 7, 14, 30, 60)
- **Analytics** — learning metrics
- **Interview Prep**, **Resource Library**, **Settings**
- **Authentication** — email/password + OAuth (Google/GitHub), email verification, password reset, logout, session persistence across devices
- **Row Level Security** — every user's data isolated; nothing public

## Tech stack

- Next.js 16 App Router, TypeScript
- Tailwind CSS + shadcn/ui components (Radix)
- Supabase Auth (email/password + OAuth) + PostgreSQL
- Zustand (auth state), React Markdown, Lucide icons, Framer Motion
- Vercel (hosting) + Supabase (free tier)

## Getting started (local development)

### 1. Prerequisites

- Node.js 18+ (v22 recommended)
- npm

### 2. Install dependencies

```bash
cd engineer-os
npm install
```

### 3. Environment variables

Copy the example file and fill in your Supabase credentials:

```bash
cp env.example .env.local
```

`.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Get these from your Supabase project: **Settings → API**. Never commit this file.

### 4. Set up the database

In your Supabase project, open the **SQL Editor** and run these files in order:

1. `supabase/migrations/001_initial_schema.sql` — tables, RLS, indexes
2. `supabase/migrations/002_seed_curriculum.sql` — all 8 tracks, lessons, videos, practice problems, quizzes, flashcards, achievements, resources

### 5. Configure auth redirect URLs

In Supabase: **Authentication → URL Configuration**. Add:

- Site URL: `http://localhost:3000` (and your production Vercel URL)
- Redirect URLs: `http://localhost:3000/auth/callback` (and `https://your-app.vercel.app/auth/callback`)

Enable **Email confirmations** if you want email verification (recommended).

### 6. Run locally

```bash
npm run dev
```

Open `http://localhost:3000`. Sign up, sign in, and start learning. Progress syncs via Supabase.

## Deployment to a public HTTPS URL

This app is designed to deploy on **Vercel** (free) with **Supabase** (free tier).

### Step A — Create a Supabase project

1. Go to https://supabase.com and create a free project.
2. Note your **Project URL** and **anon public key** (Settings → API).
3. Run the two migration SQL files in the SQL Editor (see above).
4. In Authentication → URL Configuration, add your Vercel domain as Site URL and `https://<your-domain>.vercel.app/auth/callback` as a Redirect URL.
5. (Optional) Enable Email confirmations under Authentication → Settings.

### Step B — Deploy on Vercel

1. Push this code to a GitHub repository (do NOT include `.env.local` or secrets).
2. Go to https://vercel.com, click **Add New Project**, import your GitHub repo.
3. Framework preset: **Next.js**. Build command: `npm run build`. Install command: `npm install`.
4. Add Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key
5. Click **Deploy**.

Vercel gives you a public HTTPS URL (e.g. `https://engineer-os.vercel.app`).

### Step C — Verify

1. Open your Vercel URL.
2. Sign up with email/password (verify email if enabled).
3. Sign in — you should see the Dashboard with the curriculum.
4. Open the same URL in another browser/device and sign in — your progress is synced.

### Free-tier notes

- **Supabase Free**: 500 MB database, 50k monthly active users — plenty for a personal app.
- **Vercel Hobby**: free, includes automatic HTTPS and a `.vercel.app` domain.

No credit card required for either free tier.

## Database schema

Defined in `supabase/migrations/001_initial_schema.sql`. Key tables:

- `learning_tracks`, `modules`, `chapters`, `lessons` — curriculum (readable by all authenticated users)
- `videos`, `lesson_resources`, `quizzes`, `quiz_questions`, `flashcards` — content
- `lesson_progress`, `video_progress`, `notes`, `problem_attempts`, `quiz_attempts`, `flashcard_reviews`, `revision_schedule` — user-owned (RLS: only the owner can read/write)
- `user_profiles`, `daily_goals`, `user_achievements`, `user_preferences` — user settings

All user-owned tables enforce Row Level Security: `auth.uid() = user_id`.

## Curriculum

Eight tracks are seeded via `supabase/migrations/002_seed_curriculum.sql`:

1. Programming Fundamentals & Engineering Thinking
2. Data Structures & Algorithms
3. Low-Level Design (LLD)
4. High-Level Design & System Design
5. Core Computer Science
6. Backend & Production Engineering
7. Engineering Excellence & DevOps
8. Engineering Thinking & Real-World Decision Making

Each track has modules, chapters, and actual lessons with markdown content, YouTube videos, resources, and quizzes. DSA practice problems include Two Sum, Valid Parentheses, Binary Search, and more.

## Security

- Authentication via Supabase (secure password handling, sessions in httpOnly-style cookies via the SSR client)
- Row Level Security on all user data
- No secrets in the frontend or repository
- No public user profiles; notes and progress are private
- Works without any AI API key — fully usable on the free tier

## Project status

Build passes (`npm run build`). Core features implemented: auth, dashboard, roadmap, lesson workspace with video + notes, practice problems, revision center, analytics, settings. Deploy to Vercel + Supabase for a live HTTPS URL.

---

*Build ENGINEER OS. One lesson at a time.*
