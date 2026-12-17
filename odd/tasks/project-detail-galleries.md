# Project detail gallery expansion

Objective: Add project-specific visual evidence to the Smart Parking Simulator and personal portfolio detail pages without repeating the live portfolio experience.
Branch: `feat/project-detail-galleries` from `main` at `bb7bd16` | Delivery strategy: `ask-on-risk` | Forecast: approximately 100 authored lines, excluding image assets.
Test runner: `npm run test:ci`; `npm run typecheck`; `npm run build`.

## Specs

### S1. Add gallery images to the two projects

> "Bueno, algunas modificaciones que vamos a hacer. La primera. Bueno, no hemos, los únicos proyectos que no cuentan como con galería de imágenes es Smart Parking Simulator y el portafolio. Es decir, el personal portfolio. Así que tocaría incluirlas. Ambas ya conservan la imagen de portada respectiva, solamente habría que agregar las imágenes de galería."

For Smart Parking Simulator, include the five supplied screenshots in numeric order: `smart-parking-01.png` first through `smart-parking-05.png` last. Preserve the existing catalog cover. Set every slide background to the simulator's dark navy application background (`#0f172a`) so the contain-fit screenshots have matching top and bottom letterboxing.

### S2. Choose a non-redundant portfolio showcase

> "No sé en el personal portfolio si agregar galería porque finalmente el personal portfolio es en donde están los proyectos. Así que la persona que vea el portafolio, pues ya está viendo el personal portfolio. Así que no sé, me gustaría que me plantearas tal vez una idea de qué utilizar para reemplazar la galería en este proyecto."

The replacement idea is not approved yet; keep it as a proposal until the owner selects it.

### S3. Screenshot intake

> "necesito que me indiques en qué ruta guardo los screenshots para que tú tomes esos pantallazos y los agregues a una galería en cada uno."

### S4. Work-session boundary

> "Vamos a hacerla en diferentes sesiones, pero vamos a trabajar primero esta modificación:"

### S5. Review the carousel before committing

> "Una vez implementes el carrusel lanza el servidro para ver el cambio y dependiendo de su resultado hacemos el commit"

Do not create the Smart Parking work-unit commit until the owner has reviewed the running preview and decided based on its result.

### S6. Expand an image when it is clicked

> "En la rama actual vamos a corregir esto: 2. Algo que no me está terminando de encajar en las galerías es que al momento de yo hacer clic sobre una imagen, no se expande. ¿Sí? Tengo que ir necesariamente al botón de la parte inferior derecha que es como el que agranda la imagen a tamaño completo. Entonces creo que tenemos que modificar esto de que al momento de yo dar clic, ya sea en ese botón de la parte inferior derecha o sobre la imagen, se amplíe. ¿Sí? Entonces en cualquiera de los dos secciones al yo espichar o dar clic, la imagen se tiene que ampliar."

Clicking any gallery image must open that exact image in the existing full-size dialog; keep the bottom-right expand button working. Use a keyboard-operable native control for the image action and apply the behavior to every localized project detail gallery.

### S7. Reorder project catalog sections

> "Ahora has esta reorganizacion en projets: 3. Dejaría los proyectos en desarrollo en la parte final, ¿sí? Entonces el orden sería Future Projects, University Projects y Personal Projects. Y en Development al final, al final de la página."

In the project catalog, keep the existing localized titles and show exactly three groups in this order: Featured projects, University projects, and In development. Include Personal Portfolio in Featured projects and do not render a separate Personal Projects group. Keep the homepage's existing featured-project list unchanged.

## Tasks

- T1 — S1, S3-S6 — direct inline — owner-approved and committed — commits: a97fee3 (S1, S3-S5); 342e8a7 (S6).
- T2 — S2 — direct inline — pending owner approval of a static architecture-flow diagram instead of a screenshot carousel — commit: pending.
- T3 — S7 — direct inline — complete — commit: feat(projects): reorder catalog groups.

## Log

