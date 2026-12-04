# AstroPortfolio v1 implementation

Objective: Track the approved AstroPortfolio implementation plan and verified status under `odd/tasks/`, including each phase the user explicitly authorizes for implementation.
Branch: `feat/seo-foundation` (from `main`; Phase 1 implementation committed as `647f043`); T4 worktree: `feat/seo-social-indexing` (from `18633e2`) | Delivery strategy: `ask-on-risk` (forecast ~975 authored lines); chain strategy: `stacked-to-main` (selected for the simpler independent-slice path; no PR creation authorized).
Test runner: `npm run test:ci`; `npm run typecheck`.

## Specs

### S1. Project-plan organization request

> Nececito que todo lo dejemos en odd/task y entendamos el estado real del proyecto ¿Puedes hacerlo? No nececito .md regados. Dejemolos en donde deben ir para saber estado del proyecto.

### S2. User-provided implementation plan (verbatim)

The following plan is the authorized future implementation scope. Its phases remain tracked as pending or partial below; adding the plan to this task does not itself authorize implementing those source changes.

````markdown
# Plan de implementación — AstroPortfolio

## 1. Objetivo general

Mejorar la coherencia profesional, optimización SEO y catálogo de proyectos de AstroPortfolio, preservando su identidad visual, arquitectura y comportamiento actual.

## 2. Restricciones generales

- No modificar la identidad visual.
- Conservar la paleta de colores actual.
- Conservar las tipografías Oxanium e Inter.
- Mantener la identidad personal y marca Edwd3v.
- No modificar el logotipo.
- No modificar las animaciones existentes.
- Conservar las transiciones de 280 ms.
- No incorporar nuevas secciones en la página principal.
- No modificar innecesariamente componentes existentes.
- Mantener exactamente tres proyectos destacados en el inicio.
- Mantener la compatibilidad con GitHub Pages.
- Mantener la internacionalización ES/EN.
- Evitar dependencias innecesarias.
- No introducir información profesional que no pueda demostrarse.

---

# FASE 1 — Coherencia de identidad profesional

**Prioridad:** Alta
**Riesgo:** Bajo
**Impacto visual:** Mínimo
**Estado:** Pendiente

## Objetivo

Unificar la denominación académica del portafolio con LinkedIn, la hoja de vida y el programa oficial de la Universidad EAN.

## Tarea 1.1 — Corregir denominación académica

Actualizar las referencias incorrectas a Ingeniería de Software cuando se utilicen para identificar la carrera universitaria.

### Español

Antes:

    ESTUDIANTE DE INGENIERÍA DE SOFTWARE

Después:

    ESTUDIANTE DE INGENIERÍA DE SISTEMAS

### Inglés

Antes:

    SOFTWARE ENGINEERING STUDENT

Después:

    SYSTEMS ENGINEERING STUDENT

### Actividades

- [ ] Revisar `src/config/site.ts`.
- [ ] Actualizar `siteConfig.role` en español.
- [ ] Actualizar `siteConfig.role` en inglés.
- [ ] Actualizar `identity.role`.
- [ ] Revisar las descripciones localizadas.
- [ ] Revisar el contenido introductorio.
- [ ] Revisar las referencias utilizadas en metadatos.
- [ ] Identificar textos definidos directamente en componentes.
- [ ] Conservar las referencias a Software Engineering cuando describan un área profesional y no la carrera académica.

## Tarea 1.2 — Incorporar palabras clave profesionales

Integrar las siguientes competencias sin agregar elementos visuales:

- Python.
- SQL.
- Data Analysis.
- Workflow Automation.
- Applied AI.
- AI-assisted Development.

### Estrategia

Distribuir las palabras clave de manera natural entre:

- Descripción introductoria existente.
- Metadatos SEO.
- Descripciones de proyectos.
- Datos estructurados.

### Actividades

- [ ] Revisar el contenido actual del Hero.
- [ ] Incorporar SQL cuando resulte pertinente.
- [ ] Incorporar referencias a inteligencia artificial.
- [ ] Mantener una extensión similar a la descripción actual.
- [ ] Evitar repetir innecesariamente palabras clave.
- [ ] No agregar información adicional a la barra lateral.
- [ ] No crear una sección independiente de Skills.
- [ ] Mantener el enfoque principal en Python, datos y automatización.

### Archivos potencialmente afectados

- `src/config/site.ts`
- `tests/home-content.test.mjs`

## Criterios de aceptación

- [ ] La carrera aparece correctamente en español.
- [ ] La carrera aparece correctamente en inglés.
- [ ] No se presenta al estudiante como ingeniero titulado.
- [ ] Se conserva la identidad personal existente.
- [ ] No se agregan bloques visuales.
- [ ] No se modifica la distribución de la página principal.
- [ ] No se producen desbordamientos de texto.
- [ ] Las pruebas existentes continúan funcionando.

---

# FASE 2 — Optimización SEO fundamental

**Prioridad:** Alta
**Riesgo:** Bajo
**Impacto visual:** Ninguno
**Estado:** Pendiente

## Objetivo

Mejorar la capacidad de los buscadores para interpretar, descubrir e indexar las páginas del portafolio.

## Tarea 2.1 — Títulos SEO localizados

Definir títulos específicos por idioma y tipo de página.

### Página principal ES

    Edwd3v | Python, Datos y Desarrollo de Software

### Página principal EN

    Edwd3v | Python, Data & Software Development

### Catálogo ES

    Proyectos de Desarrollo de Software | Edwd3v

### Catálogo EN

    Software Development Projects | Edwd3v

### Actividades

- [ ] Actualizar los títulos en `site.ts`.
- [ ] Definir títulos específicos para el catálogo.
- [ ] Evitar títulos duplicados.
- [ ] Mantener la marca Edwd3v.
- [ ] Comprobar los títulos generados en el HTML.

## Tarea 2.2 — Meta descriptions

Crear descripciones localizadas para cada página.

### Home ES

    Estudiante de Ingeniería de Sistemas enfocado en
    Python, SQL, análisis de datos, automatización e
    IA aplicada. Explora mis proyectos de software.

### Home EN

    Systems Engineering student focused on Python,
    SQL, data analysis, workflow automation, and
    applied AI. Explore my software development projects.

### Actividades

- [ ] Actualizar la descripción principal en español.
- [ ] Actualizar la descripción principal en inglés.
- [ ] Definir descripciones específicas para el catálogo.
- [ ] Evitar descripciones duplicadas.
- [ ] Mantener textos naturales y descriptivos.
- [ ] Evitar keyword stuffing.

## Tarea 2.3 — URL canónicas

Aprovechar la configuración existente de Astro:

    site: "https://edwd3v.github.io"
    base: "/AstroPortfolio"

Utilizar una única fuente de verdad para construir las URL absolutas.

### URL esperadas

- `/AstroPortfolio/es/`
- `/AstroPortfolio/en/`
- `/AstroPortfolio/es/proyectos/`
- `/AstroPortfolio/en/projects/`

