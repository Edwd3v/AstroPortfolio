import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

function readHtml(locale, page = "") {
  const route = page
    ? `dist/${locale}/${page}/index.html`
    : `dist/${locale}/index.html`;

  return readFileSync(resolve(root, route), "utf8");
}

function readCssBundle(html) {
  const match = html.match(/<link rel="stylesheet" href="([^"]+\.css)">/);

  assert.ok(match, "Expected built HTML to reference a CSS bundle");

  const assetPath = match[1].replace(/^\/AstroPortfolio\//, "");
  const bundledCss = readFileSync(resolve(root, "dist", assetPath), "utf8");
  const inlineCss = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)]
    .map(([, css]) => css)
    .join("\n");

  return `${inlineCss}\n${bundledCss}`;
}

function getProjectCardBlocks(html) {
  return [...html.matchAll(/<details\b([^>]*)>([\s\S]*?)<\/details>/g)].filter(
    ([, attributes]) => /class="[^"]*\bproject-card\b[^"]*"/.test(attributes),
  );
}

function getProjectCardsBetweenHeadings(html, heading, nextHeading) {
  const headingPattern = new RegExp(`<h[12]\\b[^>]*>\\s*${escapeRegExp(heading)}\\s*</h[12]>`);
  const headingMatch = headingPattern.exec(html);

  assert.ok(headingMatch, `Expected ${heading} section`);

  const sectionStart = headingMatch.index;
  const nextHeadingMatch = nextHeading
    ? new RegExp(`<h[12]\\b[^>]*>\\s*${escapeRegExp(nextHeading)}\\s*</h[12]>`).exec(
        html.slice(sectionStart + headingMatch[0].length),
      )
    : null;
  const sectionEnd = nextHeadingMatch
    ? sectionStart + headingMatch[0].length + nextHeadingMatch.index
    : html.length;

  if (nextHeading) {
    assert.ok(sectionEnd > sectionStart, `Expected ${nextHeading} after ${heading}`);
  }

  return getProjectCardBlocks(html.slice(sectionStart, sectionEnd));
}

function hasBooleanAttribute(attributes, name) {
  const withoutQuotedValues = attributes.replace(/="[^"]*"/g, "");

  return new RegExp(`(?:^|\\s)${name}(?:\\s|=|$)`, "i").test(withoutQuotedValues);
}

function getSummaryHtml(cardHtml) {
  const match = cardHtml.match(/<summary[^>]*>([\s\S]*?)<\/summary>/);

  assert.ok(match, "Expected project card summary markup");

  return match[1];
}

