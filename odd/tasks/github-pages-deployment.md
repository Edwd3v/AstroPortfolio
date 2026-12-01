Objective: Deploy `main` of `Edwd3v/AstroPortfolio` to GitHub Pages; branch: `feat/github-pages-deployment`, based on `main` at `7ebed7f`.
Delivery strategy: `ask-on-risk` (forecast ~180 authored lines); test runner: `npm run typecheck`, `npm run build`, `npm run test:ci`, generated-site path smoke test, and the GitHub Actions deployment run.

## Specs
1. S1 — User request (verbatim): “Publiquemos main en github pages”
2. S2 — Repository and session authorization (verbatim): “Si, usa la sesion y es la rama main de este portafolio: https://github.com/Edwd3v/AstroPortfolio”
3. S3 — Current-main confirmation (verbatim): “Ya quedo totalmente actualizado main, despliega.”

Assumption A1: Use the standard project Pages URL `https://edwd3v.github.io/AstroPortfolio/` and base path `/AstroPortfolio`; keep `siteConfig.siteUrl` empty unless the provisioned public URL is verified.

## Tasks
- T1 — S1-S3 — direct inline — done — configure base-aware links/assets, Pages workflow, and regression coverage — commit: `2f09f85`.
- T2 — S1-S3 — direct inline — done — enable Pages for workflow deployment, publish current `main`, and verify the remote deployment — commit: `620826e`.

## Log
- L1 (2026-12-01): “Publiquemos main en github pages”
- L2 (2026-12-01): “Si, usa la sesion y es la rama main de este portafolio: https://github.com/Edwd3v/AstroPortfolio”
- L3 (2026-12-01): “Ya quedo totalmente actualizado main, despliega.”
- L4 (2026-12-01): Analysis: current `main` and `origin/main` both point to `7ebed7f` with a clean worktree. The GitHub Pages API previously returned 404, and no `.github/workflows` files exist. Astro uses root-relative routes, so a project Pages deployment needs `/AstroPortfolio` base-aware route and favicon handling plus a GitHub Actions deployment workflow. GitHub CLI API access has admin/push permission; use the explicitly authorized HTTPS GitHub CLI credential helper because SSH authentication is unavailable.
- L5 (2026-12-01): RED observed: `npm run build && node tests/home-content.test.mjs` built successfully and failed only the new GitHub Pages path test at the expected root redirect assertion (`/AstroPortfolio/es/` missing; emitted `/es/`). The six pre-existing home-content tests passed. Next: implement base-aware routes/assets and add the Pages workflow.
- L6 (2026-12-01): GREEN observed: `npm run typecheck` passed with 0 errors, warnings, or hints; `npm run build && node tests/home-content.test.mjs` passed all 7 tests; `npm run test:ci` passed after updating existing project-catalog assertions to resolve emitted assets and routes under `/AstroPortfolio/`. `git diff --check` passed. Independent high-risk verification and publication remain pending.
- L7 (2026-12-01): Independent verifier ran scratch baseline and candidate probes: baseline `npm run test:ci` passed 53 tests; candidate typecheck passed with 0 diagnostics and `npm run test:ci` passed 54 tests. It found the manual `workflow_dispatch` could deploy a non-main ref and that Pages/OIDC write permissions reached the build job. Added a deploy-job `main` guard, scoped Pages/OIDC write permissions to deploy, and added a regression assertion. Recheck: `node tests/home-content.test.mjs` passed 8/8 and `git diff --check` passed. Official Astro deployment docs list the selected action major versions. Publication remains pending.
- L8 (2026-12-01): The four-lens native review completed and its exact acknowledgement burned the review authority for commit `2f09f85`. No blocking findings remained; two reliability warnings were explicitly informational: add direct locale-redirect behavior coverage and consider making typecheck/tests deployment gates. These are separate follow-up items and do not block this deployment.
- L9 (2026-12-01): Updated GitHub Pages configuration to `build_type: workflow`; the API returned `https://edw3v.github.io/AstroPortfolio/`. `npm run typecheck`, `npm run build`, and `npm run test:ci` passed on local `main`. Published `main` at `620826e` after the user authorized adding the missing `workflow` OAuth scope to the existing GitHub CLI session. Actions run `46596289244` completed successfully and the Pages deployment API reports `succeed`; immediate public GET checks returned 404 for `/`, `/es/`, and `/en/`, so live-site verification remains open.
- L10 (2026-12-01): Corrected the live-site check: L9's 404s came from querying `edw3v.github.io` (missing `d`), not the API-provided hostname. GET checks against `https://edwd3v.github.io/AstroPortfolio/` and `/es/`, `/en/`, `/es/proyectos/`, `/en/projects/` returned the deployed site content. Deployment and public-route verification are complete.
