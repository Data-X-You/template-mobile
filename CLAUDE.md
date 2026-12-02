@AGENTS.md

# CLAUDE.md

Standing rules for every session in this repository. Fill in the TODOs when the project starts, and keep "Where we are" current. `AGENTS.md` (loaded above) holds the Expo-specific guidance.

## What this is

TODO: one paragraph. Who it is for, what it does, which platforms (iOS, Android, web), and what is out of scope.

## Where we are

- **Done:** nothing yet. The repo is a fresh copy of the Data X You mobile template: sign-in with an emailed 6-digit code, two placeholder tabs, a `profiles` table with its access-rule test, CI.
- **Next:** Phase 0 in `docs/03-PHASE-PLAN.md`.

## The docs are the contract

Read `docs/` before proposing changes. `docs/00-README.md` is the map. The ADRs in `docs/02-ARCHITECTURE.md` are decisions, not suggestions: if you believe one is wrong, say so and stop; do not quietly build something different. `docs/04-OPEN-QUESTIONS.md` lists what is deliberately unresolved. Anything deferred gets written there, not left in your head.

## Where things live

- `src/app/`: screens (Expo Router). `_layout.tsx` holds the splash screen and the sign-in guard (`Stack.Protected`); `(tabs)/` is the signed-in app.
- `src/lib/env.ts`: environment values. `src/lib/supabase.ts`: the client. `src/lib/session.tsx`: `useSession()`.
- `src/constants/theme.ts` and `src/hooks/use-theme.ts`: colors and spacing. Use `useTheme()`, not hard-coded colors.
- `supabase/migrations/`, `supabase/tests/`, `supabase/templates/`: schema, access-rule tests, and the sign-in email.
- `scripts/`: repo checks. Keep scripts as files here rather than long inline commands.

## How we work

- Check before finishing: `npm run check` (format, lint, typecheck, tests, copy rules). For changes to config or packages, also `npm run doctor`.
- Add packages with `npx expo install`, never `npm install <package>`. Fetch the current Expo docs before touching an Expo API (see `AGENTS.md`).
- A change to native code (a package with native code, a config plugin, a permission in `app.json`) needs a new development build. Say so when you make one.
- Small commits, one logical change each. The message says what and why.
- Work on a branch and open a pull request. CI must pass before merging to `main`.
- Validate every input with Zod before it reaches the database.
- Do not delete users, files or data without asking the owner first.

## Attribution

Never add AI attribution anywhere. No Co-Authored-By trailers, no "Generated with Claude Code", no robot emoji, no "AI-assisted" notes: not in commit messages, pull request descriptions, code comments, README files or docs. `.claude/settings.json` turns off the automatic trailers, and the commit-msg hook and CI reject them. This rule also covers text you write yourself.

## Database rules

- Every schema change is a migration file under `supabase/migrations/`. Never click-edit the schema in the Supabase dashboard.
- **Every new table needs, in the same PR:** RLS enabled (nothing readable by default), explicit GRANTs (new Supabase projects grant the API roles nothing), explicit policies, and a test in `supabase/tests/` that tries each operation as each role. A table without a passing test is treated as an open table. Copy `profiles` as the pattern.
- Use `(select auth.uid())` in policies; never hard-code ids.
- After a schema change, run `npm run db:types` and commit `src/lib/database.types.ts`.
- Push to production only deliberately: `supabase db push --dry-run` first, and confirm which project is linked.

## Environment and secrets

- Environment values have no fallbacks by design (`src/lib/env.ts`). Missing configuration must fail loudly; never add a default to make an error go away.
- Everything in the app is public, including every `EXPO_PUBLIC_*` value. Only the publishable key goes in the app. Anything that needs a secret (the Supabase secret key, a paid API key) runs in a Supabase Edge Function that holds it as a secret. Never print or commit a secret.
- `.env.local` points at the dev project. EAS environment variables hold the values for each build profile.

## Copy

User-facing copy never uses em dashes (owner preference). Use a period, comma or colon instead. This covers screen text, titles, alerts, form labels, emails, the app name and store listing, and any string a person can see. Code comments and docs are exempt. `npm run check:copy` enforces it in `src/` and `app.json`.

## Services and decisions

- GitHub: `Data-X-You/TODO`. Expo project: TODO. Bundle id and package: `com.dataxyou.TODO`.
- Supabase project refs: dev `TODO`, prod `TODO`.
- Email: sign-in codes, never links. Custom SMTP through Resend before launch; the template is `supabase/templates/sign-in-code.html`.
- Things only the owner can do: TODO (Apple and Google developer accounts, store listings and screenshots, privacy policy, anything customer-facing that needs their voice).
