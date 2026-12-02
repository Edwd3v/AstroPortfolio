# Technological Trappist

Portafolio personal de Edwd3v construido con Astro, Tailwind CSS y TypeScript.

El proyecto funciona como una base estática, bilingüe y mantenible para presentar perfil técnico, proyectos y contacto. La prioridad actual es conservar una arquitectura simple, buen rendimiento, accesibilidad razonable y contenido fácil de actualizar.

## Estado actual

- Portafolio consolidado para trabajo local.
- Versiones por idioma:
  - `/es/`: español
  - `/en/`: inglés
  - `/`: redirección por idioma del navegador con fallback a `/es/`
- Home compuesta por:
  - `Hero`
  - `Projects`
  - `About`
  - `Contact`
- Identidad y copy principal alineados con el perfil de Edwd3v.
- Contenido centralizado por idioma en `src/config/site.ts`.
- Proyectos reales cargados en `src/data/projects.ts` con contenido localizado.
- Layout base con títulos y descripciones localizados, canonical y hreflang absolutos, metadatos Open Graph/Twitter y datos estructurados `Person`/`WebSite`.
- Sitemap localizado para las cuatro páginas indexables; excluye la redirección de idioma en la raíz.
- Selector ES/EN implementado sin JavaScript de cliente.
- GitHub Pages está configurado y la tarea ODD registra el despliegue y la verificación de rutas públicas.
- La imagen social está en `public/og-image.png`; la vista previa publicada aún debe validarse después del despliegue.

## Stack

- Astro 5
- Tailwind CSS 4
- TypeScript

## Estructura del proyecto

```text
/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── config/
│   ├── data/
│   ├── layouts/
│   ├── pages/
│   │   ├── en/
│   │   ├── es/
│   │   └── index.astro
│   └── styles/
├── AGENTS.md
├── odd/
│   └── tasks/
│       ├── astroportfolio-v1.md
│       ├── github-pages-deployment.md
│       ├── gga-review-integration.md
│       ├── portfolio-v1-history.md
│       └── project-catalog-transition.md
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

## Archivos clave

- `src/pages/index.astro`: redirección por idioma.
- `src/pages/es/index.astro`: versión en español.
- `src/pages/en/index.astro`: versión en inglés.
- `src/layouts/BaseLayout.astro`: estructura HTML global, metadatos y marco general.
- `src/config/site.ts`: navegación, SEO local, copy por idioma, contacto y enlaces sociales.
- `src/data/projects.ts`: datos estructurados de proyectos por idioma.
- `src/components/sections/*`: secciones principales de la home.
- `src/components/ui/LanguageSwitch.astro`: selector ES/EN.
- `src/components/ui/ProjectCard.astro`: presentación reutilizable de proyectos.
- `src/styles/global.css`: estilos globales mínimos.
- `odd/tasks/astroportfolio-v1.md`: plan vigente y estado verificado de la v1.
- `odd/tasks/`: registro ODD de tareas vigentes, completadas, bloqueadas e históricas.
- `AGENTS.md`: reglas de trabajo y límites de cambio para Codex.

## Comandos

Todos los comandos se ejecutan desde la raíz del proyecto.

```sh
npm install
npm run dev
npm run build
npm run typecheck
npm run preview
```

## Flujo local

Iniciar servidor de desarrollo:

```sh
npm run dev
```

Rutas principales:

```text
http://localhost:4321/
http://localhost:4321/es/
http://localhost:4321/en/
```

## Pendientes de SEO y publicación

- El despliegue de GitHub Pages ya no está pendiente como plataforma; su tarea registra la publicación y verificación de rutas.
- Revisar la vista previa social después del despliegue de los metadatos.
- Decidir qué demos, repositorios o enlaces externos de proyectos se harán públicos.
- Verificar que no se expongan datos sensibles en proyectos, enlaces o assets.
- Consultar `odd/tasks/astroportfolio-v1.md` para el estado detallado y los criterios pendientes.

### robots.txt en GitHub Pages

Este sitio se publica bajo `/AstroPortfolio/`. Un `robots.txt` dentro de esa subruta no controla el rastreo del dominio raíz `https://edwd3v.github.io/robots.txt`; por eso el proyecto no publica un `public/robots.txt` que sugiera tener ese alcance. Revisar esta decisión si el sitio pasa a publicarse en un dominio propio.

## Criterios del proyecto

- Mantener arquitectura simple.
- Evitar JavaScript de cliente innecesario.
- Preservar performance y accesibilidad.
- Favorecer cambios incrementales.
- Mantener una estética sobria, técnica y minimalista.
- No introducir dependencias sin una justificación clara.

## Validación

Antes de cerrar cambios importantes:

```sh
npm run build
npm run typecheck
```

Si en el futuro se agrega `lint`, también debe ejecutarse como parte de la validación.
