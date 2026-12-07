-- ENGINEER OS — Database Schema
-- Run this in your Supabase project SQL Editor.
-- All user-owned tables use Row Level Security (RLS).

-- ------------------------------------------------------------------
-- 1. Extensions
-- ------------------------------------------------------------------
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------------
-- 2. User profiles (extends Supabase auth.users)
-- ------------------------------------------------------------------
create table public.user_profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  avatar_url text,
  daily_target_minutes integer default 90,
  theme text default 'dark',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.user_profiles enable row level security;

create policy "Users can view own profile"
  on public.user_profiles for select
  using ( auth.uid() = id );

create policy "Users can insert own profile"
  on public.user_profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile"
  on public.user_profiles for update
  using ( auth.uid() = id );

-- ------------------------------------------------------------------
-- 3. Curriculum content (readable by all authenticated users)
-- ------------------------------------------------------------------
create table public.learning_tracks (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  goal text,
  order_index integer default 0,
  phase text,
  created_at timestamptz default now()
);

alter table public.learning_tracks enable row level security;
create policy "Authenticated users can view tracks"
  on public.learning_tracks for select
  using ( auth.role() = 'authenticated' );

create table public.modules (
  id uuid primary key default gen_random_uuid(),
  track_id uuid references public.learning_tracks(id) on delete cascade not null,
  slug text not null,
  title text not null,
  description text,
  order_index integer default 0,
  created_at timestamptz default now()
);

alter table public.modules enable row level security;
create policy "Authenticated users can view modules"
  on public.modules for select
  using ( auth.role() = 'authenticated' );

create table public.chapters (
  id uuid primary key default gen_random_uuid(),
  module_id uuid references public.modules(id) on delete cascade not null,
  slug text not null,
  title text not null,
  description text,
  order_index integer default 0,
  created_at timestamptz default now()
);

alter table public.chapters enable row level security;
create policy "Authenticated users can view chapters"
  on public.chapters for select
  using ( auth.role() = 'authenticated' );

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid references public.chapters(id) on delete cascade not null,
  slug text not null,
  title text not null,
  content_type text default 'text', -- text, video, exercise, assessment
  summary text,
  content text, -- markdown body
  estimated_minutes integer default 30,
  difficulty text default 'beginner', -- beginner, intermediate, advanced
  order_index integer default 0,
  is_published boolean default true,
  prerequisites uuid[] default '{}',
  created_at timestamptz default now()
);

alter table public.lessons enable row level security;
create policy "Authenticated users can view lessons"
  on public.lessons for select
  using ( auth.role() = 'authenticated' );

create table public.lesson_resources (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references public.lessons(id) on delete cascade not null,
  title text not null,
  url text not null,
  type text default 'link', -- link, video, document, course
  description text,
  created_at timestamptz default now()
);

alter table public.lesson_resources enable row level security;
create policy "Authenticated users can view lesson resources"
  on public.lesson_resources for select
  using ( auth.role() = 'authenticated' );

create table public.videos (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references public.lessons(id) on delete cascade not null,
  youtube_id text,
  title text not null,
  channel text,
  duration_seconds integer,
  description text,
  order_index integer default 0,
  created_at timestamptz default now()
);

alter table public.videos enable row level security;
create policy "Authenticated users can view videos"
  on public.videos for select
  using ( auth.role() = 'authenticated' );

-- ------------------------------------------------------------------
-- 4. User progress (user-owned, RLS)
-- ------------------------------------------------------------------
create table public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  lesson_id uuid references public.lessons(id) on delete cascade not null,
  status text default 'started', -- started, completed, needs_revision, mastered
  completed_at timestamptz,
  time_spent_seconds integer default 0,
  assessment_score numeric,
  updated_at timestamptz default now(),
  unique (user_id, lesson_id)
);

alter table public.lesson_progress enable row level security;
create policy "Users manage own lesson progress"
  on public.lesson_progress for all
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

create table public.video_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  video_id uuid references public.videos(id) on delete cascade not null,
  watched_seconds integer default 0,
  duration_seconds integer,
  watched_percentage numeric default 0,
  completed boolean default false,
  last_watched_at timestamptz default now(),
  unique (user_id, video_id)
);

alter table public.video_progress enable row level security;
create policy "Users manage own video progress"
  on public.video_progress for all
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

create table public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  lesson_id uuid references public.lessons(id) on delete cascade,
  title text not null,
  content text default '',
  is_pinned boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.notes enable row level security;
create policy "Users manage own notes"
  on public.notes for all
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

create table public.practice_problems (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null, -- dsa, lld, hld, sql, debugging, code_review, architecture, reasoning
  statement text not null,
  difficulty text default 'easy',
  related_concepts text[] default '{}',
  constraints text,
  hints text[] default '{}',
  test_cases jsonb default '[]',
  solution text,
  explanation text,
  time_limit_minutes integer default 30,
  is_published boolean default true,
  created_at timestamptz default now()
);

alter table public.practice_problems enable row level security;
create policy "Authenticated users can view practice problems"
  on public.practice_problems for select
  using ( auth.role() = 'authenticated' );

create table public.problem_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  problem_id uuid references public.practice_problems(id) on delete cascade not null,
  status text default 'started', -- started, solved, hinted, viewed_solution
  code text,
  time_spent_seconds integer default 0,
  solved_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (user_id, problem_id)
);

alter table public.problem_attempts enable row level security;
create policy "Users manage own problem attempts"
  on public.problem_attempts for all
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

-- ------------------------------------------------------------------
-- 5. Quizzes & assessments
-- ------------------------------------------------------------------
create table public.quizzes (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references public.lessons(id) on delete cascade,
  title text not null,
  description text,
  passing_score numeric default 70,
  created_at timestamptz default now()
);