function getReducedMotionCss(css) {
  const match = [...css.matchAll(/@media\(prefers-reduced-motion:reduce\)\{([\s\S]*?)\}\}/g)]
    .find(([, content]) => content.includes(".project-card"));

  assert.ok(match, "Expected reduced-motion CSS block");

  return match[1];
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function assertProjectCards(locale, cueText, labels, expectedCards, page = "") {
  const html = readHtml(locale, page);
  const css = readCssBundle(html);
  const reducedMotionCss = getReducedMotionCss(css);
  const cards = getProjectCardBlocks(html);

  assert.ok(cards.length > 0, `Expected project card <details> blocks in ${locale}`);
  assert.equal(cards.length, expectedCards.length, `Expected ${expectedCards.length} project cards in ${locale}`);

  for (const [index, match] of cards.entries()) {
    const attributes = match[1] ?? "";
    const cardHtml = match[0];
    const summaryHtml = getSummaryHtml(cardHtml);
    const expectedCard = expectedCards[index];

    assert.equal(
      hasBooleanAttribute(attributes, "open"),
      false,
      `Expected closed project card by default in ${locale}`,
    );
    assert.match(
      summaryHtml,
      new RegExp(escapeRegExp(cueText)),
      `Expected localized summary cue in ${locale}`,
    );
    assert.match(
      summaryHtml,
      /<svg\b[\s\S]*?aria-hidden="true"/,
      `Expected visible decorative disclosure icon in ${locale} project card ${expectedCard.title}`,
    );
    assert.doesNotMatch(
      summaryHtml,
      /<(?:div|p|ul|li)\b/i,
      `Expected summary to avoid block/list elements in ${locale} project card ${expectedCard.title}`,
    );

    assert.match(
      summaryHtml,
      new RegExp(`>\\s*${escapeRegExp(expectedCard.status)}\\s*<`),
      `Expected status badge inside summary in ${locale} project card ${expectedCard.title}`,
    );

    for (const tech of expectedCard.stack) {
      assert.doesNotMatch(
        summaryHtml,
        new RegExp(`>\\s*${escapeRegExp(tech)}\\s*<`),
        `Expected collapsed summary to avoid repeated stack item ${tech} in ${locale} project card ${expectedCard.title}`,
      );
    }

      for (const label of labels) {
        assert.match(
          cardHtml,
          new RegExp(`>\\s*${label}\\s*<`),
          `Expected ${label} label in ${locale} project card details`,
        );
      }

    assert.match(
      cardHtml,
      new RegExp(`>\\s*${escapeRegExp(expectedCard.title)}\\s*<`),
      `Expected localized title for ${locale} project card ${index + 1}`,
    );

    for (const snippet of expectedCard.snippets) {
      assert.match(
        cardHtml,
        new RegExp(escapeRegExp(snippet)),
        `Expected localized content snippet in ${locale} project card ${expectedCard.title}`,
      );
    }
  }

  assert.match(
    reducedMotionCss,
    /\.project-card(?:\[[^\]]+\])?,\.project-card__summary(?:\[[^\]]+\])?,\.project-card__reveal(?:\[[^\]]+\])?\{transition:none/,
    `Expected reduced-motion summary transition override in ${locale}`,
  );
  for (const declaration of ["max-height:none", "opacity:1", "transform:none"]) {
    assert.match(
      reducedMotionCss,
      new RegExp(`\\.project-card__reveal(?:\\[[^\\]]+\\])?\\{[\\s\\S]*?${declaration}`),
      `Expected reduced-motion reveal override '${declaration}' in ${locale}`,
    );
  }
}

test("Spanish project cards render closed details with localized summary cues", () => {
  assertProjectCards(
    "es",
    "Ver detalles",
    ["Problema", "Solución", "Resultado"],
    [
      {
        title: "Automatización de indicadores del SISBÉN",
        snippets: [
          "no mostraba los tiempos de respuesta, los pendientes, los rechazos ni la evolución de la gestión",
          "Procesé los datos históricos con scripts en Python",
        ],
        status: "Funcional / En evolución",
        stack: ["Python", "Pandas", "OpenPyXL"],
      },
      {
        title: "Envío de mensajes por WhatsApp",
        snippets: [
          "Había que contactar a cerca de 400 personas para depurar errores del SISBÉN",
          "Construí una automatización para WhatsApp Web",
          "vereda (localidad rural)",
        ],
        status: "Funcional / Mantenimiento",
        stack: ["Python", "Selenium", "PyAutoGUI"],
      },
      {
        title: "Newmann — agente personal de notas",
        snippets: [
          "OpenClaw",
          "Termux",
          "Telegram",
        ],
        status: "Proyecto personal / Android",
        stack: ["OpenClaw", "Termux", "Android"],
      },
    ],
  );
});

test("English project cards render closed details with localized summary cues", () => {
  assertProjectCards(
    "en",
    "View details",
    ["Problem", "Solution", "Result"],
    [
      {
        title: "SISBÉN Indicators Automation",
        snippets: [
          "it did not show response times, pending work, rejections, or process evolution",
          "I processed historical request data with Python scripts",
        ],
        status: "Functional / Evolving",
        stack: ["Python", "Pandas", "OpenPyXL"],
      },
      {
        title: "WhatsApp Message Automation",
        snippets: [
          "I needed to contact around 400 people to clean SISBÉN data errors",
          "I built a WhatsApp Web automation",
        ],
        status: "Functional / Maintenance",
        stack: ["Python", "Selenium", "PyAutoGUI"],
      },
      {
        title: "Newmann — Personal Notes Agent",
        snippets: [
          "OpenClaw",
          "Termux",
          "Telegram",
        ],
        status: "Personal project / Android",
        stack: ["OpenClaw", "Termux", "Android"],
      },
    ],
  );
});

