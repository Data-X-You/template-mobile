# template-mobile

> Data X You — Mobile app starter

Expo 55 · React Native 0.83 · TypeScript 5.8 · Expo Router · Supabase · New Architecture

## Quick start

Click **Use this template** on GitHub, create your repo, then:

```bash
pnpm install
cp .env.example .env.local   # fill in your Supabase keys
pnpm dev
```

## Stack

| Layer | Technology |
|---|---|
| Framework | Expo 55 (SDK 55) |
| Navigation | Expo Router 4 |
| Language | TypeScript 5.8 (strict) |
| Architecture | React Native New Architecture |
| Database | Supabase (Postgres + RLS) |
| Auth | Supabase Auth |
| Validation | Zod 3.24 |
| Linting | ESLint 9 flat config |
| Formatting | Prettier 3 |
| Builds | EAS Build |

## Project structure

```
app/
  _layout.tsx          # Root layout (Stack navigator)
  (tabs)/
    _layout.tsx        # Tab navigator
    index.tsx          # Home screen
src/
  lib/
    supabase.ts        # Supabase client singleton
```

## Secrets

Set in `.env.local` — never commit these:

```
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
```

For EAS builds, add `EXPO_TOKEN` as a GitHub Actions secret.

## Before you ship

- [ ] Update `bundleIdentifier` (iOS) and `package` (Android) in `app.json`
- [ ] Update `name` and `slug` in `app.json`
- [ ] Configure EAS: `eas build:configure`
- [ ] Enable RLS on all Supabase tables
- [ ] Set up `EXPO_TOKEN` in GitHub secrets for CI builds
