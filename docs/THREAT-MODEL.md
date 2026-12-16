# Threat model

Last reviewed: 2026-12-16. Review again when the site gains a form, sign-in, a database, payments or a new API.

## What the site is

A public portfolio: React, pre-rendered to static HTML, hosted on Vercel. No sign-in, no database, no uploads, no payments. Checklist used: OWASP ASVS 5.0 Level 1 and the OWASP Top 10 (2025).

## Data

| Data                                        | Where it lives                                                                  | Notes                                           |
| ------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------- |
| Spotify client id, secret and refresh token | Vercel environment variables; `.env.local` on the owner's machine (git-ignored) | Token scope is only `user-read-recently-played` |
| Recently played songs                       | Spotify, fetched per request; cached at Vercel's edge for 5 minutes             | Public by design                                |
| Visitor mode (recruiter or casual)          | Visitor's `localStorage`                                                        | Not personal                                    |

The site collects no visitor data. It sets no cookies. YouTube's player loads only when a visitor presses play, from `youtube-nocookie.com`.

## Entry points

- **The page:** static HTML and assets. The only input it reads is the URL hash, to pick a section.
- **`GET /api/recently-played`:** takes no input. It calls Spotify (token, then recently played) and Apple's iTunes search (one call per song, up to 8).
- **The repository:** pull requests, GitHub Actions, Dependabot.
- **The owner's machine:** dev tools run with the Spotify secrets loaded.

## Worst realistic outcomes

| Outcome                                           | How it could happen                                                    | What protects against it                                                                                                            |
| ------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Spotify token leaks; listening history readable   | Committed by mistake, or shown in an error                             | Secret scan before each commit, in CI and of the full history; GitHub push protection; the API returns a generic error              |
| Owner's machine compromised through a dev tool    | A vulnerable or malicious package                                      | `npm audit` in every check (fails on high or critical); Dependabot; CI installs with scripts off                                    |
| Site defaced                                      | A change pushed to `master` without review, or a compromised CI action | `master` protection with required checks; actions pinned to commit SHAs; read-only CI tokens                                        |
| Page framed or injected into                      | No security headers                                                    | `vercel.json`: Content-Security-Policy, `frame-ancestors 'none'`, HSTS, nosniff, and others                                         |
| Spotify or Vercel quota used up by request floods | Repeated calls to the API                                              | Edge cache (5 minutes); Spotify and iTunes calls are free; Vercel usage limits depend on the plan (the owner checks spend settings) |

## Known gaps

- `style-src` allows `'unsafe-inline'`, because the pre-rendered HTML has inline `style` attributes. Scripts are not affected.
- No rate limit on `/api/recently-played` beyond the edge cache.
- CodeQL runs only in CI, not in `npm run check`.
- Vercel project settings (who has access, environment variables, deployment protection) are not visible from the repo; the owner checks them.
