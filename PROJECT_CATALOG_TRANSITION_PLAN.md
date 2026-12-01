# Project Catalog Transition Plan

**Status:** Planning only. No implementation is authorized by this document.
**Goal:** Align the catalog header, remove its duplicate divider, and make navigation feel continuous without replacing Astro `ClientRouter`.

## Constraints

- Keep Astro `ClientRouter` for URL changes, history, and route rendering.
- Keep the header, navigation, and language switch updated for the current page and locale.
- Persist only stable brand content; do not persist the entire sidebar.
- Keep the catalog-specific alignment change out of the global layout spacing.
- Respect `prefers-reduced-motion`; do not add a custom router.

## Phases

### 1. Confirm the visual reference and baseline

**Files to inspect:** `src/components/sections/ProjectCatalog.astro`, `src/layouts/BaseLayout.astro`, `src/components/layout/Sidebar.astro`

- Use the home hero and sidebar brand block as the desktop alignment reference.
- Record the current catalog and home appearance in Spanish and English.
- Keep mobile header spacing independent from the desktop sidebar alignment.

**Acceptance:** The intended desktop alignment reference is clear, with no global layout shift proposed.

### 2. Align the catalog back link and heading

**File:** `src/components/sections/ProjectCatalog.astro`

- Adjust only the catalog header's vertical placement so “Back to home” aligns with the brand block's visual start.
- Keep the page title close to the back link and preserve the existing content order.
- Verify that the adjustment does not add excessive top whitespace on mobile.

**Acceptance:** The catalog header follows the same vertical rhythm as the home page at desktop widths and remains compact on mobile.

### 3. Keep one divider before Featured projects

**File:** `src/components/sections/ProjectCatalog.astro`

- Keep one separator between the page header and “Featured projects”.
- Remove the duplicate border from either the header or the first group, not both.
- Preserve separators between subsequent project groups.

**Acceptance:** One visible divider separates “All projects” from “Featured projects”; later groups remain clearly separated.

### 4. Replace the main-panel fade with a directional slide

**File:** `src/layouts/BaseLayout.astro`

- Keep `ClientRouter` and the root-level setting that prevents a full-page shell transition.
- Change only the `#main` transition to Astro's built-in `slide`, starting at the current short duration (180 ms).
- Let Astro reverse the slide automatically for browser back navigation.
- Do not persist or animate the route-aware header and navigation as if they were static.

**Acceptance:** Opening the catalog slides its panel in from the right; returning to the home page reverses direction; URL, history, title, and locale remain correct.

### 5. Preserve the stable brand block across navigation

**Files:** `src/components/layout/Sidebar.astro`, `src/layouts/BaseLayout.astro`, `src/scripts/logo-decode.js`

- Apply Astro persistence only to the stable logo, name, and role block.
- Leave sidebar links and the language switch replaceable so their page- and locale-specific values update.
- Update page-effect initialization so a persisted brand block is not hidden or decoded again on every `astro:page-load`.
- Continue initializing effects for newly rendered, route-specific elements and clean them up safely.

**Acceptance:** The brand block remains visually continuous through catalog/home navigation, while navigation labels and links update for the destination.

### 6. Verify behavior and accessibility

**Files:** `src/layouts/BaseLayout.astro`, `src/components/layout/Sidebar.astro`, `src/styles/global.css`, `tests/project-cards.test.mjs`, and any focused tests needed for the transition lifecycle

- Verify both locales and direct loads of `/es/proyectos/` and `/en/projects/`.
- Verify the CTA, back link, browser back/forward, page title, header/sidebar links, and language switch after navigation.
- Check desktop and mobile layouts, including the catalog header alignment and single divider.
- After the initial brand animation settles, switch repeatedly between `/en/` and `/es/`; confirm the sidebar logo and name do not visibly shrink, grow, or shift, and the persisted logo decoder does not restart.
- At catalog widths where the decorative watermarks are visible (48rem and wider), confirm the right-side vertical marks do not overlap. If they do, make only the smallest watermark-specific correction; do not change global layout spacing.
- Tab through the page and confirm visible focus on both navigation links.
- Emulate `prefers-reduced-motion: reduce` and confirm the transition is suppressed.
- Run `npm run build`, `node --test tests/project-cards.test.mjs`, `npm run test:ci`, `npm run typecheck`, and `git diff --check`. (`npm run test:ci` includes a build.)

**Acceptance:** All automated checks pass, and browser checks confirm the listed route, stable brand sizing across locale changes, non-overlapping watermarks, visual, history, focus, and reduced-motion behavior.

## Known validation notes

- On 2026-11-30, the site owner confirmed that the existing SISBÉN and WhatsApp operational descriptions may remain public as written and provided the LinkedIn profile URL `https://www.linkedin.com/in/edwd3v/`.
- A prior desktop measurement found horizontal overflow from the decorative `.brand-watermark` images. Phase 6 now covers vertical watermark overlap; horizontal overflow remains separate unless the same minimal correction must address it or it is separately authorized.
- The current native RDD assessment is blocked on an intended-untracked selection schema not exposed by the installed CLI. Do not treat that review as passed or bypass it when implementation is later authorized.