alter table public.quizzes enable row level security;
create policy "Authenticated users can view quizzes"
  on public.quizzes for select
  using ( auth.role() = 'authenticated' );

create table public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid references public.quizzes(id) on delete cascade not null,
  question text not null,
  type text default 'multiple_choice', -- multiple_choice, written
  options jsonb default '[]',
  correct_answer text,
  rubric text, -- for written answers
  explanation text,
  order_index integer default 0,
  points integer default 1,
  created_at timestamptz default now()
);

alter table public.quiz_questions enable row level security;
create policy "Authenticated users can view quiz questions"
  on public.quiz_questions for select
  using ( auth.role() = 'authenticated' );

create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  quiz_id uuid references public.quizzes(id) on delete cascade not null,
  score numeric,
  passed boolean default false,
  answers jsonb default '{}',
  created_at timestamptz default now()
);

alter table public.quiz_attempts enable row level security;
create policy "Users manage own quiz attempts"
  on public.quiz_attempts for all
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

-- ------------------------------------------------------------------
-- 6. Flashcards & spaced repetition
-- ------------------------------------------------------------------
create table public.flashcards (
  id uuid primary key default gen_random_uuid(),
  category text not null, -- dsa, system_design, design_patterns, networking, databases, os, terminology
  front text not null,
  back text not null,
  difficulty text default 'beginner',
  created_at timestamptz default now()
);

alter table public.flashcards enable row level security;
create policy "Authenticated users can view flashcards"
  on public.flashcards for select
  using ( auth.role() = 'authenticated' );

create table public.flashcard_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  flashcard_id uuid references public.flashcards(id) on delete cascade not null,
  ease_factor numeric default 2.5,
  interval integer default 1,
  due_date timestamptz default now(),
  repetitions integer default 0,
  last_reviewed_at timestamptz,
  created_at timestamptz default now(),
  unique (user_id, flashcard_id)
);

alter table public.flashcard_reviews enable row level security;
create policy "Users manage own flashcard reviews"
  on public.flashcard_reviews for all
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

-- ------------------------------------------------------------------
-- 7. Revision schedule
-- ------------------------------------------------------------------
create table public.revision_schedule (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  lesson_id uuid references public.lessons(id) on delete cascade not null,
  next_revision_date timestamptz not null,
  interval_days integer default 1,
  repetition_count integer default 0,
  ease_factor numeric default 2.5,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (user_id, lesson_id)
);

alter table public.revision_schedule enable row level security;
create policy "Users manage own revision schedule"
  on public.revision_schedule for all
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

-- ------------------------------------------------------------------
-- 8. Learning sessions, goals, achievements, preferences
-- ------------------------------------------------------------------
create table public.learning_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  started_at timestamptz default now(),
  ended_at timestamptz,
  duration_seconds integer default 0,
  lessons_completed integer default 0
);

alter table public.learning_sessions enable row level security;
create policy "Users manage own learning sessions"
  on public.learning_sessions for all
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

create table public.daily_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  date date not null,
  target_minutes integer default 90,
  actual_minutes integer default 0,
  completed boolean default false,
  unique (user_id, date)
);

alter table public.daily_goals enable row level security;
create policy "Users manage own daily goals"
  on public.daily_goals for all
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  icon text,
  created_at timestamptz default now()
);

alter table public.achievements enable row level security;
create policy "Authenticated users can view achievements"
  on public.achievements for select
  using ( auth.role() = 'authenticated' );

create table public.user_achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  achievement_id uuid references public.achievements(id) on delete cascade not null,
  earned_at timestamptz default now(),
  unique (user_id, achievement_id)
);

alter table public.user_achievements enable row level security;
create policy "Users manage own user achievements"
  on public.user_achievements for all
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

create table public.user_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  key text not null,
  value jsonb not null default '{}',
  updated_at timestamptz default now()
);

alter table public.user_preferences enable row level security;
create policy "Users manage own preferences"
  on public.user_preferences for all
  using ( auth.uid() = user_id )
  with check ( auth.uid() = user_id );

-- ------------------------------------------------------------------
-- 9. Indexes
-- ------------------------------------------------------------------
create index idx_lesson_progress_user on public.lesson_progress(user_id);
create index idx_lesson_progress_lesson on public.lesson_progress(lesson_id);
create index idx_video_progress_user on public.video_progress(user_id);
create index idx_notes_user on public.notes(user_id);
create index idx_problem_attempts_user on public.problem_attempts(user_id);
create index idx_flashcard_reviews_due on public.flashcard_reviews(user_id, due_date);
create index idx_revision_schedule_due on public.revision_schedule(user_id, next_revision_date);
create index idx_modules_track on public.modules(track_id);
create index idx_chapters_module on public.chapters(module_id);
create index idx_lessons_chapter on public.lessons(chapter_id);
create index idx_videos_lesson on public.videos(lesson_id);

-- ------------------------------------------------------------------
-- 10. Updated-at triggers (helper function)
-- ------------------------------------------------------------------
create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

do $$
declare tbl text;
begin
  for tbl in (
    select tablename from pg_tables where schemaname='public'
      and tablename in (
        'user_profiles','learning_tracks','modules','chapters','lessons',
        'lesson_resources','videos','lesson_progress','video_progress','notes',
        'practice_problems','problem_attempts','quizzes','quiz_questions',
        'quiz_attempts','flashcards','flashcard_reviews','revision_schedule',
        'learning_sessions','daily_goals','achievements','user_achievements',
        'user_preferences'
      )
  ) loop
    execute format('create trigger update_%I_updated_at before update on public.%I for each row execute function update_updated_at_column()', tbl, tbl);
  end loop;
end $$;
