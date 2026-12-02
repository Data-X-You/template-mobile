# template-mobile

Data X You starter for a native app: Expo (SDK 58), React Native, TypeScript, Expo Router and Supabase, built and shipped with EAS. Runs on iOS, Android and, if the project wants it, the web.

It carries the conventions our projects share: docs as the project contract, row-level security with a test for every table, configuration that fails loudly, no em dashes in customer-facing copy, and no AI attribution in git. It starts with a working sign-in: email, then a 6-digit code, with no password and no link.

## Start a project from it

1. On GitHub, click **Use this template**, name the repo, and clone it.
2. Rename the placeholders:

   | Where                                  | What to change                                                                    |
   | -------------------------------------- | --------------------------------------------------------------------------------- |
   | `package.json`                         | `name`                                                                            |
   | `app.json`                             | `name`, `slug`, `scheme`, `ios.bundleIdentifier`, `android.package`, brand colors |
   | `assets/images/`                       | icon, Android adaptive icon layers, splash icon, favicon (same file names)        |
   | `src/constants/theme.ts`               | brand colors                                                                      |
   | `supabase/config.toml`                 | `project_id`, and "My App" in the two email subjects                              |
   | `supabase/templates/sign-in-code.html` | "My App" and the colors                                                           |
   | `CLAUDE.md`, `docs/`                   | every `TODO`                                                                      |
   | This README                            | replace with the project's own (keep the sections that still apply)               |