L1. User request (verbatim): "Creemosuna nueva rama. Vamos a trabajar lo siguiente. Esta es la primera modificación. Vamos a hacerla en diferentes sesiones, pero vamos a trabajar primero esta modificación: 1. Bueno, algunas modificaciones que vamos a hacer. La primera. Bueno, no hemos, los únicos proyectos que no cuentan como con galería de imágenes es Smart Parking Simulator y el portafolio. Es decir, el personal portfolio. Así que tocaría incluirlas. Ambas ya conservan la imagen de portada respectiva, solamente habría que agregar las imágenes de galería. Eso como primer paso. Así que deberías, necesito que me indiques en qué ruta guardo los screenshots para que tú tomes esos pantallazos y los agregues a una galería en cada uno. No sé en el personal portfolio si agregar galería porque finalmente el personal portfolio es en donde están los proyectos. Así que la persona que vea el portafolio, pues ya está viendo el personal portfolio. Así que no sé, me gustaría que me plantearas tal vez una idea de qué utilizar para reemplazar la galería en este proyecto. Eso como primero. Segundo"

L2. Baseline: `main` was clean at `bb7bd16`; created `feat/project-detail-galleries` from that commit. `ProjectDetail.astro` filters SVGs out of the image carousel. Smart Parking Simulator's primary visual, catalog cover, and supplemental diagram are all SVG, so its gallery is omitted entirely. AstroPortfolio's PNG catalog cover remains as its only current image slide; its supplemental visual is SVG and is filtered out. No source files have been changed for this task.

L3. The project-detail image assets are served from `public/projects/`. Only screenshots intended for public display should be placed there; inspect and sanitize them before adding gallery references. The portfolio replacement is awaiting owner approval; a static architecture-flow diagram is the current proposal, not an accepted requirement.

L4. The user's message ends with "Segundo" but provides no second modification. Track only the first modification until additional scope is supplied.

L5. On 2026-12-16, the user confirmed the five Smart Parking screenshots are stored under `public/projects/` and must appear in numeric order (verbatim): "Listo, ya guarde las de smartparking. Guarde cinco numeradas, deben seguir ese orden la 01 es la primera la 05 es la ultima imagen del carrucel". The supplied files are `smart-parking-01.png` through `smart-parking-05.png`. Screenshots 02, 04, and 05 display plausible vehicle-plate identifiers in the simulated UI/log; public use is blocked pending confirmation that they are synthetic/approved or a request to redact them.

L6. The user confirmed the vehicle plates are simulated and authorized publishing the screenshots unchanged (verbatim): "Son placas simuladas, no importa publicar las imagenes tal cual estan." T1 is unblocked; no redaction is requested.

L7. The user requested a running preview before deciding whether to commit (verbatim): "Una vez implementes el carrusel lanza el servidro para ver el cambio y dependiendo de su resultado hacemos el commit". No commit is authorized until the owner reviews the preview and decides.

L8. The supplied screenshots are approximately 1.93:1 while the existing carousel is 16:9. Use the existing `ProjectImage.fit: "contain"` option so the complete simulator interface remains visible without changing shared gallery styling.

L9. Test-first evidence: the updated localized detail-page assertion failed before the data change with zero Smart Parking slides instead of five. After adding the five ordered screenshots to both locales and asserting `object-contain`, the focused `node --test tests/project-cards.test.mjs` passed all 15 tests. The matcher was adjusted to capture each complete `<img>` tag so it could verify the class after the `alt` attribute.

L10. Verification: `npm run build` passed (19 routes); `npm run typecheck` passed (42 files, zero diagnostics); `npm run test:ci` passed (83 tests); `git diff --check` passed. The dev server is running at `http://127.0.0.1:4321/AstroPortfolio`; both the Spanish and English Smart Parking detail routes returned HTTP 200. Per S5, the work-unit commit is deferred until the owner reviews the carousel.

L11. On 2026-12-16, the user requested a visual-only correction to fill the Smart Parking carousel's top and bottom contain-fit letterboxing with the simulator's characteristic dark-blue background (verbatim): "Una ligera corrección y es que no me gustan esos, o sea, sé que la resolución de la imagen a veces no da para llenar toda la card. En este caso para el carrusel de Smart Parking Simulator, me gustaría que rellenaras estos bordes. Noto el borde transparente o translúcido en el borde superior e inferior. Entonces sería llenarlo del color del fondo de la aplicación, de ese azul oscuro característico para que la imagen llene toda la card, así no sea la resolución de la imagen. Así que este cambio te compete exclusivamente a ti. Es únicamente un tema visual. Lo hemos aplicado en los otros carruseles. Entonces este no es la excepción". The application's canvas color sampled from the supplied screenshot is `#0f172a`; apply it only to Smart Parking slides.

