## Summary

<!-- What does this change, and why? -->

## Type of change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Refactor
- [ ] Documentation / chore

## Affected areas

- [ ] Screens and navigation (`src/app`)
- [ ] Components, hooks and theme (`src/components`, `src/hooks`, `src/constants`)
- [ ] Supabase client and app logic (`src/lib`)
- [ ] Database (`supabase`)
- [ ] Docs (`docs`, `CLAUDE.md`, `README.md`)
- [ ] App, build and repo config (`app.json`, `eas.json`, `package.json`, `.github`)

## Tested on

- [ ] iOS (simulator or device)
- [ ] Android (emulator or device)
- [ ] Web (only if the app ships on web)

## Checklist

- [ ] `npm run check` passes (format, lint, typecheck, tests, copy rules)
- [ ] New tables have RLS, grants, policies and a test in `supabase/tests/`
- [ ] `npm run db:types` re-run and committed after schema changes
- [ ] No secrets committed; new env vars added to `.env.example` and EAS
- [ ] Native change (new package with native code, plugin, permission)? A new development build is needed
- [ ] Docs and `CLAUDE.md` updated if a decision or the phase changed
- [ ] No AI attribution in commits or in this description

## Screenshots

<!-- For UI changes: before and after, iOS and Android. -->

## Related issues

<!-- Closes #123 -->
