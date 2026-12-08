---
"@littleorgans/vite-config": minor
"@littleorgans/auth": patch
"@littleorgans/auth-session": patch
"@littleorgans/auth-workos": patch
"@littleorgans/create-app": patch
"@littleorgans/ui": patch
---

`@littleorgans/vite-config` now declares Vitest `^5.1.0` as its optional peer, the release its
shared test defaults are tested with. A project on Vitest 4 moves to Vitest 5 when it takes this
release.

Dependencies move to their latest releases: `jose` 6.3.0 in `@littleorgans/auth` and
`@littleorgans/auth-session`, `@workos-inc/node` 12.4.2 in `@littleorgans/auth-workos`, and
`radix-ui` 1.8.3 and `tailwind-merge` 3.7.3 in `@littleorgans/ui`. The WorkOS SDK now returns
timestamps as `Date` objects; `@littleorgans/auth-workos` converts them, so `MagicAuthCode` and
`MfaChallenge` keep their ISO 8601 `expiresAt` strings.

Projects that `@littleorgans/create-app` generates start on the same versions, Vitest 5 included.
