# Project Catalog Transition (Closed)

**Status:** Closed by owner decision on 2026-11-30. Browser-only checks were waived and not performed; their visual and interactive outcomes remain unverified.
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
- Change only the `#main` transition to Astro's built-in `slide`, using the selected duration of 280 ms.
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

- **Browser-only checks waived by the owner on 2026-11-30; not performed because browser tooling is unavailable and will not be installed:** verify both locales and direct loads of `/es/proyectos/` and `/en/projects/`; navigation, browser history, page title, and language switch; desktop/mobile layout and watermark overlap; brand stability across locale changes; keyboard focus; and reduced-motion behavior.
- Run `npm run build`, `node --test tests/project-cards.test.mjs`, `npm run test:ci`, `npm run typecheck`, and `git diff --check`. (`npm run test:ci` includes a build.)

**Acceptance:** Automated checks passed. Browser-only checks were waived by the owner; those visual and interactive outcomes remain unverified and are accepted as residual risk for closing this plan.

## Known validation notes

- On 2026-11-30, the site owner confirmed that the existing SISBÉN and WhatsApp operational descriptions may remain public as written and provided the LinkedIn profile URL `https://www.linkedin.com/in/edwd3v/`.
- A prior desktop measurement found horizontal overflow from the decorative `.brand-watermark` images. Phase 6 now covers vertical watermark overlap; horizontal overflow remains separate unless the same minimal correction must address it or it is separately authorized.
- On 2026-11-30, the owner selected 280 ms for the catalog slide, matching the implementation and focused test.
- A prior native RDD assessment was blocked because the installed CLI did not expose the intended-untracked selection schema. That result is not a pass; any later candidate must follow its own native assessment status.
