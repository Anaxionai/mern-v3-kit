# The web part of the P11 add-on

One file: `tests/e2e/analytics.spec.ts`, the outline of the Playwright test that task 9's `e2e`
job runs (step 7). It uses only the UI contract's labels (`Top links`, `Short code`,
`Show clicks`, a caption starting `Clicks per day`), with `getByRole`, `getByLabel` and
`getByText`.

Copy it only if your `shortly/web/tests/e2e/` has no test yet (`cp -n` never replaces a file):
```bash
mkdir -p shortly/web/tests/e2e
cp -n ~/mern-v3-kit/starters/p11-shortly-pipeline/web/tests/e2e/analytics.spec.ts shortly/web/tests/e2e/
```
The test is skipped (`test.skip`) until you write it: remove `.skip` when it is done.
Run it in `shortly/web/` with the stack up: `npm run e2e`.

No Playwright in your `web/` yet (P7 task 25 adds only the `e2e` script)? Add it as in P4:
`npm init playwright@latest` in `web/` (TypeScript, tests in `tests/e2e`), then in
`playwright.config.ts` a `baseURL` from `WEB_URL` (default `http://localhost:5173`) and a
`webServer` that runs `npm run dev`, with `reuseExistingServer: true`. The P7 starter's
`playwright.config.ts` is one you can copy.

`npm test` in `web/` must run `vitest run src`, not plain `vitest run`: otherwise Vitest also
picks up this `.spec.ts` file and fails with "Playwright Test did not expect test() to be
called here". The P7 starter's `package.json` already does this.
