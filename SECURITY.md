# Security policy

## Reporting a vulnerability

Please report security problems privately, not in a public issue:
[open a private report](https://github.com/mochiicakes/mochii-portfolio/security/advisories/new) on GitHub.

Say what you found, where, and how to reproduce it. I aim to reply within 7 days and will tell you when it is fixed.

Please test only against your own copy of the site, not the live one, and do not access other people's data.

## Supported versions

Only the live site at https://mochii-portfolio.vercel.app and the `master` branch are supported. There are no releases.

## What is in scope

The site, its one server function (`/api/recently-played`) and this repository's code and settings. Third-party services the page uses (YouTube, Spotify, Apple iTunes, Vercel) are out of scope: report those to their owners.

See [docs/THREAT-MODEL.md](docs/THREAT-MODEL.md) for what the site handles and how it is protected.