3. Install and set up the environment:

   ```bash
   npm install
   ```

   ```bash
   cp .env.example .env.local
   ```

   Fill in `.env.local` (see [Environment variables](#environment-variables)).

4. Create a Supabase project (dev first), then link it and push the migrations:

   ```bash
   supabase link --project-ref <dev-project-ref>
   ```

   ```bash
   supabase db push
   ```

5. In the Supabase dashboard, under **Authentication > Emails**, paste `supabase/templates/sign-in-code.html` into both the **Confirm sign up** and **Magic link** templates, with the subject `Your <App name> code: {{ .Token }}`. In the Email provider settings, set the email OTP length to 6. Before real people sign in, set up custom SMTP (we use Resend); the built-in sender is for testing only.
6. Connect EAS (needs an Expo account in the Data X You organization):

   ```bash
   npm install --global eas-cli
   ```

   ```bash
   eas init
   ```

   `eas init` adds the project id to `app.json`; commit it. Then add the two `EXPO_PUBLIC_*` variables for each EAS environment (development, preview, production), on expo.dev under **Project > Environment variables** or with `eas env:create`.

7. In GitHub: **Settings > Branches**, protect `main` and require the CI checks.

You need Node 24 (see `.nvmrc`; 22.13 or later also works) and the [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started). For the simulators: Xcode (Mac only) and Android Studio.

## Run it

```bash
npm start
```

Then press `i` for the iOS simulator, `a` for Android or `w` for the web. The project uses a development build (`expo-dev-client`). Until you have one installed, press `s` to switch to Expo Go, which is enough for the starter screens. Build one with:

```bash
eas build --profile development --platform ios
```

| Command                           | What it does                                                   |
| --------------------------------- | -------------------------------------------------------------- |
| `npm start`                       | Expo dev server                                                |
| `npm run ios` / `android` / `web` | Dev server, opening one platform                               |
| `npm test`                        | Unit tests (Jest with jest-expo)                               |
| `npm run lint`                    | ESLint, zero warnings allowed                                  |
| `npm run typecheck`               | TypeScript, strict                                             |
| `npm run format`                  | Prettier (`format:check` only checks)                          |
| `npm run check:copy`              | Fails on em dashes in user-facing source and `app.json`        |
| `npm run check`                   | Everything CI checks except the bundle                         |
| `npm run doctor`                  | `expo-doctor`: dependency and config problems                  |
| `npm run db:types`                | Regenerate `src/lib/database.types.ts` from the linked project |

Add packages with `npx expo install <package>`, not `npm install`: it picks the version that matches the SDK. Git hooks install with `npm install`: the pre-commit hook lints and formats staged files, and the commit-msg hook rejects AI attribution.

## Where things live

| Path                     | What it is                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `src/app/`               | Screens (Expo Router). Every file is a route; `_layout.tsx` files define the navigators    |
| `src/app/_layout.tsx`    | Root layout: splash screen, session, and the guard between `sign-in` and `(tabs)`          |
| `src/app/sign-in.tsx`    | Email and 6-digit code sign-in. The same flow creates the account the first time           |
| `src/lib/env.ts`         | Environment values. Missing ones throw; there are no fallbacks                             |
| `src/lib/supabase.ts`    | The Supabase client. The session is kept on the device with `expo-sqlite`                  |
| `src/lib/session.tsx`    | `SessionProvider` and `useSession()`                                                       |
| `src/constants/theme.ts` | Colors, spacing and radii, used through `useTheme()`                                       |
| `supabase/migrations/`   | Every schema change, as SQL                                                                |
| `supabase/tests/`        | Access-rule tests, one file per table                                                      |
| `supabase/templates/`    | The sign-in code email                                                                     |
| `docs/`                  | The project contract: requirements, architecture decisions, phase plan, open questions     |
| `scripts/`               | Repo checks (copy rule, commit messages, database tests)                                   |
| `CLAUDE.md`, `AGENTS.md` | Standing rules for every Claude Code session; `AGENTS.md` holds the Expo-specific guidance |

## Environment variables

Copy `.env.example` to `.env.local`. For builds, the same names live in EAS environment variables.

| Variable                               | What it is                                                                        |
| -------------------------------------- | --------------------------------------------------------------------------------- |
| `EXPO_PUBLIC_SUPABASE_URL`             | Supabase project URL                                                              |
| `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key (`sb_publishable_...`). Public by design; RLS does the protecting |

Both are required. `EXPO_PUBLIC_*` values are compiled into the app, so anyone can read them: never put a secret in one. Anything that needs a secret runs in a Supabase Edge Function. Use the new Supabase API keys and leave the legacy `anon` and `service_role` keys disabled.

## Database

Every schema change is a migration. Never edit the schema in the Supabase dashboard.

```bash
supabase migration new add_orders
```

Every new table needs, in the same pull request: row-level security on, explicit grants, explicit policies, and a test in `supabase/tests/` that tries each operation as each role. `supabase/migrations/20260101000000_profiles.sql` and `supabase/tests/profiles_rls.sql` show the pattern.

To run the access-rule tests locally (needs Docker):

```bash
supabase start
```

```bash
node scripts/test-db.mjs
```

After a schema change, run `npm run db:types` and commit the result. CI applies every migration to a fresh database and runs the access-rule tests on each pull request.

## Building and releasing

EAS builds the apps. `eas.json` has three profiles:

| Profile       | For                                             | EAS environment |
| ------------- | ----------------------------------------------- | --------------- |
| `development` | Day-to-day work, with the dev menu              | development     |
| `preview`     | Installable test builds for the team (internal) | preview         |
| `production`  | The stores. The build number goes up on its own | production      |

```bash
eas build --profile preview --platform all
```

```bash
eas build --profile production --platform all
```

```bash
eas submit --platform ios
```

Version numbers are kept by EAS (`appVersionSource: remote`). A change to native code (a new package with native code, a config plugin, a permission) needs a new development build; JavaScript changes do not.

## Conventions

- **The docs are the contract.** Read `docs/` before changing behavior. Decisions (ADRs) live in `docs/02-ARCHITECTURE.md`; open questions in `docs/04-OPEN-QUESTIONS.md`.
- **Copy:** no em dashes in anything a customer can read. Use a period, comma or colon.
- **Git:** small commits that say what and why. No AI attribution in commits or pull requests.
- **Secrets:** never in the app. Only in Supabase (Edge Function secrets) and EAS. Never commit them.
