# @littleorgans/create-app

## 0.3.1

### Patch Changes

- [#134](https://github.com/littleorgans/lilo-moon-template/pull/134) [`15d38f7`](https://github.com/littleorgans/lilo-moon-template/commit/15d38f74e37b1865fba72c0d5399d37583b36d76) Thanks [@srobinson](https://github.com/srobinson)! - A project generated with `--service` and no web app installs again. Vitest 5 and
  `@littleorgans/vite-config` take Vite as a peer, and only the web app brought one, so `pnpm install`
  stopped with `ERR_PNPM_PEER_DEP_ISSUES`. The generated root now installs `vite` itself.

  The 24 hour release-age rule is removed. Generated projects set `minimumReleaseAge: 0` in
  `pnpm-workspace.yaml`, since pnpm 11 otherwise waits a day by default, and the printed steps no
  longer mention `ERR_PNPM_NO_MATURE_MATCHING_VERSION` or `minimumReleaseAgeExclude`. The rest of the
  supply-chain policy is unchanged.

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

## 0.2.1

### Patch Changes

- [#130](https://github.com/littleorgans/lilo-moon-template/pull/130) [`70475ed`](https://github.com/littleorgans/lilo-moon-template/commit/70475edce2e8199e833aa2bdca2f96ed1dd0e79f) Thanks [@srobinson](https://github.com/srobinson)! - `create-app` classifies this repository's new nightly `published-shape.yml` workflow as the
  template's own, so a generated project gets no copy of it. Generated projects are unchanged.

- [#125](https://github.com/littleorgans/lilo-moon-template/pull/125) [`14e3800`](https://github.com/littleorgans/lilo-moon-template/commit/14e38007df5ed1655b84a863063672ea71494481) Thanks [@srobinson](https://github.com/srobinson)! - A generated project's `AGENTS.md` names the full `lilo/build` skill set, and the `lilo/build-core`
  bundle that selects it, instead of `lilo/build/start-project` alone.

- [#127](https://github.com/littleorgans/lilo-moon-template/pull/127) [`0976e1e`](https://github.com/littleorgans/lilo-moon-template/commit/0976e1e742579b019cecfd29f70b50a20e02eda6) Thanks [@srobinson](https://github.com/srobinson)! - `create-app` classifies this repository's new `workos-contract.yml` workflow as the template's own,
  so a generated project gets no copy of it and needs no WorkOS secrets in CI. Generated projects are
  unchanged.

## 0.2.0

### Minor Changes

- [#123](https://github.com/littleorgans/lilo-moon-template/pull/123) [`1573e1d`](https://github.com/littleorgans/lilo-moon-template/commit/1573e1d6b0b14fc8fa0162e097992ba2279a4faa) Thanks [@srobinson](https://github.com/srobinson)! - Add `@littleorgans/create-app`, so `pnpm create @littleorgans/app` (or `npm create`) starts a
  project on the published packages: a Moon workspace with a TanStack Start web app (`--web`), a
  TypeScript service (`--service`), or both, and optionally Postgres (`--db`) with the identity
  migrations, the Atlas schema, the RLS seed and the database gates. Every choice is a flag:
  `--organization-policy` is required with a web app, names and ports default to the reference's and
  the command says when it took one. At a terminal it asks for what has no default. It writes only
  into a new or empty directory, then prints the remaining steps: the first commit and install, the
  OAuth callback to register, the environment, the database login role and its grant, and the first
  `moon ci --force`.

  The template is generated at build time from the reference app, the reference service, `db/` and
  the workspace root of the release commit, and pins every `@littleorgans/*` package and the
  reusable `moon-ci.yml` workflow at that release. A reference change the generator does not
  recognize fails the build, and `root:published-shape` requires every kind of project it writes to
  pass its own `moon ci` from the packed tarballs before a release.

### Patch Changes

- [#123](https://github.com/littleorgans/lilo-moon-template/pull/123) [`1573e1d`](https://github.com/littleorgans/lilo-moon-template/commit/1573e1d6b0b14fc8fa0162e097992ba2279a4faa) Thanks [@srobinson](https://github.com/srobinson)! - Validate npm's full scoped-package name length independently of the database login-role limit.
  Long legitimate project names remain accepted, while names npm cannot install are refused even
  when the project has no database.

- [#123](https://github.com/littleorgans/lilo-moon-template/pull/123) [`1573e1d`](https://github.com/littleorgans/lilo-moon-template/commit/1573e1d6b0b14fc8fa0162e097992ba2279a4faa) Thanks [@srobinson](https://github.com/srobinson)! - Clarify that bypassing the wait for a fresh release requires reviewing and approving its exact
  package versions, then removing those temporary approvals when the versions mature.

- [#123](https://github.com/littleorgans/lilo-moon-template/pull/123) [`1573e1d`](https://github.com/littleorgans/lilo-moon-template/commit/1573e1d6b0b14fc8fa0162e097992ba2279a4faa) Thanks [@srobinson](https://github.com/srobinson)! - The printed install step says that pnpm installs a version only once it is a day old, names the
  error a fresh project meets on release day, and says how to exempt those exact versions. Generated
  projects keep the wait for `@littleorgans/*`.

- [#123](https://github.com/littleorgans/lilo-moon-template/pull/123) [`1573e1d`](https://github.com/littleorgans/lilo-moon-template/commit/1573e1d6b0b14fc8fa0162e097992ba2279a4faa) Thanks [@srobinson](https://github.com/srobinson)! - Harden generated projects: leave the cookie secret empty, quote target paths in printed shell
  commands and SQL role identifiers, refuse invalid terminal answers, refuse names whose login roles
  Postgres would truncate or reserve (`pg_`), and preflight bundle paths. Fail generation for deleted
  rewrite targets, ambiguous environment paragraphs, symlinks, binary data and tracked environment
  values instead of silently shipping unsafe or incomplete output.
