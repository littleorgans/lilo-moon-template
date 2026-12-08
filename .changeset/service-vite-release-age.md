---
"@littleorgans/create-app": patch
---

A project generated with `--service` and no web app installs again. Vitest 5 and
`@littleorgans/vite-config` take Vite as a peer, and only the web app brought one, so `pnpm install`
stopped with `ERR_PNPM_PEER_DEP_ISSUES`. The generated root now installs `vite` itself.

The 24 hour release-age rule is removed. Generated projects set `minimumReleaseAge: 0` in
`pnpm-workspace.yaml`, since pnpm 11 otherwise waits a day by default, and the printed steps no
longer mention `ERR_PNPM_NO_MATURE_MATCHING_VERSION` or `minimumReleaseAgeExclude`. The rest of the
supply-chain policy is unchanged.
