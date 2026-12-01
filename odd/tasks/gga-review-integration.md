# GGA review integration
Objective: Keep the pre-commit GGA review active while supplying the owner's approved publication scope and a strict, tool-free OpenCode response.
Branch: feat/portfolio-projects-catalog | Delivery: ask-on-risk | Runner: node --test tests/gga-review.test.mjs; npm run test:ci; npm run typecheck

## Specs

S1. "Listo, has el ajuste y asegurate de que esto no vuelva a pasar." The GGA hook must continue reviewing staged code without disabling strict mode, with a response starting in the supported STATUS format; test its local configuration, agent contract, and actual hook invocation.
S2. "Si, puede permanecer publicos." The existing SISBÉN and WhatsApp descriptions may stay as written. "Este es el enlace de Linkedin: https://www.linkedin.com/in/edwd3v/" remains the confirmed profile URL. Make this approval available to the reviewer without changing the approved content; confirm no newly introduced links or sensitive material are silently approved.
S3. "Reviertelo y has el commit" and "Autorizo a omitir el hook." The back-link style reversal remains in effect, and the requested commit is attempted only through an active, strict hook after checks. The earlier authorization to omit the hook is recorded but not used because delivery policy requires the existing gate.
S4. "En última instancia si no puedes ejecutar el comité Por mí no hay problema Dame los comandos y yo lo hago de manera manual en una terminal porque según realmente me parece totalmente innecesario y nada si no lo logras entrégame los comandos y yo los ejecuto en mi terminal Con permiso sudo en caso de que sea necesario" If the gate remains blocked, give the user accurate manual commands and explain which actions need no sudo, without claiming a completed commit.

## Tasks

- T1 [S1-S2] route: inline (single dependent reviewer-integration change; no parallel writer reason), status: partial (format fixed, semantic review still blocked), commit: pending. Define a project-scoped, tool-free GGA reviewer, thread narrowly scoped owner approval into active rules, and add a regression check.
- T2 [S1-S3] route: inline (verification and requested commit), status: blocked (strict GGA failed after one scoped correction/recheck), commit: pending. Run focused and repository checks, independent verification for risk item 5/3, then one hook-enabled commit and record the result.
- T3 [S4] route: inline (user-owned terminal handoff), status: pending, commit: user-owned. Provide bounded verified commands and state the gate and sudo implications.

## Log

L1. "Listo, has el ajuste y asegurate de que esto no vuelva a pasar."
L2. Prior relevant user decisions (verbatim): "Si, puede permanecer publicos." "Este es el enlace de Linkedin: https://www.linkedin.com/in/edwd3v/" "Reviertelo y has el commit" "Autorizo a omitir el hook."
L3. Baseline: GGA 2.10.1 reads full staged TS/JS files and rules from AGENTS.md; the approved note in `odd/tasks/project-catalog-transition.md` is not included in its prompt. Its OpenCode transport captures tool chatter, and its strict STATUS parser scans only the first 30 lines. Existing AGENTS.md conflict markers are unrelated user state and must remain untouched.
L4. Risk: item 3 (reviewer-consumed project rules) and item 5 (pre-commit integration). Forecast: approximately 100 authored changed lines excluding the already staged catalog candidate. Keep strict mode and the hook unchanged.
L5. `node --test tests/gga-review.test.mjs` observed RED before the reviewer/rules integration and GREEN afterward; `npm run test:ci` and `npm run typecheck` passed (one existing unused-variable hint). Independent verification found S2 met, S1/S3 pending runtime hook proof; the reviewer profile was discoverable as a primary agent with tool denial.
L6. First live `gga run` returned a well-formed `STATUS: FAILED` without tool chatter, eliminating the parser failure but flagging missing baseline context for the unchanged GitHub URL and the user-requested Newmann project. The original user request explicitly listed Newmann, OpenClaw, Termux, Android, and Telegram and authorized implementing the portfolio sections. A scoped provenance rule and focused regression assertions now cover these facts; one live recheck remains.
L7. Other work concurrently changed `ProjectCatalog.astro` and `tests/project-cards.test.mjs` in the unstaged worktree (phase 3 separator). The parent preserved these edits outside the staged candidate; no source bytes or index paths from that work are included in this task's staging.
L8. The one live recheck after the scoped correction returned a clean `STATUS: FAILED` for the same existing WhatsApp wording, now misclassified as newly added. GGA provides full staged files but no baseline/diff, so repeated rule notes cannot prove what changed; the correction budget is exhausted. No hook-disabled commit was created. All integration and catalog changes remain staged; the separate phase-3 edits remain unstaged.
L9. User follow-up (verbatim): "En última instancia si no puedes ejecutar el comité Por mí no hay problema Dame los comandos y yo lo hago de manera manual en una terminal porque según realmente me parece totalmente innecesario y nada si no lo logras entrégame los comandos y yo los ejecuto en mi terminal Con permiso sudo en caso de que sea necesario"

L10. Current local verification on 2026-12-01: `npm run test:ci` and `npm run typecheck` passed; the GGA regression suite passed 2/2. These checks do not replace the previously failed live semantic review or provide the requested runtime hook proof, so T1 remains partial, T2 blocked, and T3 pending.