test("Spanish project catalog renders localized groups and contextual navigation", () => {
  const html = readHtml("es", "proyectos");
  const cards = getProjectCardBlocks(html);

  assert.equal(cards.length, 7);
  assert.match(html, />\s*Proyectos destacados\s*</);
  assert.match(html, />\s*En desarrollo\s*</);
  assert.match(html, />\s*Proyectos universitarios\s*</);
  assert.match(html, />\s*Proyectos personales\s*</);
  assert.equal(getProjectCardsBetweenHeadings(html, "Proyectos destacados", "En desarrollo").length, 3);
  assert.equal(getProjectCardsBetweenHeadings(html, "En desarrollo", "Proyectos universitarios").length, 1);
  assert.equal(getProjectCardsBetweenHeadings(html, "Proyectos universitarios", "Proyectos personales").length, 2);
  assert.equal(getProjectCardsBetweenHeadings(html, "Proyectos personales").length, 1);
  for (const title of [
    "Automatización de indicadores del SISBÉN",
    "Envío de mensajes por WhatsApp",
    "Newmann — agente personal de notas",
    "Panel de control del portafolio de inversión",
    "LogiExpress",
    "Simulador de estacionamiento inteligente",
    "AstroPortfolio — Portafolio personal",
  ]) {
    assert.match(html, new RegExp(escapeRegExp(title)));
  }
  assert.ok(/<h1\b[^>]*>\s*Proyectos destacados\s*<\/h1>/.test(html));
  assert.equal(/<h1\b[^>]*>\s*Todos los proyectos\s*<\/h1>/.test(html), false);
  assert.match(html, /id="featured-projects"/);
  assert.match(html, /id="in-development"/);
  assert.match(html, /id="university-projects"/);
  assert.match(html, /id="personal-projects"/);
  for (const href of ["#featured-projects", "#in-development", "#university-projects", "#personal-projects"]) {
    assert.equal([...html.matchAll(new RegExp(`href="${escapeRegExp(href)}"`, "g"))].length, 2);
    assert.match(html, new RegExp(`data-nav-section="${escapeRegExp(href.slice(1))}"`));
  }
  const personalCard = getProjectCardsBetweenHeadings(html, "Proyectos personales")[0][0];
  assert.match(personalCard, /Portafolio web bilingüe desarrollado con Astro/);
  assert.match(personalCard, /href="https:\/\/github\.com\/Edwd3v\/AstroPortfolio"/);
  assert.match(personalCard, />\s*Repositorio\s*</);
  for (const snippet of [
    "Publicado / En evolución",
    "Necesitaba un espacio propio para presentar mis proyectos de desarrollo",
    "Construí un sitio estático bilingüe con componentes reutilizables",
    "Un portafolio publicado en GitHub Pages",
    "OpenSpec",
  ]) {
    assert.match(personalCard, new RegExp(escapeRegExp(snippet)));
  }
  assert.equal([...html.matchAll(/href="\/AstroPortfolio\/es\/#projects"/g)].length, 1);
  assert.match(html, /href="\/AstroPortfolio\/es\/#top"/);
  assert.match(html, /href="\/AstroPortfolio\/en\/projects\/"/);
  assert.doesNotMatch(html, /href="\/es\/#(?:about|contact)"/);
});