L12. Test-first evidence for the correction: a new localized assertion failed against the previous build because Smart Parking slides lacked the navy background class. The regression now checks every slide, the compiled `#0f172a` color, the existing active/inactive image treatment, and reduced-motion behavior. The CSS minifier reorders declarations and combines matching selectors, so compiled CSS assertions check properties independently of declaration order and allow grouped selectors.

L13. Verification after the correction: `npm run build` passed (19 pages); focused `node --test tests/project-cards.test.mjs` passed (15 tests); `npm run typecheck` passed (42 files, zero diagnostics); `npm run test:ci` passed (83 tests); `git diff --check` passed. The live preview serves five navy-backed slides in both Spanish and English (HTTP 200). The commit remains deferred until owner review.

L14. On 2026-12-16, the user approved the latest visual change and explicitly authorized committing the work (verbatim): "Perfecto, hagamos commit".

L15. On 2026-12-16, the user requested that clicking a gallery image open it full-size, while preserving the existing expand button (verbatim): "En la rama actual vamos a corregir esto: 2. Algo que no me está terminando de encajar en las galerías es que al momento de yo hacer clic sobre una imagen, no se expande. ¿Sí? Tengo que ir necesariamente al botón de la parte inferior derecha que es como el que agranda la imagen a tamaño completo. Entonces creo que tenemos que modificar esto de que al momento de yo dar clic, ya sea en ese botón de la parte inferior derecha o sobre la imagen, se amplíe. ¿Sí? Entonces en cualquiera de los dos secciones al yo espichar o dar clic, la imagen se tiene que ampliar."

L16. Test-first evidence for S6: the new gallery-image click and native-button assertions failed before implementation (the clicked image did not open and the slide had no keyboard-operable button); after adding an indexed button to each slide and routing its click through the existing dialog, `node --test tests/project-gallery.test.mjs` passed all 9 tests. Verification: `npm run test:ci` passed (84 tests and its build); `npm run typecheck` passed (42 files, zero diagnostics); `npm run build` passed (19 pages); `git diff --check` passed. The existing preview server at `http://127.0.0.1:4321/AstroPortfolio` serves both Smart Parking detail routes (HTTP 200), with all five image triggers in each locale. RDD assessment: medium, `under_budget`, no review due. The new behavior awaits owner visual review before commit.

L17. On 2026-12-16, the user approved the image-click behavior and explicitly requested its commit (verbatim): "Perfecto, esta funcionando muy bien. Has el commit".

L18. Committed S6 as `342e8a7` (`fix(gallery): open images in full-size dialog`). The post-commit assessment against `a97fee3` returned medium risk, `under_budget`, with no review due.

L19. On 2026-12-16, the user requested that the project catalog place University Projects and Personal Projects before Development and referred to the first group as "Future Projects" (verbatim): "Ahora has esta reorganizacion en projets: 3. Dejaría los proyectos en desarrollo en la parte final, ¿sí? Entonces el orden sería Future Projects, University Projects y Personal Projects. Y en Development al final, al final de la página."

L20. On 2026-12-16, the user clarified the catalog order and specified that Personal Portfolio should be in Featured projects (verbatim): "SOLO CAMBIEMOS EL ORDES: 1. "Featured projects", 2. "University projects", 3. "In development" Y "Personal Portfolio" LO DEJAREMOS EN EL GRUPO DE "Featured projects""

L21. Completed S7 on 2026-12-16. The catalog now renders Featured projects (including Personal Portfolio), University projects, then In development; the separate Personal Projects group is removed from the catalog, and its mobile/desktop section navigation follows the same order. The homepage featured list and all project data remain unchanged. Test-first evidence: the focused catalog tests initially failed against the previous rendering; after updating the catalog and its order/group assertions, `node --test tests/project-cards.test.mjs` passed 15/15. `npm run build` passed (19 pages), `npm run typecheck` passed (42 files, zero errors/warnings/hints), `npm run test:ci` passed (84 tests), and `git diff --check` passed. No commit was requested.

L22. On 2026-12-16, the user authorized committing the catalog reorder (verbatim): "Listo, has el commit de lo modificado."