### Actividades

- [ ] Revisar la generación actual de URL.
- [ ] Aprovechar `Astro.site` y las utilidades de rutas.
- [ ] Generar URL canónicas absolutas.
- [ ] Evitar duplicar `/AstroPortfolio`.
- [ ] Definir un tratamiento coherente para la ruta raíz.
- [ ] Verificar que cada página tenga una única canonical.
- [ ] Facilitar una futura migración a un dominio propio.

## Tarea 2.4 — SEO multilingüe

Implementar correctamente las referencias entre versiones localizadas.

### Etiquetas requeridas

- `hreflang="es"`
- `hreflang="en"`
- `hreflang="x-default"`

### Actividades

- [ ] Relacionar las páginas principales ES/EN.
- [ ] Relacionar los catálogos ES/EN.
- [ ] Configurar español como idioma predeterminado.
- [ ] Generar referencias recíprocas entre idiomas.
- [ ] Verificar que cada página se referencie a sí misma.
- [ ] Verificar el atributo `lang` del documento.
- [ ] Comprobar que todas las URL referenciadas sean válidas.

### Archivos potencialmente afectados

- `src/config/site.ts`
- `src/config/paths.ts`
- `src/layouts/BaseLayout.astro`
- `src/pages/es/index.astro`
- `src/pages/en/index.astro`
- `src/pages/es/proyectos.astro`
- `src/pages/en/projects.astro`
- `src/pages/index.astro`
- `astro.config.mjs`

## Criterios de aceptación

- [ ] Cada página tiene un título descriptivo.
- [ ] Cada página tiene una meta description adecuada.
- [ ] Cada página indexable tiene una canonical válida.
- [ ] Las referencias hreflang son recíprocas.
- [ ] No existen URL duplicadas o mal formadas.
- [ ] Los cambios no afectan la interfaz.
- [ ] La compilación finaliza correctamente.

---

# FASE 3 — SEO social, indexación y datos estructurados

**Prioridad:** Media-Alta
**Riesgo:** Bajo
**Impacto visual:** Ninguno dentro del sitio
**Estado:** Pendiente

## Objetivo

Mejorar la presentación del portafolio al compartir enlaces y proporcionar información estructurada a los motores de búsqueda.

## Tarea 3.1 — Imagen Open Graph

Crear una imagen independiente para las vistas previas de redes sociales.

### Especificaciones

- Dimensiones: 1200 x 630 px.
- Formato: PNG.
- Fondo: `#333333`.
- Texto: `#CDCCCC`.
- Acento: `#6CC4C7`.
- Tipografías: Oxanium e Inter.
- Marca: Edwd3v.
- Utilizar el logotipo existente.
- Mantener una composición minimalista.

### Texto sugerido

    EDWD3V

    SOFTWARE THAT SIMPLIFIES WORK

    PYTHON · DATA · AUTOMATION

### Actividades

- [ ] Diseñar la imagen utilizando la identidad visual existente.
- [ ] Optimizar su tamaño.
- [ ] Guardarla en `public/og-image.png`.
- [ ] Configurar su URL absoluta.
- [ ] Verificar que sea accesible públicamente.

## Tarea 3.2 — Metadatos sociales

Completar la configuración existente de Open Graph.

### Etiquetas

- `og:type`
- `og:title`
- `og:description`
- `og:url`
- `og:image`
- `og:image:width`
- `og:image:height`
- `og:image:alt`
- `og:locale`
- `og:locale:alternate`
- `og:site_name`
- `twitter:card`
- `twitter:title`
- `twitter:description`
- `twitter:image`
- `twitter:image:alt`

### Actividades

- [ ] Reutilizar los títulos SEO localizados.
- [ ] Reutilizar las descripciones SEO localizadas.
- [ ] Incorporar la imagen Open Graph.
- [ ] Configurar las etiquetas de Twitter Cards.
- [ ] Verificar las URL absolutas.
- [ ] Evitar etiquetas duplicadas.
- [ ] Validar la vista previa de LinkedIn después del despliegue.

## Tarea 3.3 — Sitemap XML

Implementar la integración oficial de sitemap de Astro.

### Actividades

- [ ] Verificar compatibilidad con la versión instalada de Astro.
- [ ] Instalar `@astrojs/sitemap`.
- [ ] Configurar la integración.
- [ ] Configurar la internacionalización cuando corresponda.
- [ ] Excluir rutas de redirección o páginas no indexables.
- [ ] Ejecutar el build.
- [ ] Verificar los archivos XML generados.
- [ ] Confirmar la inclusión de las cuatro páginas principales.
- [ ] Verificar que las URL incluyan la ruta base correcta.

## Tarea 3.4 — Robots.txt

Revisar la estrategia de rastreo del sitio.

### Consideraciones

GitHub Pages publica este proyecto bajo una subruta del dominio.

Un archivo ubicado en:

    /AstroPortfolio/robots.txt

no equivale al robots.txt situado en la raíz del dominio.

### Actividades

- [ ] Revisar el comportamiento de rastreo actual.
- [ ] Verificar que no existan directivas que bloqueen el sitio.
- [ ] No implementar un robots.txt de subruta como si controlara todo el dominio.
- [ ] Documentar esta limitación de GitHub Pages.
- [ ] Preparar un robots.txt adecuado cuando se utilice un dominio propio.

## Tarea 3.5 — Datos estructurados JSON-LD

Implementar datos estructurados mediante Schema.org.

### Tipos propuestos

- `Person`
- `WebSite`

### Información

- Marca profesional.
- URL del portafolio.
- Perfil de GitHub.
- Perfil de LinkedIn.
- Áreas de conocimiento verificables.
- Idiomas del sitio.

### Actividades

- [ ] Definir los datos estructurados.
- [ ] Utilizar identificadores `@id` consistentes.
- [ ] Relacionar GitHub y LinkedIn mediante `sameAs`.
- [ ] Utilizar URL absolutas.
- [ ] Integrar JSON-LD en el layout.
- [ ] Validar la sintaxis.
- [ ] Evitar incorporar datos personales adicionales.
- [ ] Evitar declarar títulos profesionales no obtenidos.

### Archivos potencialmente afectados

- `src/config/site.ts`
- `src/layouts/BaseLayout.astro`
- `astro.config.mjs`
- `package.json`
- `package-lock.json`
- `public/og-image.png`

## Criterios de aceptación

- [ ] La imagen Open Graph es accesible.
- [ ] Las etiquetas sociales son válidas.
- [ ] El sitemap se genera durante el build.
- [ ] El sitemap contiene las páginas indexables.
- [ ] Los datos estructurados son válidos.
- [ ] No se exponen datos personales adicionales.
- [ ] No existen modificaciones visuales dentro del sitio.

---

# FASE 4 — Ampliación del catálogo de proyectos

