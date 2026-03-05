-- ═══════════════════════════════════════════════════════════════════
--  DEV ISLAND — Supabase Database Schema
--  Run this in your Supabase SQL editor (Dashboard > SQL Editor)
-- ═══════════════════════════════════════════════════════════════════

-- ─── contact_messages ───────────────────────────────────────────────
create table if not exists public.contact_messages (
  id           uuid default gen_random_uuid() primary key,
  name         text not null,
  email        text not null,
  message      text not null,
  created_at   timestamptz default now() not null,
  read         boolean default false
);

-- Only allow INSERT from anon users (public form submissions)
alter table public.contact_messages enable row level security;

create policy "Anyone can insert contact messages"
  on public.contact_messages
  for insert
  to anon
  with check (true);

-- Only authenticated users (you) can read messages
create policy "Owner can read messages"
  on public.contact_messages
  for select
  to authenticated
  using (true);

-- ─── high_scores ─────────────────────────────────────────────────────
create table if not exists public.high_scores (
  id           uuid default gen_random_uuid() primary key,
  player_name  text not null default 'Anonymous',
  score        integer not null,
  created_at   timestamptz default now() not null
);

alter table public.high_scores enable row level security;

-- Anyone can insert and read high scores
create policy "Anyone can insert high scores"
  on public.high_scores
  for insert
  to anon
  with check (true);

create policy "Anyone can read high scores"
  on public.high_scores
  for select
  to anon
  using (true);

-- ─── projects (optional — if you want dynamic projects) ──────────────
create table if not exists public.projects (
  id           uuid default gen_random_uuid() primary key,
  title        text not null,
  description  text,
  tags         text[] default '{}',
  github_url   text,
  live_url     text,
  image_url    text,
  featured     boolean default false,
  year         integer,
  sort_order   integer default 0,
  created_at   timestamptz default now()
);

alter table public.projects enable row level security;

create policy "Anyone can read projects"
  on public.projects
  for select
  to anon
  using (true);

-- ─── skills (optional — if you want dynamic skills) ──────────────────
create table if not exists public.skills (
  id           uuid default gen_random_uuid() primary key,
  name         text not null,
  category     text not null,
  level        integer check (level >= 0 and level <= 100),
  sort_order   integer default 0
);

alter table public.skills enable row level security;

create policy "Anyone can read skills"
  on public.skills
  for select
  to anon
  using (true);

-- ─── Sample data ─────────────────────────────────────────────────────
-- Optional: seed some skills
insert into public.skills (name, category, level, sort_order) values
  ('React', 'Frontend', 95, 1),
  ('TypeScript', 'Frontend', 90, 2),
  ('Three.js / WebGL', 'Frontend', 85, 3),
  ('Node.js', 'Backend', 88, 1),
  ('Python', 'Backend', 82, 2),
  ('PostgreSQL', 'Backend', 85, 3),
  ('Docker', 'Tools & DevOps', 80, 1),
  ('AWS / GCP', 'Tools & DevOps', 75, 2)
on conflict do nothing;