test("English project catalog renders seven projects with localized section navigation", () => {
  const html = readHtml("en", "projects");

  assert.equal(getProjectCardBlocks(html).length, 7);
  assert.match(html, />\s*Featured projects\s*</);
  assert.match(html, />\s*In development\s*</);
  assert.match(html, />\s*University projects\s*</);
  assert.match(html, />\s*Personal Projects\s*</);
  assert.equal(getProjectCardsBetweenHeadings(html, "Featured projects", "In development").length, 3);
  assert.equal(getProjectCardsBetweenHeadings(html, "In development", "University projects").length, 1);
  assert.equal(getProjectCardsBetweenHeadings(html, "University projects", "Personal Projects").length, 2);
  assert.equal(getProjectCardsBetweenHeadings(html, "Personal Projects").length, 1);
  assert.match(html, />\s*AstroPortfolio — Personal Developer Portfolio\s*</);
  assert.ok(/<h1\b[^>]*>\s*Featured projects\s*<\/h1>/.test(html));
  assert.equal(/<h1\b[^>]*>\s*All projects\s*<\/h1>/.test(html), false);
  assert.match(html, /id="featured-projects"/);
  assert.match(html, /id="in-development"/);
  assert.match(html, /id="university-projects"/);
  assert.match(html, /id="personal-projects"/);
  for (const href of ["#featured-projects", "#in-development", "#university-projects", "#personal-projects"]) {
    assert.equal([...html.matchAll(new RegExp(`href="${escapeRegExp(href)}"`, "g"))].length, 2);
    assert.match(html, new RegExp(`data-nav-section="${escapeRegExp(href.slice(1))}"`));
  }
  const personalCard = getProjectCardsBetweenHeadings(html, "Personal Projects")[0][0];
  assert.match(personalCard, /Bilingual developer portfolio built with Astro/);
  assert.match(personalCard, /href="https:\/\/github\.com\/Edwd3v\/AstroPortfolio"/);
  assert.match(personalCard, />\s*Repository\s*</);
  for (const snippet of [
    "Published / Evolving",
    "I needed a dedicated platform to showcase my software projects",
    "I built a bilingual static website with reusable components",
    "A portfolio published on GitHub Pages",
    "OpenSpec",
  ]) {
    assert.match(personalCard, new RegExp(escapeRegExp(snippet)));
  }
  assert.equal([...html.matchAll(/href="\/AstroPortfolio\/en\/#projects"/g)].length, 1);
  assert.match(html, /href="\/AstroPortfolio\/en\/#top"/);
  assert.match(html, /href="\/AstroPortfolio\/es\/proyectos\/"/);
  assert.doesNotMatch(html, /href="\/en\/#(?:about|contact)"/);
});

test("AstroPortfolio remains outside the three featured home projects", () => {
  for (const locale of ["es", "en"]) {
    const cards = getProjectCardBlocks(readHtml(locale));

    assert.equal(cards.length, 3, `Expected three featured project cards on ${locale} home`);
    assert.equal(
      cards.some(([markup]) => markup.includes("AstroPortfolio")),
      false,
      `Expected AstroPortfolio to remain catalog-only in ${locale}`,
    );
  }
});

test("home project sections link to their localized project catalogs", () => {
  assert.match(
    readHtml("es"),
    /href="\/AstroPortfolio\/es\/proyectos\/"[^>]*>[\s\S]*?Ver todos los proyectos/,
  );
  assert.match(
    readHtml("en"),
    /href="\/AstroPortfolio\/en\/projects\/"[^>]*>[\s\S]*?View all projects/,
  );
});

test("catalog starts with its featured section instead of a separate page-title block", () => {
  const hero = readFileSync(resolve(root, "src/components/sections/Hero.astro"), "utf8");
  const sidebar = readFileSync(resolve(root, "src/components/layout/Sidebar.astro"), "utf8");
  const layout = readFileSync(resolve(root, "src/layouts/BaseLayout.astro"), "utf8");
  const catalog = readFileSync(resolve(root, "src/components/sections/ProjectCatalog.astro"), "utf8");

  assert.match(hero, /max-w-5xl pt-16 md:pt-24/);
  assert.match(sidebar, /isProjectCatalog \? "pt-16" : "pt-40"/);
  assert.match(layout, /class="px-4 md:px-4 pt-12 md:pt-16"/);
  assert.doesNotMatch(catalog, /<header\b|copy\.pageTitle|copy\.backToHome/);

  for (const [locale, page] of [["es", "proyectos"], ["en", "projects"]]) {
    const html = readHtml(locale, page);
    const homeHtml = readHtml(locale);
    const featuredTitle = locale === "es" ? "Proyectos destacados" : "Featured projects";
    const sidebarClass = html.match(/<aside\b[\s\S]*?<div class="([^"]*h-full[^"]*)"/)?.[1] ?? "";
    const homeSidebarClass =
      homeHtml.match(/<aside\b[\s\S]*?<div class="([^"]*h-full[^"]*)"/)?.[1] ?? "";

    assert.match(
      html,
      new RegExp(`<h1\\b[^>]*>\\s*${escapeRegExp(featuredTitle)}\\s*</h1>`),
      `Expected ${locale} featured projects to be the page heading`,
    );
    assert.match(sidebarClass, /(?:^|\s)pt-16(?:\s|$)/);
    assert.match(homeSidebarClass, /(?:^|\s)pt-40(?:\s|$)/);
  }
});