**Prioridad:** Media-Alta
**Riesgo:** Bajo-Medio
**Impacto visual:** Exclusivamente en el catálogo
**Estado:** Pendiente

## Objetivo

Incorporar AstroPortfolio como proyecto personal sin modificar los proyectos destacados de la página principal.

## Tarea 4.1 — Nueva categoría de proyectos

Crear una categoría adicional:

- ES: Proyectos personales.
- EN: Personal Projects.
- Identificador: `personal-projects`.

### Estructura propuesta

    ProjectCollection
    ├── featured
    ├── inDevelopment
    ├── academic
    └── personal

### Actividades

- [ ] Extender el tipo `ProjectCollection`.
- [ ] Agregar la colección `personal`.
- [ ] Configurar la categoría en español.
- [ ] Configurar la categoría en inglés.
- [ ] Actualizar `projectCatalogSectionIds`.
- [ ] Revisar la exportación consolidada de proyectos.
- [ ] Mantener intacta la colección `featured`.

## Tarea 4.2 — Incorporar AstroPortfolio

### Versión española

**Título**

AstroPortfolio — Portafolio personal

**Estado**

Publicado / En evolución

**Descripción**

Portafolio web bilingüe desarrollado con Astro para
documentar proyectos, presentar soluciones técnicas
y consolidar mi identidad profesional.

**Problema**

Necesitaba un espacio propio para presentar mis
proyectos de desarrollo, explicar los problemas que
resuelven y centralizar mi presencia profesional.

**Solución**

Construí un sitio estático bilingüe con componentes
reutilizables, contenido centralizado, transiciones
de navegación, pruebas automatizadas y despliegue
mediante GitHub Actions.

**Resultado**

Un portafolio publicado en GitHub Pages, con una
estructura modular que facilita incorporar nuevos
proyectos y mantener la coherencia entre idiomas.

### Versión inglesa

**Title**

AstroPortfolio — Personal Developer Portfolio

**Status**

Published / Evolving

**Description**

Bilingual developer portfolio built with Astro to
document projects, showcase technical solutions,
and consolidate my professional identity.

**Problem**

I needed a dedicated platform to showcase my
software projects, explain the problems they solve,
and centralize my professional presence.

**Solution**

I built a bilingual static website with reusable
components, centralized content, navigation
transitions, automated tests, and deployment
through GitHub Actions.

**Result**

A portfolio published on GitHub Pages with a
modular architecture that makes it easier to add
projects and maintain consistency across languages.

### Stack técnico

- Astro
- TypeScript
- JavaScript
- Tailwind CSS
- Node.js
- GitHub Actions
- GitHub Pages
- OpenSpec

### Repositorio

https://github.com/Edwd3v/AstroPortfolio

### Actividades

- [ ] Crear el registro del proyecto en español.
- [ ] Crear el registro del proyecto en inglés.
- [ ] Mantener equivalencia semántica entre idiomas.
- [ ] Incorporar el stack técnico.
- [ ] Configurar el enlace al repositorio.
- [ ] Reutilizar la estructura de proyectos existente.

## Tarea 4.3 — Integración en el catálogo

### Actividades

- [ ] Incorporar la nueva categoría en `ProjectCatalog.astro`.
- [ ] Reutilizar `ProjectCard.astro`.
- [ ] Actualizar la navegación lateral del catálogo.
- [ ] Revisar la navegación móvil.
- [ ] Incorporar la navegación hacia la nueva categoría.
- [ ] Mantener el estilo de las categorías existentes.
- [ ] Verificar la jerarquía de encabezados.
- [ ] Mantener las transiciones actuales.

## Tarea 4.4 — Preservar la página principal

### Actividades

- [ ] Confirmar que `Projects.astro` consume únicamente `featured`.
- [ ] Mantener los tres proyectos destacados actuales.
- [ ] Verificar que AstroPortfolio no aparezca en Home.
- [ ] Evitar modificaciones al componente de proyectos destacados.
- [ ] Evitar modificaciones CSS innecesarias.

### Resultado esperado

    Página principal
    └── Proyectos destacados
        ├── SISBEN Indicators Automation
        ├── WhatsApp Message Automation
        └── Newmann

    Catálogo completo
    ├── Proyectos destacados
    ├── En desarrollo
    ├── Proyectos universitarios
    └── Proyectos personales
        └── AstroPortfolio

### Archivos potencialmente afectados

- `src/data/projects.ts`
- `src/config/site.ts`
- `src/components/sections/ProjectCatalog.astro`
- `src/components/layout/Sidebar.astro`
- `src/components/layout/Header.astro`
- `tests/project-cards.test.mjs`
- `tests/home-content.test.mjs`
- `tests/section-nav.test.mjs`

## Criterios de aceptación

- [ ] AstroPortfolio aparece en el catálogo español.
- [ ] AstroPortfolio aparece en el catálogo inglés.
- [ ] AstroPortfolio no aparece en la página principal.
- [ ] La página principal conserva tres proyectos destacados.
- [ ] El enlace al repositorio es correcto.
- [ ] La navegación hacia la nueva categoría funciona.
- [ ] Se reutilizan los componentes existentes.
- [ ] No se producen regresiones visuales.

---

# FASE 5 — Quality Gate y validación integral

**Prioridad:** Obligatoria
**Riesgo:** Bajo
**Impacto visual:** Ninguno
**Estado:** Pendiente

## Objetivo

Verificar que todas las modificaciones cumplan los requisitos sin introducir regresiones funcionales, visuales o técnicas.

## Tarea 5.1 — Pruebas automatizadas

### Actividades

- [ ] Ejecutar la suite de pruebas existente.
- [ ] Actualizar las pruebas afectadas por cambios de contenido.
- [ ] Añadir pruebas para la nueva categoría.
- [ ] Añadir pruebas de aislamiento de proyectos destacados.
- [ ] Añadir pruebas para títulos SEO.
- [ ] Añadir pruebas para canonical.
- [ ] Añadir pruebas para hreflang.
- [ ] Añadir pruebas para metadatos Open Graph.
- [ ] Validar JSON-LD.
- [ ] Validar sitemap.
- [ ] Ejecutar los scripts de verificación disponibles.

## Tarea 5.2 — Validación del build

### Actividades

- [ ] Revisar los scripts disponibles en `package.json`.
- [ ] Instalar dependencias de forma reproducible.
- [ ] Ejecutar el build de producción.
- [ ] Inspeccionar el contenido de `dist/`.
- [ ] Verificar el HTML generado.
- [ ] Revisar los recursos estáticos.
- [ ] Verificar enlaces internos.
- [ ] Verificar enlaces externos.
- [ ] Detectar rutas incorrectas o duplicadas.
- [ ] Revisar advertencias y errores del build.

## Tarea 5.3 — Validación visual

Realizar esta tarea únicamente en un entorno que disponga
de las herramientas necesarias.

No instalar herramientas adicionales sin autorización.

### Actividades

