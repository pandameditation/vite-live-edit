# Security Notes

## Vulnerability Status

`npm audit` reports **0 vulnerabilities** (verified 2026-06-17).

## How the esbuild advisory was resolved

The advisory [GHSA-gv7w-rqvm-qjhr](https://github.com/advisories/GHSA-gv7w-rqvm-qjhr)
covered `esbuild` versions `0.17.0 - 0.28.0`. The fix is `esbuild@0.28.1`.

Two dependencies pulled in vulnerable esbuild:

| Package | esbuild constraint | Issue |
|---------|-------------------|-------|
| `vite`  | `^0.27.0 \|\| ^0.28.0` (optional peer) | satisfied by 0.28.1 once vite upgraded to 8.x |
| `tsup`  | `^0.27.0` (= 0.27.x only) | could not reach 0.28.1 on its own |

### Resolution

1. Upgraded `vite` to `^8.0.16` (latest) — its peer range accepts the patched esbuild.
2. Added an npm `overrides` block forcing `esbuild` to `^0.28.1` across the whole
   dependency tree, including inside `tsup` which had pinned `^0.27.0`:

```json
"overrides": {
  "esbuild": "^0.28.1"
}
```

After this, `npm ls esbuild --all` shows every instance resolved to `0.28.1`
(the `tsup` copy is marked `overridden`), and `npm audit` is clean.

### Note on the Vite 8 upgrade

Vite 8 is a major version bump. This plugin uses only stable plugin-API hooks
(`configResolved`, `configureServer`, `transformIndexHtml`, `transform`) that are
unchanged across Vite 6/7/8, so the upgrade is transparent. The `peerDependencies`
range still allows consuming projects on Vite 6, 7, or 8.