test("catalog keeps one divider before featured projects and later group separators", () => {
  for (const [locale, page] of [["es", "proyectos"], ["en", "projects"]]) {
    const html = readHtml(locale, page);
    const sectionClasses = [...html.matchAll(/<section\b([^>]*)>/g)].map(
      ([, attributes]) => attributes.match(/\bclass="([^"]*)"/)?.[1] ?? "",
    );

    assert.equal(sectionClasses.length, 4, `Expected four project groups in ${locale}`);

    for (const [index, className] of sectionClasses.entries()) {
      assert.match(
        className,
        /(?:^|\s)border-t(?:\s|$)/,
        `Expected ${locale} project group ${index + 1} to retain its separator`,
      );
      assert.match(
        className,
        /(?:^|\s)scroll-mt-40(?:\s|$)/,
        `Expected ${locale} project group ${index + 1} to clear the mobile sticky header`,
      );
    }
  }
});

function getAnchorByHref(html, href, text) {
  const matches = [
    ...html.matchAll(
      new RegExp(`<a\\b[^>]*href="${escapeRegExp(href)}"[^>]*>[\\s\\S]*?<\\/a>`, "g"),
    ),
  ];
  const match = matches.find(([markup]) => !text || markup.includes(text));

  assert.ok(match, `Expected an anchor for ${href}${text ? ` containing ${text}` : ""}`);

  return match[0];
}

function getClassName(markup) {
  return markup.match(/\bclass="([^"]*)"/)?.[1] ?? "";
}

test("localized project catalog entry links have clear hit areas and no return label", () => {
  for (const [locale, catalogPath, ctaLabel, intro] of [
    [
      "es",
      "/AstroPortfolio/es/proyectos/",
      "Ver todos los proyectos",
      "Proyectos destacados, en desarrollo y universitarios.",
    ],
    [
      "en",
      "/AstroPortfolio/en/projects/",
      "View all projects",
      "Featured, in-development, and university projects.",
    ],
  ]) {
    const homeHtml = readHtml(locale);
    const catalogHtml = readHtml(locale, locale === "es" ? "proyectos" : "projects");
    const ctaClass = getClassName(getAnchorByHref(homeHtml, catalogPath, ctaLabel));

    assert.match(ctaClass, /(?:^|\s)min-h-11(?:\s|$)/);
    assert.match(ctaClass, /(?:^|\s)px-5(?:\s|$)/);
    assert.match(ctaClass, /(?:^|\s)border-accent\/35(?:\s|$)/);
    assert.match(ctaClass, /(?:^|\s)bg-accent\/5(?:\s|$)/);
    assert.equal(/(?:Volver al inicio|Back to home)/.test(catalogHtml), false);
    assert.doesNotMatch(catalogHtml, new RegExp(escapeRegExp(intro)));
    assert.match(homeHtml, new RegExp(escapeRegExp(ctaLabel)));
  }
});