- [ ] Verificar la página principal en escritorio.
- [ ] Verificar la página principal en móvil.
- [ ] Verificar el catálogo en escritorio.
- [ ] Verificar el catálogo en móvil.
- [ ] Revisar el cambio de idioma.
- [ ] Verificar el comportamiento de la barra lateral.
- [ ] Revisar los saltos de línea de la denominación académica.
- [ ] Verificar las animaciones existentes.
- [ ] Confirmar las transiciones de 280 ms.
- [ ] Comparar visualmente con la versión anterior.

Si no es posible ejecutar pruebas visuales:

- [ ] Documentar la limitación.
- [ ] Realizar las validaciones estáticas disponibles.
- [ ] No afirmar que la validación visual fue completada.

## Tarea 5.4 — Revisión de código

### Actividades

- [ ] Revisar el diff completo.
- [ ] Verificar que el alcance corresponda al plan.
- [ ] Eliminar cambios accidentales.
- [ ] Evitar refactorizaciones no solicitadas.
- [ ] Verificar que no existan credenciales o información sensible.
- [ ] Ejecutar el mecanismo de revisión existente del proyecto.
- [ ] Documentar los resultados.

## Criterios de aceptación

- [ ] Todas las pruebas automatizadas pasan.
- [ ] El build finaliza correctamente.
- [ ] No existen errores nuevos.
- [ ] No existen regresiones funcionales conocidas.
- [ ] La estética original se conserva.
- [ ] Las limitaciones de validación están documentadas.

---

# FASE 6 — Integración, despliegue y verificación SEO

**Prioridad:** Obligatoria
**Riesgo:** Bajo-Medio
**Impacto visual:** Según cambios aprobados
**Estado:** Completada por decisión del usuario; Search Console diferido

## Objetivo

Integrar los cambios en main, publicar la nueva versión
y verificar el funcionamiento del portafolio en producción.

## Tarea 6.1 — Integración

### Actividades

- [x] Verificar el estado de la rama de trabajo.
- [ ] Confirmar que el Quality Gate fue superado.
- [x] Revisar los commits.
- [x] Actualizar la documentación relevante.
- [ ] Crear un Pull Request.
- [ ] Revisar el Pull Request.
- [x] Integrar los cambios en `main` con autorización del propietario; no se creó un Pull Request.

## Tarea 6.2 — Despliegue

### Actividades

- [x] Verificar la ejecución de GitHub Actions.
- [x] Confirmar la compilación exitosa.
- [x] Confirmar el despliegue en GitHub Pages.
- [x] Verificar la disponibilidad de las cuatro páginas.
- [x] Verificar los recursos estáticos.
- [x] Verificar el sitemap publicado.
- [x] Verificar la imagen Open Graph publicada.

## Tarea 6.3 — Google Search Console

### Actividades

- [ ] Registrar una propiedad de prefijo de URL.
- [ ] Utilizar la URL del proyecto:

      https://edwd3v.github.io/AstroPortfolio/

- [ ] Verificar la propiedad mediante un método compatible.
- [ ] Enviar el sitemap publicado.
- [ ] Inspeccionar las URL principales.
- [ ] Solicitar indexación de las páginas relevantes.
- [ ] Revisar posibles errores de cobertura.

La indexación depende de Google y no se garantiza
de manera inmediata.

La verificación de Search Console y la indexación se difieren por decisión del propietario hasta contar con un dominio personalizado. No se afirma que la propiedad esté verificada ni que las páginas estén indexadas.

## Tarea 6.4 — Validación de enlaces sociales

### Actividades

- [x] Validar la vista previa del portafolio en LinkedIn (confirmado por el propietario).
- [x] Utilizar LinkedIn Post Inspector (revisión confirmada en el contexto de T7).
- [x] Verificar título, descripción e imagen; el propietario observó menor resolución aparente en las vistas previas en español.
- [x] Revisar la versión española.
- [x] Revisar la versión inglesa.
- [ ] Actualizar las vistas previas almacenadas cuando corresponda.

## Criterios de aceptación

- [x] Los cambios están integrados en main.
- [x] GitHub Actions finaliza correctamente.
- [x] El sitio está disponible en producción.
- [ ] AstroPortfolio aparece exclusivamente en el catálogo.
- [x] El sitemap es accesible.
- [x] Los metadatos SEO están presentes en producción.
- [x] La imagen Open Graph está disponible.
- [ ] No se identifican regresiones funcionales.

---

# FASE 7 — Imágenes para los proyectos

**Prioridad:** Media
**Riesgo:** Bajo con ilustraciones sintéticas; alto si se publican capturas con datos de terceros.
**Impacto visual:** Medio
**Estado:** Implementado localmente para los siete proyectos; capturas SISBÉN incluidas por solicitud del propietario y revisión visual completa pendiente.

## Objetivo

Unificar las tarjetas del catálogo con una imagen a la derecha y un acceso visible a una ficha bilingüe por proyecto. Las fichas reúnen galería, explicación del flujo, resultados, tecnologías y enlaces sin duplicar plantillas.

## Reglas comunes

- Aplicar el patrón compartido a los siete proyectos en una sola implementación; no dividir el desarrollo por proyecto.
- Usar ilustraciones conceptuales para proyectos sin capturas reales revisadas; nunca presentarlas como capturas del producto ni inventar métricas.
- No publicar datos personales, números de teléfono, conversaciones, saldos, identificadores, credenciales ni endpoints privados.
- Mantener contenido y textos alternativos localizados en español e inglés.
- Usar un repositorio de proyecto solo cuando exista una URL confirmada; no inferir ni inventar rutas.
- No agregar dependencias ni JavaScript de cliente para mostrar imágenes.
- Los assets conceptuales quedan locales hasta la revisión visual del propietario; publicar capturas reales solo después de su revisión explícita.
- Mantener locales los originales SISBÉN con rutas privadas o identificadores de caché; publicar y versionar únicamente las copias sanitizadas.

## Tarea 7.1 — Tarjetas y fichas bilingües compartidas

**Estado:** Implementado localmente; las capturas SISBÉN suministradas se incorporaron a ES/EN y la revisión visual completa sigue pendiente.

- [x] Confirmar los siete proyectos del catálogo y que no hay imágenes específicas por proyecto.
- [x] Añadir slugs localizados y visual conceptual con texto alternativo y pie de foto para los siete proyectos.
- [x] Mostrar la imagen a la derecha en desktop; atenuarla y revelar “Ver proyecto” / “View project” al hover o foco. Mantener el acceso visible en móvil y respetar `prefers-reduced-motion`.
- [x] Generar fichas estáticas ES/EN desde una plantilla dinámica compartida.
- [x] Incluir galería visual, flujo de funcionamiento, problema, resultado, stack y enlaces.
- [x] Sustituir el visual conceptual de SISBÉN por la miniatura seleccionada y seis capturas revisadas; retirar rutas locales e identificadores de caché de las copias publicadas.
- [x] Reutilizar en catálogo y fichas el botón cuadrado de retorno con flecha.
- [x] Mantener canonical, `hreflang`, selector de idioma y rutas con la base `/AstroPortfolio/`.
- [x] Usar el repositorio específico de AstroPortfolio; para los otros proyectos, enlazar al perfil público existente de GitHub sin inventar repositorios.
- [ ] Revisar manualmente la composición, el recorte y la interacción en desktop y móvil.
- [ ] Evaluar la sustitución de los visuales conceptuales restantes por capturas reales revisadas por el propietario.

