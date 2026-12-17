import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

function readHtml(locale, page = "") {
  const route = page
    ? `dist/${locale}/${page}/index.html`
    : `dist/${locale}/index.html`;

  return readFileSync(resolve(root, route), "utf8");
}

function getProjectCardBlocks(html) {
  return [...html.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/g)].filter(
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

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function assertProjectCards(locale, expectedCards, page = "") {
  const html = readHtml(locale, page);
  const cards = getProjectCardBlocks(html);

  assert.ok(cards.length > 0, `Expected project card blocks in ${locale}`);
  assert.equal(cards.length, expectedCards.length, `Expected ${expectedCards.length} project cards in ${locale}`);

  for (const [index, match] of cards.entries()) {
    const cardHtml = match[0];
    const expectedCard = expectedCards[index];

    assert.doesNotMatch(
      cardHtml,
      /<details\b/,
      `Expected a direct detail-page link instead of a disclosure card in ${locale}`,
    );
    assert.match(
      cardHtml,
      new RegExp(`<h3\\b[^>]*>\\s*${escapeRegExp(expectedCard.title)}\\s*</h3>`),
      `Expected localized heading in ${locale} project card ${index + 1}`,
    );
    assert.match(cardHtml, new RegExp(`>\\s*${escapeRegExp(expectedCard.status)}\\s*<`));
    assert.match(
      cardHtml,
      new RegExp(escapeRegExp(expectedCard.description)),
      `Expected concise summary in ${locale} project card ${expectedCard.title}`,
    );
    assert.match(
      cardHtml,
      new RegExp(`href="${escapeRegExp(expectedCard.href)}"`),
      `Expected localized detail route in ${locale} project card ${expectedCard.title}`,
    );
    assert.match(
      cardHtml,
      new RegExp(`src="/AstroPortfolio/${escapeRegExp(expectedCard.image)}"`),
      `Expected a project-specific visual in ${locale} project card ${expectedCard.title}`,
    );
    assert.match(cardHtml, /aspect-\[16\/10\]/);
    assert.match(
      cardHtml,
      new RegExp(`aria-label="${escapeRegExp(locale === "es" ? "Ver proyecto" : "View project")}: ${escapeRegExp(expectedCard.title)}"`),
    );
    assert.match(cardHtml, /lg:grid-cols-\[minmax\(0,1fr\)_14rem\]/);
    assert.match(cardHtml, /md:text-lg/);
    assert.match(cardHtml, /md:group-hover:opacity-100/);
    assert.match(cardHtml, /md:group-focus-visible:opacity-100/);
    assert.match(cardHtml, /md:opacity-0/);
    assert.match(cardHtml, /motion-reduce:transition-none/);
    assert.match(cardHtml, /d="M5 12h14m-7-7 7 7-7 7"/);
    assert.match(
      cardHtml,
      /inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-bg/,
    );
    if (expectedCard.image === "projects/sisben-management-report.png") {
      assert.match(cardHtml, /object-contain/);
    }
  }
}

const expectedCards = {
  es: [
    {
      title: "Generador de informes de gestión",
      description: "Herramienta en Python que convierte archivos preparados de SISBENAPP",
      status: "Funcional / En evolución",
      href: "/AstroPortfolio/es/proyectos/indicadores-sisben/",
      image: "projects/sisben-management-report.png",
      catalogImage: "projects/sisben-report-cover.svg",
      gallerySources: [
        "projects/sisben-terminal-input-checks.png",
        "projects/sisben-terminal-period-selection.png",
        "projects/sisben-terminal-report-generation.png",
        "projects/sisben-management-report.png",
        "projects/sisben-approved-requests.png",
        "projects/sisben-response-times.png",
        "projects/sisben-pending-backlog.png",
      ],
    },
    {
      title: "Convocatorias segmentadas por WhatsApp",
      description: "Automatización en Python para segmentar mensajes de actualización",
      status: "Funcional / Mantenimiento",
      href: "/AstroPortfolio/es/proyectos/envio-mensajes-whatsapp/",
      image: "projects/whatsapp-outreach-01-menu.png",
      catalogImage: "projects/whatsapp-outreach-cover.svg",
      gallerySources: [
        "projects/whatsapp-outreach-01-menu.png",
        "projects/whatsapp-outreach-02-localities.png",
        "projects/whatsapp-outreach-03-locality-selection.png",
        "projects/whatsapp-outreach-04-locality-filter.png",
        "projects/whatsapp-outreach-05-verification-types.png",
        "projects/whatsapp-outreach-06-recipient-preview.png",
        "projects/whatsapp-outreach-07-no-survey.png",
        "projects/whatsapp-outreach-08-no-eps.png",
      ],
    },
    {
      title: "Agente personal de notas",
      description: "Agente personal de notas basado en OpenClaw",
      status: "Proyecto personal / Android",
      href: "/AstroPortfolio/es/proyectos/newmann/",
      image: "projects/newmann-notes-01-chat.jpeg",
      catalogImage: "projects/newmann-notes-cover.svg",
      gallerySources: [
        "projects/newmann-notes-01-chat.jpeg",
        "projects/newmann-notes-02-video.jpeg",
        "projects/newmann-notes-03-sync.jpeg",
        "projects/newmann-notes-04-explanation.jpeg",
      ],
    },
    {
      title: "Portafolio personal",
      description: "Portafolio web bilingüe desarrollado con Astro",
      status: "Publicado / En evolución",
      href: "/AstroPortfolio/es/proyectos/astroportfolio/",
      repository: "https://github.com/Edwd3v/AstroPortfolio",
      image: "projects/astroportfolio.svg",
      catalogImage: "projects/astroportfolio-cover.png",
      gallerySources: ["projects/astroportfolio-cover.png"],
    },
    {
      title: "LogiExpress",
      description: "Proyecto universitario que compara BFS, DFS y Dijkstra",
      status: "Universitario / Simulación",
      href: "/AstroPortfolio/es/proyectos/logiexpress/",
      repository: "https://github.com/Edwd3v/logiexpress",
      image: "projects/logiexpress-01-planner.png",
      catalogImage: "projects/logiexpress-cover.png",
      gallerySources: [
        "projects/logiexpress-01-planner.png",
        "projects/logiexpress-02-graph.png",
        "projects/logiexpress-03-route.png",
        "projects/logiexpress-04-result.png",
        "projects/logiexpress-05-comparison.png",
        "projects/logiexpress-06-analysis.png",
      ],
    },
    {
      title: "Simulador de estacionamiento inteligente",
      description: "Simulador académico de concurrencia para coordinar solicitudes",
      status: "Universitario / Concurrencia",
      href: "/AstroPortfolio/es/proyectos/simulador-estacionamiento/",
      repository: "https://github.com/miguelbel00/smart-parking-simulator",
      image: "projects/smart-parking.svg",
      catalogImage: "projects/smart-parking-cover.svg",
      gallerySources: [
        "projects/smart-parking-01.png",
        "projects/smart-parking-02.png",
        "projects/smart-parking-03.png",
        "projects/smart-parking-04.png",
        "projects/smart-parking-05.png",
      ],
      galleryFit: "contain",
      galleryBackgroundClass: "bg-smart-parking",
    },
    {
      title: "Panel de control del portafolio de inversión",
      description: "Aplicación Django en desarrollo para organizar inversiones personales",
      status: "Beta / En desarrollo",
      href: "/AstroPortfolio/es/proyectos/panel-portafolio-inversion/",
      image: "projects/investment-portfolio-01.png",
      catalogImage: "projects/investment-portfolio-cover.svg",
      gallerySources: Array.from(
        { length: 10 },
        (_, index) => `projects/investment-portfolio-${String(index + 1).padStart(2, "0")}.png`,
      ),
    },
  ],
  en: [
    {
      title: "Management Report Generator",
      description: "Python tool that turns prepared SISBENAPP files",
      status: "Functional / Evolving",
      href: "/AstroPortfolio/en/projects/sisben-indicators/",
      image: "projects/sisben-management-report.png",
      catalogImage: "projects/sisben-report-cover.svg",
      gallerySources: [
        "projects/sisben-terminal-input-checks.png",
        "projects/sisben-terminal-period-selection.png",
        "projects/sisben-terminal-report-generation.png",
        "projects/sisben-management-report.png",
        "projects/sisben-approved-requests.png",
        "projects/sisben-response-times.png",
        "projects/sisben-pending-backlog.png",
      ],
    },
    {
      title: "Segmented WhatsApp Outreach",
      description: "Python automation to segment information-update outreach",
      status: "Functional / Maintenance",
      href: "/AstroPortfolio/en/projects/whatsapp-automation/",
      image: "projects/whatsapp-outreach-01-menu.png",
      catalogImage: "projects/whatsapp-outreach-cover.svg",
      gallerySources: [
        "projects/whatsapp-outreach-01-menu.png",
        "projects/whatsapp-outreach-02-localities.png",
        "projects/whatsapp-outreach-03-locality-selection.png",
        "projects/whatsapp-outreach-04-locality-filter.png",
        "projects/whatsapp-outreach-05-verification-types.png",
        "projects/whatsapp-outreach-06-recipient-preview.png",
        "projects/whatsapp-outreach-07-no-survey.png",
        "projects/whatsapp-outreach-08-no-eps.png",
      ],
    },
    {
      title: "Personal Notes Agent",
      description: "Personal notes agent based on OpenClaw",
      status: "Personal project / Android",
      href: "/AstroPortfolio/en/projects/newmann-notes-agent/",
      image: "projects/newmann-notes-01-chat.jpeg",
      catalogImage: "projects/newmann-notes-cover.svg",
      gallerySources: [
        "projects/newmann-notes-01-chat.jpeg",
        "projects/newmann-notes-02-video.jpeg",
        "projects/newmann-notes-03-sync.jpeg",
        "projects/newmann-notes-04-explanation.jpeg",
      ],
    },
    {
      title: "Personal Portfolio",
      description: "Bilingual developer portfolio built with Astro",
      status: "Published / Evolving",
      href: "/AstroPortfolio/en/projects/astroportfolio/",
      repository: "https://github.com/Edwd3v/AstroPortfolio",
      image: "projects/astroportfolio.svg",
      catalogImage: "projects/astroportfolio-cover.png",
      gallerySources: ["projects/astroportfolio-cover.png"],
    },
    {
      title: "LogiExpress",
      description: "University project comparing BFS, DFS, and Dijkstra",
      status: "University / Simulation",
      href: "/AstroPortfolio/en/projects/logiexpress/",
      repository: "https://github.com/Edwd3v/logiexpress",
      image: "projects/logiexpress-01-planner.png",
      catalogImage: "projects/logiexpress-cover.png",
      gallerySources: [
        "projects/logiexpress-01-planner.png",
        "projects/logiexpress-02-graph.png",
        "projects/logiexpress-03-route.png",
        "projects/logiexpress-04-result.png",
        "projects/logiexpress-05-comparison.png",
        "projects/logiexpress-06-analysis.png",
      ],
    },
    {
      title: "Smart Parking Simulator",
      description: "Academic concurrency simulator for coordinating vehicle requests",
      status: "University / Concurrency",
      href: "/AstroPortfolio/en/projects/smart-parking-simulator/",
      repository: "https://github.com/miguelbel00/smart-parking-simulator",
      image: "projects/smart-parking.svg",
      catalogImage: "projects/smart-parking-cover.svg",
      gallerySources: [
        "projects/smart-parking-01.png",
        "projects/smart-parking-02.png",
        "projects/smart-parking-03.png",
        "projects/smart-parking-04.png",
        "projects/smart-parking-05.png",
      ],
      galleryFit: "contain",
      galleryBackgroundClass: "bg-smart-parking",
    },
    {
      title: "Investment Portfolio Dashboard",
      description: "Django application in development for organizing personal investments",
      status: "Beta / In development",
      href: "/AstroPortfolio/en/projects/investment-portfolio/",
      image: "projects/investment-portfolio-01.png",
      catalogImage: "projects/investment-portfolio-cover.svg",
      gallerySources: Array.from(
        { length: 10 },
        (_, index) => `projects/investment-portfolio-${String(index + 1).padStart(2, "0")}.png`,
      ),
    },
  ],
};

function getCatalogCards(locale) {
  return expectedCards[locale].map((project) => ({
    ...project,
    image: project.catalogImage ?? project.image,
  }));
}

test("WhatsApp catalog keeps its SVG cover and carousel orders all eight screenshots", () => {
  assert.ok(existsSync(resolve(root, "public/projects/whatsapp-outreach-cover.svg")));
  assert.ok(existsSync(resolve(root, "public/projects/whatsapp-outreach-01-menu.png")));

  for (const locale of ["es", "en"]) {
    const project = expectedCards[locale].find(({ image }) =>
      image === "projects/whatsapp-outreach-01-menu.png",
    );

    assert.equal(project.catalogImage, "projects/whatsapp-outreach-cover.svg");
    assert.equal(project.gallerySources.includes(project.catalogImage), false);
    assert.equal(project.gallerySources.length, 8);
    assert.equal(
      project.gallerySources.some((src) => src.toLowerCase().endsWith(".svg")),
      false,
    );
    assert.equal(project.gallerySources[0], "projects/whatsapp-outreach-01-menu.png");
    assert.equal(project.gallerySources[7], "projects/whatsapp-outreach-08-no-eps.png");
  }
});

test("Newmann catalog uses a self-contained logo-free cover outside its gallery", () => {
  const cover = readFileSync(resolve(root, "public/projects/newmann-notes-cover.svg"), "utf8");

  assert.match(cover, /viewBox="0 0 640 400"/);
  assert.doesNotMatch(cover, /telegram|obsidian|openclaw|<image\b|#2aabee|#6c31e3/i);

  for (const locale of ["es", "en"]) {
    const project = expectedCards[locale].find(({ image }) =>
      image === "projects/newmann-notes-01-chat.jpeg",
    );

    assert.equal(project.catalogImage, "projects/newmann-notes-cover.svg");
    assert.equal(project.gallerySources.includes(project.catalogImage), false);
  }
});

test("Spanish featured cards use the catalog visual and localized project link", () => {
  assertProjectCards("es", getCatalogCards("es").slice(0, 3));
});

test("English featured cards use the catalog visual and localized project link", () => {
  assertProjectCards("en", getCatalogCards("en").slice(0, 3));
});

test("all catalog cards show their project visual and link to localized detail pages", () => {
  for (const locale of ["es", "en"]) {
    const page = locale === "es" ? "proyectos" : "projects";
    const catalog = readHtml(locale, page);
    const catalogCards = getCatalogCards(locale);
    assertProjectCards(locale, catalogCards, page);

    for (const project of catalogCards) {
      assert.ok(
        existsSync(resolve(root, "dist", project.image)),
        `Expected ${project.image} in the production build`,
      );
      assert.match(catalog, new RegExp(`href="${escapeRegExp(project.href)}"`));
    }
  }
});

test("localized project detail pages render single-column narratives and navigable image galleries", () => {
  const compiledCss = readdirSync(resolve(root, "dist/_astro"))
    .filter((file) => file.endsWith(".css"))
    .map((file) => readFileSync(resolve(root, "dist/_astro", file), "utf8"))
    .join("\n");

  assert.match(compiledCss, /\.project-gallery__track\{[^}]*scrollbar-width:\s*none/);
  assert.match(compiledCss, /\.project-gallery__track::-webkit-scrollbar\{display:none\}/);
  assert.match(compiledCss, /\.project-gallery__slide\.bg-black\{[^}]*background:#000/);
  assert.match(compiledCss, /\.project-gallery__slide\.bg-black\{[^}]*opacity:1[^}]*filter:none/);
  assert.match(compiledCss, /\.project-gallery__slide\.bg-black img\{[^}]*opacity:\.5[^}]*filter:blur\(2px\)/);
  assert.match(compiledCss, /\.project-gallery__slide\.bg-black\[data-active=true\] img(?:,[^{}]+)?\{[^}]*opacity:1[^}]*filter:none/);
  const smartParkingSlideRule =
    compiledCss.match(/\.project-gallery__slide\.bg-smart-parking\{([^}]*)\}/)?.[1] ?? "";
  assert.match(smartParkingSlideRule, /background:#0f172a/);
  assert.match(smartParkingSlideRule, /opacity:1/);
  assert.match(smartParkingSlideRule, /filter:none/);
  assert.match(
    compiledCss,
    /\.project-gallery__slide\.bg-smart-parking img\{[^}]*opacity:\.5[^}]*filter:blur\(2px\)/,
  );
  assert.match(
    compiledCss,
    /\.project-gallery__slide\.bg-smart-parking\[data-active=true\] img(?:,[^{}]+)?\{[^}]*opacity:1[^}]*filter:none/,
  );
  assert.match(
    compiledCss,
    /\.project-gallery__track--portrait \.project-gallery__slide\{[^}]*aspect-ratio:738\/1600/,
  );

  for (const locale of ["es", "en"]) {
    const projectPages = locale === "es" ? "proyectos" : "projects";

    for (const project of expectedCards[locale]) {
      const page = project.href
        .replace(`/AstroPortfolio/${locale}/`, "")
        .replace(/\/$/, "");
      const html = readHtml(locale, page);
      const galleryTitle = locale === "es" ? "Galería del proyecto" : "Project gallery";
      const workflowTitle = locale === "es" ? "Cómo funciona" : "How it works";
      const problemTitle = locale === "es" ? "Problema" : "Problem";
      const backLabel = locale === "es" ? "Volver a todos los proyectos" : "Back to all projects";
      const gallerySlideCount = project.gallerySources.length;
      const galleryControlsLabel =
        locale === "es"
          ? "Navegación de la galería"
          : "Gallery controls";
      const githubLabel =
        locale === "es" ? "Repositorio del proyecto" : "Project repository";

      assert.match(html, new RegExp(`<h1\\b[^>]*>\\s*${escapeRegExp(project.title)}\\s*</h1>`));
      assert.ok(html.includes(workflowTitle));
      assert.match(html, /<ol\b[^>]*>[\s\S]*?<li>/);
      const galleryImages = [
        ...html.matchAll(/<img\b[^>]*src="\/AstroPortfolio\/(projects\/[^"]+)"[^>]*alt="([^"]+)"[^>]*>/g),
      ];
      if (project.galleryFit === "contain") {
        assert.ok(
          galleryImages.every(([image]) => /\bobject-contain\b/.test(image)),
          `Expected all ${project.title} screenshots to display without cropping`,
        );
      }
      assert.equal(
        galleryImages.length,
        gallerySlideCount,
        `Expected ${gallerySlideCount} gallery slides for ${project.title}`,
      );
      if (project.galleryBackgroundClass) {
        const gallerySlideClasses = [
          ...html.matchAll(/<li\b(?=[^>]*\bdata-gallery-slide\b)([^>]*)>/g),
        ].map(([, attributes]) =>
          attributes.match(/\bclass="([^"]*)"/)?.[1].split(/\s+/) ?? [],
        );
        assert.equal(gallerySlideClasses.length, gallerySlideCount);
        assert.ok(
          gallerySlideClasses.every((classes) =>
            classes.includes(project.galleryBackgroundClass),
          ),
          `Expected every ${project.title} slide to use ${project.galleryBackgroundClass}`,
        );
      }
      assert.deepEqual(
        galleryImages.map(([, src]) => src),
        project.gallerySources,
        `Expected the raster gallery images in ${locale} for ${project.title}`,
      );
      assert.equal(
        new Set(galleryImages.map(([, src]) => src)).size,
        gallerySlideCount,
      );
      assert.equal(
        galleryImages.some(([, src]) => src.toLowerCase().endsWith(".svg")),
        false,
        `Expected no SVG assets in the ${project.title} gallery`,
      );
      for (const [, src, alt] of galleryImages) {
        assert.ok(alt.length > 0, `Expected meaningful alt text for ${src}`);
        assert.ok(
          existsSync(resolve(root, "dist", src)),
          `Expected ${src} in the production build`,
        );
      }
      if (gallerySlideCount === 0) {
        assert.doesNotMatch(
          html,
          /id="project-detail-gallery"|data-project-gallery|data-gallery-slide|data-gallery-dialog/,
          `Expected no empty carousel for ${project.title}`,
        );
      } else {
        assert.ok(html.includes(galleryTitle));
        assert.match(html, /class="[^"]*project-gallery__track[^"]*snap-x[^"]*snap-mandatory/);
        assert.match(html, /href="#project-gallery-[a-z-]+-\d+"/);
        assert.ok(html.includes(`aria-label="${galleryControlsLabel}"`));
        assert.equal((html.match(/data-gallery-caption/g) ?? []).length, 1);
        assert.equal((html.match(/data-gallery-previous/g) ?? []).length, 1);
        assert.equal((html.match(/data-gallery-next/g) ?? []).length, 1);
        assert.equal((html.match(/data-gallery-expand/g) ?? []).length, 1);
        assert.match(html, /<dialog\b[^>]*data-gallery-dialog/);
        assert.equal((html.match(/data-gallery-slide/g) ?? []).length, gallerySlideCount);
      }
      if (project.image === "projects/sisben-management-report.png") {
        assert.equal(
          (html.match(/class="block h-full w-full object-contain"/g) ?? []).length,
          4,
          `Expected the SISBÉN report images to retain their full frame in ${locale}`,
        );
        assert.match(
          html,
          /<img\b(?=[^>]*src="\/AstroPortfolio\/projects\/sisben-terminal-report-generation\.png")(?=[^>]*class="block h-full w-full object-cover object-left")[^>]*>/,
          `Expected terminal screenshots to crop empty space from the right in ${locale}`,
        );
        for (const src of project.gallerySources.filter((src) =>
          src.includes("sisben-terminal-"),
        )) {
          assert.match(
            html,
            new RegExp(`<img\\b(?=[^>]*src="/AstroPortfolio/${escapeRegExp(src)}")(?=[^>]*class="block h-full w-full object-cover object-left")[^>]*>`),
          );
        }
        assert.equal((html.match(/project-gallery__slide[^"]*bg-white/g) ?? []).length, 4);
      }
      if (project.image === "projects/whatsapp-outreach-01-menu.png") {
        assert.equal(
          (html.match(/class="block h-full w-full object-contain"/g) ?? []).length,
          8,
          `Expected all WhatsApp screenshots to retain their full frame in ${locale}`,
        );
        assert.equal(
          (html.match(/project-gallery__slide[^"]*bg-black/g) ?? []).length,
          8,
          `Expected WhatsApp slide backgrounds to match its black screenshots in ${locale}`,
        );
        assert.equal(project.gallerySources.includes("projects/whatsapp-outreach-cover.svg"), false);
        assert.equal(project.gallerySources[0], "projects/whatsapp-outreach-01-menu.png");
      }
      if (project.image === "projects/investment-portfolio-01.png") {
        assert.equal(
          (html.match(/class="block h-full w-full object-contain"/g) ?? []).length,
          10,
          `Expected all investment dashboard images to retain their full frame in ${locale}`,
        );
        assert.equal((html.match(/project-gallery__slide[^"]*bg-white/g) ?? []).length, 10);
        assert.equal(project.gallerySources.includes(project.catalogImage), false);
        assert.match(html, locale === "es" ? /datos ficticios/ : /fictional data/);
      }
      if (project.image === "projects/newmann-notes-01-chat.jpeg") {
        assert.match(html, /project-gallery__track project-gallery__track--portrait/);
        assert.equal(
          (html.match(/class="block h-full w-full object-contain"/g) ?? []).length,
          4,
          `Expected all Telegram screenshots to retain their full frame in ${locale}`,
        );
        assert.equal((html.match(/width="738" height="1600"/g) ?? []).length, 4);
        assert.equal(project.gallerySources.includes(project.catalogImage), false);
      }
      if (project.image === "projects/logiexpress-01-planner.png") {
        assert.equal(
          (html.match(/class="block h-full w-full object-contain"/g) ?? []).length,
          6,
          `Expected all LogiExpress screenshots to retain their full frame in ${locale}`,
        );
        assert.equal((html.match(/project-gallery__slide[^"]*bg-white/g) ?? []).length, 6);
        assert.equal(project.gallerySources.includes(project.catalogImage), false);
      }
      const narrative = html.match(
        /<div id="project-detail-narrative" class="space-y-8">([\s\S]*?)<\/div>/,
      )?.[1];
      assert.ok(narrative, `Expected a narrative column for ${project.title}`);
      assert.ok(narrative.indexOf(problemTitle) < narrative.indexOf(workflowTitle));
      assert.doesNotMatch(narrative, /grid-cols-2/);
      const projectLinksSection = html.match(
        /<section\b(?=[^>]*aria-labelledby="project-detail-links")[^>]*>[\s\S]*?<\/section>/,
      )?.[0];
      if (project.repository) {
        assert.ok(projectLinksSection, `Expected project links for ${project.title}`);
        const repositoryPattern = escapeRegExp(project.repository);
        const githubLink = projectLinksSection.match(
          new RegExp(
            `<a\\b(?=[^>]*href="${repositoryPattern}")[^>]*>[\\s\\S]*?<\\/a>`,
          ),
        )?.[0];
        assert.ok(githubLink, `Expected the public repository link for ${project.title}`);
        assert.match(
          githubLink,
          new RegExp(`aria-label="${escapeRegExp(githubLabel)}"`),
        );
        assert.match(githubLink, /<svg\b/);
        assert.match(githubLink, /data-project-social-link/);
        assert.match(githubLink, /h-12 w-12[^"]*rounded-xl/);
        assert.match(githubLink, /text-text\/85/);
        assert.doesNotMatch(githubLink, /text-accent/);
      } else {
        assert.equal(
          projectLinksSection,
          undefined,
          `Expected no links section without a public GitHub repository for ${project.title}`,
        );
      }
      if (
        project.image === "projects/logiexpress-01-planner.png" ||
        project.image === "projects/smart-parking.svg"
      ) {
        const youtubeHref =
          project.image === "projects/logiexpress-01-planner.png"
            ? "https://www.youtube.com/watch?v=ZCQAbfALaRQ"
            : "https://www.youtube.com/watch?v=R58AUI7AD0k&t=2s";
        const youtubeHrefPattern = escapeRegExp(youtubeHref).replace(
          "&",
          "(?:&amp;|&)",
        );
        const youtubeLink = [
          ...projectLinksSection.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g),
        ].find(([, attributes]) =>
          new RegExp(`href="${youtubeHrefPattern}"`).test(attributes),
        );
        const youtubeLabel =
          locale === "es"
            ? "Ver video explicativo en YouTube"
            : "Watch the project overview on YouTube";

        assert.ok(youtubeLink, `Expected a YouTube video link for ${project.title}`);
        assert.match(
          youtubeLink[1],
          new RegExp(`aria-label="${escapeRegExp(youtubeLabel)}"`),
        );
        assert.match(youtubeLink[1], /data-project-social-link/);
        assert.match(youtubeLink[1], /h-12 w-12[^"]*rounded-xl/);
        assert.match(youtubeLink[1], /text-text\/85/);
        assert.doesNotMatch(youtubeLink[1], /text-accent/);
        assert.match(youtubeLink[2], /<svg\b/);
        assert.doesNotMatch(youtubeLink[2], /Ver video|Watch the project overview/);
      }
      assert.match(html, new RegExp(`aria-label="${escapeRegExp(backLabel)}"`));
      assert.match(html, /class="[^"]*h-10 w-10[^"]*rounded-md[^"]*"/);
      assert.match(html, /<path d="M19 12H5M5 12l6-6M5 12l6 6"/);
      assert.ok(
        html.includes(`/AstroPortfolio/${locale}/${projectPages}/`),
        "Expected the back link to return to the localized project catalog",
      );
    }
  }
});

test("Spanish project catalog renders localized groups and contextual navigation", () => {
  const html = readHtml("es", "proyectos");
  const cards = getProjectCardBlocks(html);
  const expectedSectionIds = [
    "featured-projects",
    "university-projects",
    "in-development",
  ];

  assert.equal(cards.length, 7);
  assert.match(html, />\s*Proyectos destacados\s*</);
  assert.match(html, />\s*En desarrollo\s*</);
  assert.match(html, />\s*Proyectos universitarios\s*</);
  assert.doesNotMatch(html, />\s*Proyectos personales\s*</);
  assert.equal(getProjectCardsBetweenHeadings(html, "Proyectos destacados", "Proyectos universitarios").length, 4);
  assert.equal(getProjectCardsBetweenHeadings(html, "Proyectos universitarios", "En desarrollo").length, 2);
  assert.equal(getProjectCardsBetweenHeadings(html, "En desarrollo").length, 1);
  assert.deepEqual(
    [...html.matchAll(/<section\b[^>]*id="([^"]+)"/g)].map(([, id]) => id),
    expectedSectionIds,
  );
  for (const title of [
    "Generador de informes de gestión",
    "Convocatorias segmentadas por WhatsApp",
    "Agente personal de notas",
    "Panel de control del portafolio de inversión",
    "LogiExpress",
    "Simulador de estacionamiento inteligente",
    "Portafolio personal",
  ]) {
    assert.match(html, new RegExp(escapeRegExp(title)));
  }
  assert.ok(/<h1\b[^>]*>\s*Proyectos destacados\s*<\/h1>/.test(html));
  assert.equal(/<h1\b[^>]*>\s*Todos los proyectos\s*<\/h1>/.test(html), false);
  for (const sectionIds of [
    ...html.matchAll(/<nav\b[^>]*>([\s\S]*?)<\/nav>/g),
  ].map(([, nav]) =>
    [...nav.matchAll(/data-nav-section="([^"]+)"/g)].map(([, id]) => id),
  ).filter((ids) => ids.length)) {
    assert.deepEqual(sectionIds, expectedSectionIds);
  }
  for (const href of ["#featured-projects", "#university-projects", "#in-development"]) {
    assert.equal([...html.matchAll(new RegExp(`href="${escapeRegExp(href)}"`, "g"))].length, 2);
    assert.match(html, new RegExp(`data-nav-section="${escapeRegExp(href.slice(1))}"`));
  }
  assert.doesNotMatch(html, /(?:id|href|data-nav-section)="personal-projects"/);
  const featuredCards = getProjectCardsBetweenHeadings(html, "Proyectos destacados", "Proyectos universitarios");
  const personalPortfolioCard =
    featuredCards.find(([card]) => card.includes("/es/proyectos/astroportfolio/"))?.[0] ?? "";
  assert.notEqual(personalPortfolioCard, "");
  assert.match(personalPortfolioCard, /Portafolio web bilingüe desarrollado con Astro/);
  assert.match(personalPortfolioCard, /href="\/AstroPortfolio\/es\/proyectos\/astroportfolio\/"/);
  for (const snippet of [
    "Publicado / En evolución",
    "Portafolio web bilingüe desarrollado con Astro",
  ]) {
    assert.match(personalPortfolioCard, new RegExp(escapeRegExp(snippet)));
  }
  assert.equal([...html.matchAll(/href="\/AstroPortfolio\/es\/#projects"/g)].length, 1);
  assert.match(html, /href="\/AstroPortfolio\/es\/#top"/);
  assert.match(html, /href="\/AstroPortfolio\/en\/projects\/"/);
  assert.doesNotMatch(html, /href="\/es\/#(?:about|contact)"/);
});

test("English project catalog renders seven projects with localized section navigation", () => {
  const html = readHtml("en", "projects");
  const expectedSectionIds = [
    "featured-projects",
    "university-projects",
    "in-development",
  ];

  assert.equal(getProjectCardBlocks(html).length, 7);
  assert.match(html, />\s*Featured projects\s*</);
  assert.match(html, />\s*In development\s*</);
  assert.match(html, />\s*University projects\s*</);
  assert.doesNotMatch(html, />\s*Personal Projects\s*</);
  assert.equal(getProjectCardsBetweenHeadings(html, "Featured projects", "University projects").length, 4);
  assert.equal(getProjectCardsBetweenHeadings(html, "University projects", "In development").length, 2);
  assert.equal(getProjectCardsBetweenHeadings(html, "In development").length, 1);
  assert.deepEqual(
    [...html.matchAll(/<section\b[^>]*id="([^"]+)"/g)].map(([, id]) => id),
    expectedSectionIds,
  );
  assert.match(html, />\s*Personal Portfolio\s*</);
  assert.ok(/<h1\b[^>]*>\s*Featured projects\s*<\/h1>/.test(html));
  assert.equal(/<h1\b[^>]*>\s*All projects\s*<\/h1>/.test(html), false);
  for (const sectionIds of [
    ...html.matchAll(/<nav\b[^>]*>([\s\S]*?)<\/nav>/g),
  ].map(([, nav]) =>
    [...nav.matchAll(/data-nav-section="([^"]+)"/g)].map(([, id]) => id),
  ).filter((ids) => ids.length)) {
    assert.deepEqual(sectionIds, expectedSectionIds);
  }
  for (const href of ["#featured-projects", "#university-projects", "#in-development"]) {
    assert.equal([...html.matchAll(new RegExp(`href="${escapeRegExp(href)}"`, "g"))].length, 2);
    assert.match(html, new RegExp(`data-nav-section="${escapeRegExp(href.slice(1))}"`));
  }
  assert.doesNotMatch(html, /(?:id|href|data-nav-section)="personal-projects"/);
  const featuredCards = getProjectCardsBetweenHeadings(html, "Featured projects", "University projects");
  const personalPortfolioCard =
    featuredCards.find(([card]) => card.includes("/en/projects/astroportfolio/"))?.[0] ?? "";
  assert.notEqual(personalPortfolioCard, "");
  assert.match(personalPortfolioCard, /Bilingual developer portfolio built with Astro/);
  assert.match(personalPortfolioCard, /href="\/AstroPortfolio\/en\/projects\/astroportfolio\/"/);
  for (const snippet of [
    "Published / Evolving",
    "Bilingual developer portfolio built with Astro",
  ]) {
    assert.match(personalPortfolioCard, new RegExp(escapeRegExp(snippet)));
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
      cards.some(([markup]) =>
        />\s*(?:Portafolio personal|Personal Portfolio)\s*</.test(markup),
      ),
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
  assert.match(sidebar, /isProjectCatalog \|\| isProjectDetail \? "pt-16" : "pt-40"/);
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

    assert.equal(sectionClasses.length, 3, `Expected three project groups in ${locale}`);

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
    const ctaLink = getAnchorByHref(homeHtml, catalogPath, ctaLabel);
    const ctaClass = getClassName(ctaLink);

    assert.match(ctaLink, /data-reveal-label/);
    assert.match(ctaLink, /aria-label="[^"]+"/);
    assert.match(ctaLink, /d="M5 12h14m-7-7 7 7-7 7"/);
    assert.match(ctaLink, /back-arrow-link__label[^"]*font-heading/);
    assert.match(ctaClass, /(?:^|\s)back-arrow-link--reveal(?:\s|$)/);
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

test("project detail pages render only one vertical brand watermark", () => {
  for (const [locale, catalogPath] of [
    ["es", "proyectos"],
    ["en", "projects"],
  ]) {
    const catalogRoot = resolve(root, "dist", locale, catalogPath);
    const projectSlugs = readdirSync(catalogRoot, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);

    assert.ok(projectSlugs.length > 0, `Expected built project pages in ${locale}`);

    for (const slug of projectSlugs) {
      const html = readHtml(locale, `${catalogPath}/${slug}`);

      assert.equal(
        (html.match(/class="brand-watermark brand-watermark-primary"/g) ?? []).length,
        1,
        `Expected one primary watermark on ${locale} project ${slug}`,
      );
      assert.equal(
        (html.match(/class="brand-watermark brand-watermark-reflection"/g) ?? []).length,
        0,
        `Expected no reflected watermark on ${locale} project ${slug}`,
      );
    }
  }

  for (const [locale, catalogPath] of [
    ["es", "proyectos"],
    ["en", "projects"],
  ]) {
    for (const html of [readHtml(locale), readHtml(locale, catalogPath)]) {
      assert.equal(
        (html.match(/class="brand-watermark brand-watermark-reflection"/g) ?? []).length,
        1,
        `Expected the reflected watermark to remain on taller ${locale} pages`,
      );
    }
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
