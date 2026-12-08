# @littleorgans/auth-workos

## 0.3.1

No changes in this release.

## 0.3.0

### Patch Changes

- [#132](https://github.com/littleorgans/lilo-moon-template/pull/132) [`d671f4c`](https://github.com/littleorgans/lilo-moon-template/commit/d671f4c145f35a1700232b1a3a468b4cb6cd82e8) Thanks [@srobinson](https://github.com/srobinson)! - `@littleorgans/vite-config` now declares Vitest `^5.1.0` as its optional peer, the release its
  shared test defaults are tested with. A project on Vitest 4 moves to Vitest 5 when it takes this
  release.

  Dependencies move to their latest releases: `jose` 6.3.0 in `@littleorgans/auth` and
  `@littleorgans/auth-session`, `@workos-inc/node` 12.4.2 in `@littleorgans/auth-workos`, and
  `radix-ui` 1.8.3 and `tailwind-merge` 3.7.3 in `@littleorgans/ui`. The WorkOS SDK now returns
  timestamps as `Date` objects; `@littleorgans/auth-workos` converts them, so `MagicAuthCode` and
  `MfaChallenge` keep their ISO 8601 `expiresAt` strings.

  Projects that `@littleorgans/create-app` generates start on the same versions, Vitest 5 included.

- [#131](https://github.com/littleorgans/lilo-moon-template/pull/131) [`1a199b6`](https://github.com/littleorgans/lilo-moon-template/commit/1a199b668b0fcdda04e7a1066535e28bf86c3f50) Thanks [@srobinson](https://github.com/srobinson)! - `translateWorkOSError` now reads two WorkOS outages as `unavailable`, so a session refresh that hits
  one keeps the session and offers a retry. A network failure, which SDK 10 rewraps as
  `Error("Unexpected error: ...")` with the `TypeError` as its cause, was `provider`, so the session
  was `broken` and the page offered no retry. The SDK's own request timeout, an `OauthException` with
  status 408, was `unauthorized`, so the session was `ended` and its cookie cleared. Every other error
  keeps its reason.

## 0.2.1

## 0.2.0

## 0.1.0

### Minor Changes

- [#63](https://github.com/littleorgans/lilo-moon-template/pull/63) [`bba230c`](https://github.com/littleorgans/lilo-moon-template/commit/bba230c1301cd2c04e258749395dff97b2abe4d8) Thanks [@srobinson](https://github.com/srobinson)! - Add the quarantined WorkOS provider module for login flows, MFA, refresh, and signup organization
  provisioning.

- [#97](https://github.com/littleorgans/lilo-moon-template/pull/97) [`af11e53`](https://github.com/littleorgans/lilo-moon-template/commit/af11e533b4b63268760ddfc40037eee9af6e1123) Thanks [@srobinson](https://github.com/srobinson)! - Publish under the `@littleorgans` npm scope instead of `@lilo-moon`. Imports and the workspace
  source export condition move from `@lilo-moon/*` and `@lilo-moon/source` to `@littleorgans/*` and
  `@littleorgans/source`. Every package now ships an MIT `LICENSE`. Nothing was published under the
  old scope, so no deprecation is needed.

- [#93](https://github.com/littleorgans/lilo-moon-template/pull/93) [`2729a45`](https://github.com/littleorgans/lilo-moon-template/commit/2729a4509a3c553734afc21165da572b77d62dbd) Thanks [@srobinson](https://github.com/srobinson)! - Prepare the baseline libraries for independent consumers. Require expiring access tokens, preserve
  sessions during provider outages, namespace application cookies, and use POST signout with the
  provider logout redirect. Organization provisioning is an explicit application policy, and database
  scoping no longer inserts application rows.

  Keep TanStack server route boundaries visible to the compiler. The route option factories are
  replaced by literal server configuration and a shared postHandlers helper. Browser builds now reject
  server dependencies. Vite configuration takes the consuming workspace root and publishes compiled
  exports. CSS source registration works from installed libraries, themes accept application names,
  and heading size can be chosen independently of document level.

  These changes intentionally revise the initial APIs before the first external release.

### Patch Changes

- [#112](https://github.com/littleorgans/lilo-moon-template/pull/112) [`352e84b`](https://github.com/littleorgans/lilo-moon-template/commit/352e84b91f5535d55c6d297237f559ec736f783d) Thanks [@srobinson](https://github.com/srobinson)! - Published `exports` no longer carry the workspace-only `@littleorgans/source` condition. With it,
  an application running `vite dev` through `@littleorgans/vite-config` resolved these installed
  packages to their TypeScript `src` instead of the compiled `dist`, and Node refuses to strip types
  inside `node_modules`. Every JavaScript entry point now resolves to `dist` under every condition.