## Criterios de aceptación de la fase

- Las siete cards enlazan a sus fichas localizadas y muestran una imagen coherente, conceptual o una captura revisada.
- Las ilustraciones conceptuales se identifican como tales y las capturas aprobadas tienen descripciones fieles, sin datos privados.
- Los repositorios enlazados son reales y aprobados; no se infieren URL por nombre de proyecto.
- La interacción es accesible por teclado, usable en móvil y compatible con movimiento reducido.
- Canonical, `hreflang`, sitemap y rutas respetan la base `/AstroPortfolio/`.
- Build, typecheck y pruebas automatizadas pasan; la revisión visual manual continúa pendiente.

---

# Estrategia de versionamiento

## Ramas sugeridas

| Fase | Rama |
|------|------|
| Fase 1 | fix/professional-identity |
| Fase 2 | feat/seo-foundation |
| Fase 3 | feat/seo-social-indexing |
| Fase 4 | feat/portfolio-project-catalog |
| Fase 5 | test/portfolio-quality-gate |
| Fase 7 | feat/portfolio-project-images |

## Convenciones de commits

    fix: align academic degree across locales
    feat: add localized SEO metadata
    feat: implement canonical and hreflang URLs
    feat: add Open Graph metadata
    feat: configure sitemap generation
    feat: add structured data
    feat: add personal projects category
    feat: include AstroPortfolio in project catalog
    test: validate SEO and project visibility
    docs: update portfolio implementation notes

Cada fase debe producir cambios pequeños, verificables
y reversibles.

Evitar integrar modificaciones que no correspondan
al alcance aprobado.

---

# Dependencias entre fases

    FASE 1 — Identidad profesional
        |
        v
    FASE 2 — SEO fundamental
        |
        v
    FASE 3 — SEO social e indexación
        |
        v
    FASE 4 — Catálogo de proyectos
        |
        v
    FASE 5 — Quality Gate
        |
        v
    FASE 6 — Integración y despliegue
        |
        v
    FASE 7 — Imágenes de proyectos

---

# Seguimiento general

| Fase | Prioridad | Estado |
|------|-----------|--------|
| Fase 1 — Identidad profesional | Alta | Pendiente |
| Fase 2 — SEO fundamental | Alta | Pendiente |
| Fase 3 — SEO social e indexación | Media-Alta | Pendiente |
| Fase 4 — Catálogo de proyectos | Media-Alta | Pendiente |
| Fase 5 — Quality Gate | Obligatoria | Pendiente |
| Fase 6 — Despliegue | Obligatoria | Completada; Search Console diferido por decisión del usuario |
| Fase 7 — Imágenes de proyectos | Media | Implementación común para siete proyectos; revisión visual pendiente |

---

# Fuera del alcance

- Rediseñar el portafolio.
- Cambiar la identidad personal.
- Cambiar el logotipo.
- Modificar la paleta de colores.
- Incorporar una sección de habilidades.
- Incorporar experiencia laboral.
- Modificar los tres proyectos destacados.
- Implementar un backend.
- Implementar servicios de autenticación.
- Adquirir o configurar un dominio personalizado.
- Incorporar herramientas de seguimiento de usuarios.
- Publicar la hoja de vida como archivo descargable.
- Refactorizar componentes sin una necesidad demostrable.
- Modificar las animaciones existentes.

---

# Definition of Done

La implementación se considera completada cuando:

- [x] La denominación académica es correcta en ambos idiomas.
- [x] El portafolio mantiene su identidad visual.
- [x] Las palabras clave profesionales están integradas naturalmente.
- [x] El SEO fundamental está implementado.
- [x] Los metadatos sociales están configurados en el build local.
- [x] El sitemap está publicado.
- [x] Los datos estructurados están implementados.
- [ ] AstroPortfolio aparece únicamente en el catálogo.
- [ ] Los tres proyectos destacados originales se conservan.
- [x] Las pruebas automatizadas pasan.
- [x] El build de producción es exitoso.
- [x] Los cambios están integrados en main.
- [x] El despliegue en GitHub Pages es exitoso.
- [x] Las limitaciones y decisiones técnicas están documentadas.
````

### Validación de producción de T7 (2026-12-02)

La evidencia directa confirma:

1. El workflow de GitHub Actions `46966175335` y el deployment de GitHub Pages terminaron en `success` para `415a900e80671673d8eb9d017004355722b62710`.
2. La raíz publicada `https://edwd3v.github.io/AstroPortfolio/` responde HTTP 200 y redirige al fallback `/AstroPortfolio/es/`. La raíz del host `https://edwd3v.github.io/` devuelve 404; el sitio está configurado bajo `/AstroPortfolio/`.
3. `/es/`, `/en/`, `/es/proyectos/` y `/en/projects/` responden HTTP 200.
4. `og-image.png` responde HTTP 200 como PNG de 1200 × 630.
5. El HTML de las cuatro páginas contiene canonical, `hreflang`, Open Graph, Twitter Cards y JSON-LD `Person`/`WebSite`.
6. `sitemap-index.xml` contiene exactamente las cuatro páginas localizadas y excluye la redirección raíz.
7. El propietario comprobó la vista previa de LinkedIn y la consideró correcta en general; observó menor resolución aparente en las páginas en español. Todas las páginas usan la misma imagen fuente de 1200 × 630; no se modificó el asset.

Search Console se difiere hasta que el propietario tenga un dominio personalizado; no se afirma ningún estado de indexación.

## Tasks