test("catalog returns home through a restrained language-switch-style arrow", () => {
  for (const [locale, page] of [["es", "proyectos"], ["en", "projects"]]) {
    const html = readHtml(locale, page);
    const returnLink = getAnchorByHref(
      html,
      `/AstroPortfolio/${locale}/#projects`,
    );
    const featuredSection = html.match(/<section\b[^>]*id="featured-projects"[^>]*>/)?.[0] ?? "";
    const returnClass = getClassName(returnLink);
    const arrowClass = returnLink.match(/<svg\b[^>]*class="([^"]*)"/)?.[1] ?? "";
    const featuredHeading =
      html.match(/<h1\b[^>]*id="featured-projects-heading"[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? "";

    assert.match(returnLink, /aria-label="[^"]+"/);
    assert.match(returnLink, /<svg\b[^>]*aria-hidden="true"/);
    assert.match(returnLink, /<path\b[^>]*stroke-width="2"/);
    assert.match(returnClass, /(?:^|\s)h-10 w-10(?:\s|$)/);
    assert.match(returnClass, /(?:^|\s)rounded-md(?:\s|$)/);
    assert.doesNotMatch(returnClass, /(?:^|\s)rounded-full(?:\s|$)/);
    assert.match(returnClass, /(?:^|\s)border-text\/15(?:\s|$)/);
    assert.match(returnClass, /(?:^|\s)bg-bg\/40(?:\s|$)/);
    assert.match(returnClass, /(?:^|\s)hover:border-accent\/35(?:\s|$)/);
    assert.match(returnClass, /(?:^|\s)duration-200(?:\s|$)/);
    assert.doesNotMatch(returnClass, /nav-signal|shadow-/);
    assert.ok(arrowClass.includes("transition-transform"));
    assert.ok(arrowClass.includes("group-hover:-translate-x-0.5"));
    assert.ok(arrowClass.includes("group-focus-visible:-translate-x-0.5"));
    assert.doesNotMatch(returnLink, /data-label=/);
    assert.doesNotMatch(returnLink, /data-nav-section=/);
    assert.ok(
      html.indexOf(returnLink) < html.indexOf(featuredSection),
      "The return arrow must appear before the featured section divider",
    );
    assert.ok(
      html.indexOf(featuredSection) < html.indexOf(featuredHeading),
      "The featured heading must appear after its divider",
    );
  }
});

test("Astro ClientRouter slides only the main panel without a delayed entrance", () => {
  const layout = readFileSync(resolve(root, "src/layouts/BaseLayout.astro"), "utf8");

  assert.match(layout, /<ClientRouter\s*\/>/);
  assert.match(layout, /<html\b[^>]*transition:animate="none"/);
  assert.match(layout, /<main\b[^>]*id="main"[^>]*transition:name="main"/);
  assert.match(layout, /import\s*\{[^}]*\bslide\b[^}]*\}\s*from\s*"astro:transitions"/);
  assert.match(layout, /transition:animate=\{slide\(\{ duration: "280ms" \}\)\}/);
  const sidebar = readFileSync(resolve(root, "src/components/layout/Sidebar.astro"), "utf8");
  assert.match(sidebar, /<div\b[^>]*data-persisted-brand[^>]*transition:persist[^>]*>/);
  assert.match(sidebar, /transition:name=\{`sidebar-role-\$\{locale\}`\}\s+transition:persist/);
  assert.equal((sidebar.match(/transition:persist/g) ?? []).length, 2);
  for (const [locale, other] of [["es", "en"], ["en", "es"]]) {
    const home = readHtml(locale);
    const catalog = readHtml(locale, locale === "es" ? "proyectos" : "projects");
    const otherCatalog = readHtml(other, other === "es" ? "proyectos" : "projects");
    const role = `data-astro-transition-persist="sidebar-role-${locale}"`;
    assert.match(home, new RegExp(role));
    assert.match(catalog, new RegExp(role));
    assert.doesNotMatch(otherCatalog, new RegExp(role));
  }
  assert.doesNotMatch(layout, /transition:persist/);
  assert.match(layout, /document\.addEventListener\("astro:after-swap",[\s\S]*?sidebarBrandReady = "true"/);
  assert.doesNotMatch(layout, /function initPageEffects\(\) \{[\s\S]*?sidebarBrandReady = "false"/);
  assert.doesNotMatch(layout, /main-entrance|1\.8s/);
});
