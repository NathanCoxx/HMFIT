# HMIG.FIT

A personal fitness tracking app for iOS built with Expo and React Native. Tracks workouts, running stats, bench press history, Tonal sessions, and hikes for two users.

## Features

- **User select screen** — choose between Nathan, Mike, or a Sample data profile
- **Dashboard** — yearly stats including total workouts, time, miles run, bench max, Tonal sessions, and hikes
- **Stat detail** — drill into any stat for a full breakdown (workout log, PRs, pace, trail history, etc.)
- **Log workout** — dynamic form that adapts fields based on workout type (Run, Bench, Tonal, Hike, Freestyle)
- **Supabase backend** — all workout data stored in Postgres and synced in real time

## Stack

- [Expo](https://expo.dev) / React Native (SDK 54)
- [Expo Router](https://expo.github.io/router) — file-based navigation
- [Supabase](https://supabase.com) — Postgres database + REST API
- TypeScript

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and fill in your Supabase credentials:

```bash
cp .env.example .env
```

```
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Set up the database

Run the following in your Supabase SQL editor:

```sql
create table workouts (
  id uuid default gen_random_uuid() primary key,
  user_name text not null,
  date text not null,
  type text not null,
  duration text not null,
  distance text,
  weight text,
  reps text,
  program text,
  trail text,
  name text,
  created_at timestamptz default now()
);

alter table workouts enable row level security;
create policy "allow all" on workouts for all using (true) with check (true);
```

### 4. Run the app

```bash
npm start        # Expo dev server (scan QR with Expo Go)
npm run ios      # iOS simulator
```

### 5. Build for device

```bash
npx expo run:ios --device
```

Requires Xcode and a connected iPhone. On first run, set up signing in Xcode under **Signing & Capabilities**.

## Project structure

```
app/
  index.tsx        # User select screen
  dashboard.tsx    # Stats dashboard
  stat-detail.tsx  # Drill-down breakdown per stat
  LogWorkout.tsx   # Log a new workout
  _layout.tsx      # Expo Router navigation config
lib/
  supabase.ts      # Supabase client
store.ts           # Data access + stat computation
styles/
  auth.styles.js   # Shared dark-theme stylesheet
```