- T1 — S1 — inline — done — Consolidate operational plan documents in `odd/tasks/`, refresh the current project status, update README and path references, and preserve OpenSpec archives — commit: `a99c56a`.
- T2 — S2 — inline when implementation is authorized — done — Fase 1: bilingual academic role, profile copy, and keyword emphasis implemented; automated checks pass and the user confirmed the visual result — commit: `647f043`.
- T3 — S2 — inline — done (closed at the user's direction; native review unacknowledged) — Fase 2 implementation and checks pass; strict GGA context expansion was independently verified, live GGA passed, and the user-created commit is `4374a4c`; no native review approval is claimed — commit: `4374a4c` — Risk: item 2 (expands staged source coverage in the pre-commit guard).
- T4 — S2 — inline — partial — Fase 3 implementation is committed as `8e16735`, integrated into `main` and pushed in merge commit `c432315`. Generated OG PNG and localized social metadata, sitemap, JSON-LD, and the GitHub Pages robots.txt limitation are implemented/documented. Merged-tree build, typecheck, `test:ci` (86 tests), and independent metadata/sitemap checks passed. Production deployment, route metadata, image, and sitemap were verified during T7. The owner checked LinkedIn previews and noted lower apparent image resolution on Spanish pages; exact font provenance remains unverified. The native high-risk review was abandoned by explicit user disposition after repeated OpenCode relay failures (`provider_failed`) and is not approved — commits: `8e16735`, merge `c432315` — Risk: item 5 (adds an Astro sitemap dependency and build integration).
- T5 — S2 — inline when implementation is authorized — partial — Phase 4 implemented in worktree `worktrees/portfolio-project-catalog`: added the localized personal-project collection and AstroPortfolio card, extended desktop/mobile catalog navigation, and preserved the three featured Home projects. Build, typecheck, and automated tests pass; browser visual review remains pending because Chromium could not start in this environment — commit: `b73a5ab`.
- T6 — S2 — inline when implementation is authorized — partial — Phase 5 Quality Gate run on the T5 candidate: `npm run test:ci` passed (69 tests and the five-route build), `npm run typecheck` passed (36 files, zero diagnostics), generated-output/catalog/SEO assertions passed, and a manual GGA 2.10.1 run returned `STATUS: PASSED`. The approved repository URL resolves publicly. Browser visual verification remains pending because Chromium Snap could not start; no native RDD review/approval or deployment was performed — commit: `b73a5ab`.
- T7 — S2 — inline when implementation is authorized — done (Search Console deferred by owner) — Fase 6: GitHub Pages deployment at `415a900` succeeded; the four localized routes, production SEO metadata, OG image, and sitemap were verified. The owner checked LinkedIn previews, with Spanish previews appearing lower-resolution despite using the same 1200 × 630 source image. Search Console is deferred until a custom domain is available; no indexing status is claimed — target commit: `415a900`.
- T8 — S1-S2 — inline — done — Record deployment, metadata, catalog, GGA, and visual-validation state from local source, task logs, and current checks without remote access or source changes — commit: `c432315`.
- T9 — S2 — inline — in progress — Fase 7 applies one shared card/detail-page pattern to all seven projects in `feat/portfolio-project-images`: localized static routes, right-side conceptual visuals, hover/focus CTA, shared back-arrow link, gallery/workflow/stack sections, and approved GitHub destinations only. Follow-up `119f0de` stacks each narrative in one column and adds a two-slide native scroll-snap gallery with one supplemental provisional SVG per project and no client-side JavaScript. `npm run test:ci` passes (73 tests; 19-page build), `npm run typecheck` passes (40 files; zero diagnostics), and SVG XML/diff checks pass. Owner visual review remains pending; publication and real approved screenshots remain pending review — implementation commits: `c4e2df2`, `119f0de`; runtime browser harness: N/A (static pages; owner visual validation pending); rollback boundary: revert `119f0de` to restore the prior detail-page layout and gallery.

## Log

L1. User request (verbatim): "Nececito que todo lo dejemos en odd/task y entendamos el estado real del proyecto ¿Puedes hacerlo? No nececito .md regados. Dejemolos en donde deben ir para saber estado del proyecto."

L2. User approved the proposed scope (verbatim): "Si, me parece. Hazlo." The approved boundary is to consolidate operational root plans under `odd/tasks/`, update README to distinguish the completed GitHub Pages deployment from unfinished SEO metadata, and leave `openspec/changes/archive/` intact as historical records.

L3. User requested adding the following plan to the task (verbatim lead-in): "Una vez lo hagas integra esto en task:"

L4. Baseline evidence from 2026-12-01: the checkout was clean on `main` at `faf8037 docs(content): publish approved project copy updates`. `npm run test:ci` passed, including the GitHub Pages tests (9/9) and GGA tests (2/2); `npm run typecheck` passed with 0 errors, warnings, or hints. The source still has empty `siteUrl` and `ogImage` values in both locales (`src/config/site.ts:53,69,163,179`), and `BaseLayout.astro` gates absolute metadata on those values (`src/layouts/BaseLayout.astro:25-34,72-76`).

L5. Pre-Phase-1 local plan/source reconciliation: the academic role said Software Engineering student (`src/config/site.ts:45-65,155-175`); the project model has `featured`, `inDevelopment`, and `academic` collections, with three featured projects per locale and no `personal` collection (`src/data/projects.ts:19-27,67-68`). `astro.config.mjs` and `src/config/paths.ts` already carry the GitHub Pages site/base configuration. Social metadata has an existing base, but the OG image is empty; sitemap, robots.txt, and JSON-LD were not found in the inspected source.

L6. Deployment evidence is documentary, not freshly remote-verified: `odd/tasks/github-pages-deployment.md:24-25` records a successful workflow and public-route checks on 2026-12-01. `README.md:24,100-108` and the former root plan still describe deployment as pending, while SEO metadata, social previews, Google Search Console, and public project-link decisions remain open.

L7. The existing catalog transition plan is owner-closed but explicitly waives browser-only checks (`odd/tasks/project-catalog-transition.md:3,68-75`); the existing GGA task remains partial/blocked/pending (`odd/tasks/gga-review-integration.md:14-16,27-28`). The current automated GGA tests pass but do not prove the prior live hook review succeeded. The old spotlight visual checks also remain unverified.

L8. This task tracks the six user-provided phases only; no source-code phase, remote deployment check, Search Console operation, LinkedIn inspection, or publication is authorized by the plan-integration request.

L9. On 2026-12-01, the operational root plans were moved under `odd/tasks/`; the old implementation checklist is explicitly historical, the catalog plan remains marked closed, README and repository references point to the current ODD task, and OpenSpec archives remain unchanged. No source code was modified.

L10. User asked (verbatim): "Elije la mas adecuada, simple y rapida." Selected `stacked-to-main` as the simpler route when slices can land independently. The user authorized commit and push to `origin` using GitHub CLI authentication, but did not request PR creation.

L11. Commit `a99c56a docs: consolidate AstroPortfolio project plans` contains the consolidation and six-phase tracking plan. The commit-time GGA hook found no matching staged source files; the prior `npm run test:ci` and `npm run typecheck` results remain the applicable automated checks, and `git diff --check` passed for this documentation diff.

L12. On 2026-12-01, the consolidation branch was fast-forwarded into local `main`. A fresh GitHub CLI-authenticated fetch showed `origin/main` at `faf8037`, so only `a99c56a` and `ed4093b` needed publishing. `git push origin main` succeeded; a post-push fetch confirmed local `main` and `origin/main` both at `ed4093b` (0 ahead/behind), with a clean worktree.

L13. User request (verbatim): "Empecemos con la Fase 1". This authorizes implementation of Phase 1 only; later phases remain unstarted.

L14. Phase 1 copy was updated on 2026-12-01 in `src/config/site.ts` for both locales, and `tests/home-content.test.mjs` now checks the academic degree, metadata description, keywords, and sidebar line breaks. The focused test first failed against the old copy, then passed after the update. `npm run test:ci`, `npm run typecheck` (0 errors, warnings, or hints), and `git diff --check` passed. No project-specific SQL/AI claims were added because the existing project descriptions do not support them; JSON-LD remains part of Phase 3. Visual overflow validation is still pending under T6, so T2 remains partial. The RDD assessment was medium with `review_due: false` (`under_budget`); no review lifecycle was started.

L15. Phase 1 implementation was committed locally as `647f043` (`fix: align academic identity across locales`) after the user requested a commit and push; visual overflow validation remains pending.

L16. On 2026-12-02, the user confirmed the Phase 1 visual result (verbatim): "Perfecto, se ve bien podemos darla por cerrada." T2 is complete; broader Phase 5 visual and SEO quality checks remain pending.

L17. User request (verbatim): "Listo, entonces continuemos desde aqui con T3 de la Fase 2". T3 is authorized for implementation on `feat/seo-foundation`; the existing noindex browser-language redirect at the root remains outside canonical/hreflang indexing.

L18. T3 is implemented in `src/config/site.ts`, `src/layouts/BaseLayout.astro`, and both localized catalog pages, with generated-HTML coverage in `tests/home-content.test.mjs`. The layout uses Astro's configured `site` with the base-aware `sitePath`; all four localized pages emit one matching absolute canonical, reciprocal `es`/`en`/`x-default` links, localized titles/descriptions, and a matching `og:url`. The root remains a noindex language redirect. The new SEO tests failed against the baseline, then passed; `npm run test:ci` passed, `npm run typecheck` reported 0 errors/warnings/hints, and `git diff --check` passed. Risk: none.

L19. The work-unit commit was attempted, but the pre-commit Gentleman Guardian Angel review returned `STATUS: FAILED` for `src/config/site.ts`: it could not verify that the GitHub URL was unchanged from the committed baseline and could not inspect whether empty Open Graph image configuration is omitted downstream. Parent verification confirmed the URL is identical in `HEAD` and the worktree and that all four built localized pages omit both `og:image` and `twitter:image`. The hook still did not accept this evidence; no commit was created and the gate was not bypassed. Native assessment was `medium`, with `review_due: false` (`under_budget`). T3 remains blocked pending an approved way to supply this evidence to the hook.

L20. To address the GGA context gap without weakening the gate, `.gga` now includes `*.astro` and `*.mjs` in `FILE_PATTERNS`; `STRICT_MODE`, exclusions, and the tool-free reviewer permissions are unchanged. `tests/gga-review.test.mjs` asserts those patterns, and `tests/home-content.test.mjs` asserts that all four localized pages omit `og:image` and `twitter:image` when no image is configured. The new pattern assertion failed against isolated baseline `18633e2` and passed in the candidate. Independent scratch verification passed `npm run build` (five pages), `npm run typecheck` (37 files, zero errors/warnings/hints), and `npm run test:ci` (64 tests); the parent also reran `node --test tests/gga-review.test.mjs` successfully. `git diff --check` passed. The verifier did not run live GGA. The parent then ran GGA 2.10.1 against the staged candidate: all six relevant files were selected and it returned `STATUS: PASSED`, confirming the approved links and conditional social-image omission. Native review remains pending, so no commit was created. Risk: item 2 (expands staged source coverage in the pre-commit guard).

L21. On 2026-12-02, the user requested (verbatim): "Empecemos con la implementacion de la T4". The user then asked (verbatim): "Crea un Worktree, las validaciones que estoy haciendo con T3 es por una restriccion a la hora de hcer el commit" and authorized the public unauthenticated HTTPS downloads (verbatim): "Si, autorizo." Created `worktrees/seo-social-indexing` on `feat/seo-social-indexing` from `18633e2`; copied the staged T3 snapshot into this worktree without changing the original checkout. Added the approved `@astrojs/sitemap` dependency and downloaded Oxanium/Inter font files only to render `public/og-image.png`. New SEO tests first failed because the image, JSON-LD, and sitemap were absent. After implementation, `git diff --check` and `git diff --cached --check` passed, `npm run typecheck` reported 0 errors/warnings/hints, `npm run test:ci` passed, and the five-route differential against the staged T3 baseline passed after removing the requested metadata and normalizing generated Astro transition IDs. The sitemap contains the four localized indexable pages and excludes the root redirect. T4 remains partial because the live social-preview check requires deployment; no commit or deployment was performed.

L22. The independent verifier completed read-only in an isolated scratch copy: candidate `npm run typecheck` passed with 0 errors/warnings/hints, `npm run test:ci` passed (86 tests), the sitemap parsed and contained exactly the four localized indexable URLs with the GitHub Pages base and no root redirect, and five generated routes matched the T3 comparison snapshots after transition-ID normalization. Independent PNG decoding confirmed 1200×630 RGB8, 20,853 bytes, and the specified palette; the published build image matched the source byte-for-byte. No T4 blocker was reproduced and no repository files were changed by the verifier. Native review remained outstanding at this point in the log. Exact Oxanium/Inter font provenance is not independently provable from the raster PNG. Public social-preview validation remains deployment-dependent, and no commit or deployment had yet occurred. Verifier scratch and temporary font assets were removed.

L23. The Engram task mirror readback contains conflicting T3 state and duplicated log content compared with this T4 worktree copy. Preserved both versions rather than overwriting branch-specific history; the local task file remains the current T4 source of truth, and mirror resynchronization is pending reconciliation.

L24. On 2026-12-02, the user requested (verbatim): "Listo, has el commit, el push de la rama, despues el merge con main y finalmente el push de main". Created T4 work-unit commit `8e16735` (`feat(seo): add sitemap and social metadata`) and tracking commit `df57102` (`docs(odd): record T4 commit and review disposition`); the pre-commit GGA hook passed for `src/config/site.ts`. The committed-only native assessment, escalated for Risk item 5, is high risk with `review_due: true`; the user had explicitly directed not to start another review after the prior lineage was abandoned, so no new review was started. The feature branch push succeeded. T4 remains unapproved and public OG/LinkedIn preview validation remains pending; merge and main push are pending.

L25. After the feature-branch push, the T4 branch was merged into local `main` in the separate `seo-main-fast-forward` worktree, preserving the original T3 checkout. Merge conflicts were resolved by retaining the pushed T4 implementations and main's `.gga`/`tests/gga-review.test.mjs` changes; the T4 source and tests match the pushed branch. Parent `npm run build` (five routes, sitemap emitted), `npm run typecheck` (36 files, zero diagnostics), and `npm run test:ci` passed. The independent verifier reproduced all three passes in a fresh scratch copy (86 tests passed), confirmed canonical/hreflang, OG/Twitter metadata, JSON-LD, sitemap scope, image bytes, and preserved GGA files; no technical blocker was found. A parent typecheck spot-check passed. The native review remains abandoned and unapproved; deployed OG/LinkedIn previews and font provenance remain unverified. The merge commit and main push are pending.

L26. On 2026-12-02, the user reported (verbatim): "Lo hice manual: `git commit -m \"feat(seo): add localized metadata and canonical URLs\"`" and requested "ya podemos cerrar la t3". The user-provided commit output identifies `4374a4c` and reports that all six relevant files passed from cache and GGA returned `CODE REVIEW PASSED (cached)`. T3 is closed at the user's direction; this does not claim native RDD approval because the exact-lineage review had no admitted captures or acknowledgement after both capture attempts returned `provider_failed`.

L27. The merge and push described in L25 completed: `c432315` (`merge(seo): integrate T4 sitemap and social metadata`) is both local `main` and `origin/main`; the original T3 checkout remains untouched. On 2026-12-02, the user requested (verbatim): "Actualiza astroportfolio-v1.md y que se adecue a lo que ya realizamos." Updated task statuses and acceptance checks to reflect T3/T4 delivery, documented the post-deployment validation locations and expected results, and kept deployment/public-preview checks pending because they were not checked live. No claim of native review approval or public preview validation is made.

L28. On 2026-12-02, the user chose to implement T5 before T6 and explicitly approved publishing `https://github.com/Edwd3v/AstroPortfolio` on the project card. Created branch `feat/portfolio-project-catalog` from main at `c432315` in `worktrees/portfolio-project-catalog`. Added the required bilingual `personal` collection and catalog section/navigation, localized the repository link label, and added assertions for both localized cards, navigation, repository URL, and Home isolation. `npm ci --offline` used the existing lockfile without dependency changes; `npm run test:ci` passed (69 tests, including the five-route build), `npm run typecheck` passed (36 files, zero diagnostics), and `git diff --check` passed. The available Chromium Snap failed to start because its sandbox denied the home-directory mount; browser visual validation was not completed. Commit `b73a5ab` was created and pushed to `origin/feat/portfolio-project-catalog`; main integration was pending when recorded.

L29. The T6 Quality Gate was run against the T5 candidate. `npm run test:ci` passed all 69 tests and built five routes; `npm run typecheck` passed for 36 files with zero diagnostics. Existing generated-output assertions verified localized routes, SEO metadata, sitemap, catalog links, and Home's three-project isolation. A read-only fetch confirmed the approved GitHub repository is public. A manual GGA 2.10.1 run returned `STATUS: PASSED`; this is not native RDD review or approval. Chromium Snap could not start due to its home-directory sandbox permission error, so visual review remains unverified and T6 stays partial.

L30. On 2026-12-02, T7 production verification confirmed GitHub Pages deployment success for `415a900e80671673d8eb9d017004355722b62710` (Actions run `46966175335`), HTTP 200 for the four localized routes and OG image, 1200 × 630 PNG dimensions, canonical/hreflang/Open Graph/Twitter/JSON-LD output, and a sitemap containing exactly the four localized pages. The owner checked LinkedIn previews and accepted T7 while deferring Search Console until a custom domain is available; Spanish previews appeared lower-resolution, while all pages reference the same source image. No code or deployment changes were made during verification.

L31. On 2026-12-04, the owner requested project-image tasks by catalog section and asked to begin with the first project. Added Phase 7 to this tracker with a shared implementation task and one privacy-aware task for each of the seven catalog projects. Work began on SISBÉN with a conceptual synthetic illustration; the asset remains a draft pending owner review. No project image is approved for publication by this task entry alone.

L32. Implemented the shared optional image field and base-aware rendering in the existing project card, preserving its provisional visual when no image is set. Added a conceptual SISBÉN SVG with no labels, numerical values, or real records, plus localized alt text and coverage for Home/catalog in both locales. `npm run build`, `npm run typecheck`, `npm run test:ci` (70 tests), and `git diff --check` pass. A new image URL initially triggered a false positive in the AstroPortfolio catalog-only test because `/AstroPortfolio/` is also the GitHub Pages base path; narrowed the assertion to the actual project heading. Desktop/mobile visual review and owner approval remain pending.

L33. On 2026-12-04, the owner changed the Phase 7 direction (verbatim): "Implementa esto a todas las cards manipulemos todo para no segmentar el desarrollo." Replaced the per-project sequence with a single shared implementation for all seven catalog projects. Each card now has a project-specific conceptual SVG on the right and a localized hover/focus CTA; seven static ES/EN detail routes share one template and include a conceptual gallery, workflow explanation, problem/result, stack, and GitHub destination. The catalog and details reuse the same square back-arrow component. Only the already-approved AstroPortfolio repository URL is used as a project repository; other details link to the existing public GitHub profile, without fabricated repository URLs. Real screenshots remain pending owner review. Build, typecheck, `test:ci`, and manual desktop/mobile visual review are tracked separately; publication is pending review.

L34. On 2026-12-04, the owner requested a single-column narrative and a carousel-like image gallery on every project detail page, using provisional SVGs. Commit `119f0de` stacks Problem, How it works, and Outcome, and adds two-slide galleries to all seven projects in both locales using native scroll snap and anchor controls, with no client-side JavaScript. Seven supplemental SVGs are explicitly identified as conceptual/provisional; no real screenshots or project data were invented. `npm run test:ci` passed (73 tests; 19-page build), `npm run typecheck` passed (40 files, zero diagnostics), SVG XML parsing and `git diff --check` passed. Runtime browser harness: N/A for these static pages; owner visual review is the next step. Rollback boundary: revert `119f0de` to restore the prior detail layout and gallery and remove its seven supplemental SVGs and assertions. No push or publication was requested.

L35. On 2026-12-04, the owner requested that the supplied SISBÉN images be integrated into the bilingual gallery, selected `pdf_01` as the thumbnail, and later requested a left-aligned crop for image 07. Commit `1ed9bd6` replaces the SISBÉN conceptual visuals with the selected report image and six terminal/report slides, keeps image 07 aligned left, hides the horizontal scrollbar, and makes arrow navigation scroll only the gallery. The original review images remain local and untracked by explicit owner instruction because two terminal sources expose local paths and a cache identifier; only sanitized copies are versioned. `npm run typecheck` (42 files, zero diagnostics), `npm run test:ci` (including the 19-page build), `git diff --check`, and ES/EN preview requests (HTTP 200) passed. Complete desktop/mobile visual review remains pending. Runtime harness: GET `/AstroPortfolio/es/proyectos/indicadores-sisben/` and `/AstroPortfolio/en/projects/sisben-indicators/` on `127.0.0.1:4321` returned HTTP 200. Rollback boundary: revert `1ed9bd6` to restore the SISBÉN conceptual SVG assets, previous gallery behavior, and corresponding tests. Local `main` was fast-forwarded from `aaf54d6` to `3d16855` after validation; no push was performed.
