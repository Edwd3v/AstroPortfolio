import assert from "node:assert/strict";
import { test } from "node:test";
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const localizedProjectSlugs = [
  { es: "indicadores-sisben", en: "sisben-indicators" },
  { es: "envio-mensajes-whatsapp", en: "whatsapp-automation" },
  { es: "newmann", en: "newmann-notes-agent" },
  { es: "panel-portafolio-inversion", en: "investment-portfolio" },
  { es: "logiexpress", en: "logiexpress" },
  { es: "simulador-estacionamiento", en: "smart-parking-simulator" },
  { es: "astroportfolio", en: "astroportfolio" },
];

function readHtml(locale) {
  return readFileSync(resolve(root, `dist/${locale}/index.html`), "utf8");
}

function readCatalogHtml(locale) {
  const path =
    locale === "es"
      ? "dist/es/proyectos/index.html"
      : "dist/en/projects/index.html";
  return readFileSync(resolve(root, path), "utf8");
}

function readProjectDetailHtml(locale, slug) {
  const section = locale === "es" ? "proyectos" : "projects";
  const path = `dist/${locale}/${section}/${slug}/index.html`;

  return readFileSync(resolve(root, path), "utf8");
}

function readSisbenDetailHtml(locale) {
  const slug = locale === "es" ? "indicadores-sisben" : "sisben-indicators";

  return readProjectDetailHtml(locale, slug);
}

function readBuiltCss() {
  const assetDirectory = resolve(root, "dist/_astro");
  const stylesheetCss = readdirSync(assetDirectory)
    .filter((file) => file.endsWith(".css"))
    .map((file) => readFileSync(resolve(assetDirectory, file), "utf8"))
    .join("\n");
  const inlineCss = ["es", "en"]
    .flatMap((locale) => [...readHtml(locale).matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)])
    .map((match) => match[1])
    .join("\n");

  return `${stylesheetCss}\n${inlineCss}`;
}

test("Spanish home presents a focused technical profile and copy-email contact button", () => {
  const html = readHtml("es");

  assert.match(
    html,
    /<title>Edwd3v \| Python, Datos y Desarrollo de Software<\/title>/,
  );
  assert.match(html, /estudiante de ingeniería de sistemas/i);
  assert.doesNotMatch(html, /estudiante de ingeniería de software/i);
  assert.doesNotMatch(html, /Ingeniero de sistemas/i);
  assert.ok(
    html.includes(
      'name="description" content="Estudiante de Ingeniería de Sistemas enfocado en Python, SQL, análisis de datos, automatización e IA aplicada. Explora mis proyectos de software."',
    ),
  );
  assert.match(html, /Construyo herramientas con Python para automatizar procesos y organizar datos\./);
  assert.match(
    html,
    /Soy estudiante de ingeniería de sistemas y me enfoco en organizar datos y automatizar procesos operativos con Python, SQL e IA aplicada\./,
  );
  assert.match(html, /Entender el problema antes de elegir herramientas\./);
  assert.match(
    html,
    /Priorizo entender el problema y validar la solución antes de elegir herramientas\./,
  );
  assert.doesNotMatch(html, /Transformo procesos manuales en herramientas claras, útiles y medibles\./);
  assert.doesNotMatch(html, /No me interesa acumular herramientas por moda/);
  assert.doesNotMatch(html, /Ingeniero de software/);
  assert.match(
    html,
    /Si necesitas automatizar tareas, organizar datos o convertir un proceso manual en software útil, puedes escribirme\./,
  );
  assert.doesNotMatch(html, /necesitás|escribime/);
  assert.match(html, /data-copy-email-button/);
  assert.match(html, /Copiado/);
  assert.match(html, /Problema primero/);
  assert.doesNotMatch(html, /Una selección de proyectos reales enfocados/);
});

test("English home presents a focused technical profile and copy-email contact button", () => {
  const html = readHtml("en");

  assert.match(
    html,
    /<title>Edwd3v \| Python, Data &amp; Software Development<\/title>/,
  );
  assert.match(html, /systems engineering student/i);
  assert.doesNotMatch(html, /software engineering student/i);
  assert.doesNotMatch(html, /\bSystems Engineer\b/i);
  assert.ok(
    html.includes(
      'name="description" content="Systems Engineering student focused on Python, SQL, data analysis, workflow automation, and applied AI. Explore my software development projects."',
    ),
  );
  assert.match(html, /I build Python tools to automate processes and organize data\./);
  assert.match(
    html,
    /I am a systems engineering student focused on organizing data and automating operational workflows with Python, SQL, and applied AI\./,
  );
  assert.match(html, /Understand the problem before choosing tools\./);
  assert.match(
    html,
    /I prioritize understanding the problem and validating the solution before choosing tools\./,
  );
  assert.doesNotMatch(html, /I turn manual processes into clear, useful, measurable tools\./);
  assert.doesNotMatch(html, /I am not interested in collecting tools because they are trending/);
  assert.match(html, /Copied/);
  assert.match(html, /Problem first/);
  assert.doesNotMatch(html, /A selection of real projects focused on software/);
});

test("localized sidebar roles preserve their line breaks on home and project pages", () => {
  const css = readBuiltCss();
  const pages = [
    {
      html: readHtml("es"),
      role: "ESTUDIANTE DE\nINGENIERÍA DE SISTEMAS",
    },
    {
      html: readHtml("en"),
      role: "SYSTEMS ENGINEERING\nSTUDENT",
    },
    {
      html: readFileSync(resolve(root, "dist/es/proyectos/index.html"), "utf8"),
      role: "ESTUDIANTE DE\nINGENIERÍA DE SISTEMAS",
    },
    {
      html: readFileSync(resolve(root, "dist/en/projects/index.html"), "utf8"),
      role: "SYSTEMS ENGINEERING\nSTUDENT",
    },
  ];

  assert.match(
    css,
    /\.sidebar-role[^}]*min-width:0;max-width:100%;white-space:pre-line;overflow-wrap:anywhere/,
  );

  for (const { html, role } of pages) {
    assert.match(html, /class="sidebar-role[^"]*"/);
    assert.match(html, /pb-16 flex flex-col justify-between/);
    assert.ok(html.includes(role), `expected the sidebar role to keep its localized line break: ${role}`);
  }
});

test("copy-email icon uses a brief local decode with deliberate open and close timing", () => {
  const html = readHtml("es");
  const css = readBuiltCss();
  const contactSource = readFileSync(
    resolve(root, "src/components/sections/Contact.astro"),
    "utf8",
  );

  assert.match(html, /data-copy-icon/);
  assert.doesNotMatch(html, /group-data-\[copied\]:scale-0/);
  assert.match(css, /copy-email-icon-decode/);
  assert.match(css, /data-copy-feedback[^}]*transition:opacity \.35s ease-in-out/);
  assert.match(css, /prefers-reduced-motion\s*:\s*reduce/);
  assert.doesNotMatch(contactSource, /nav-signal-frame-stabilize|nav-hologram-stabilize|nav-signal-core-stabilize/);
  assert.match(
    contactSource,
    /\[data-copy-email-button\]\[data-copied\]\s*\[data-copy-icon\]\s*\{\s*animation:\s*copy-email-icon-decode 180ms/,
  );
  assert.match(contactSource, /transition:\s*max-width\s+350ms/);
  assert.match(contactSource, /transition-duration:\s*200ms/);
});

test("copy-email icon reuses the decode on hover without removing copy feedback", () => {
  const html = readHtml("es");
  const css = readBuiltCss();
  const contactSource = readFileSync(
    resolve(root, "src/components/sections/Contact.astro"),
    "utf8",
  );

  assert.match(html, /data-copy-email-button/);
  assert.ok(
    /data-copy-email-button[^}]*:hover[^}]*data-copy-icon[^}]*svg[^}]*animation:copy-email-icon-decode/.test(css),
    "built CSS should animate the email icon on hover",
  );
  assert.match(
    contactSource,
    /\[data-copy-email-button\]:hover\s+\[data-copy-icon\]\s*>\s*svg,\s*\[data-copy-email-button\]:focus-visible\s+\[data-copy-icon\]\s*>\s*svg\s*\{\s*animation:\s*copy-email-icon-decode 180ms/,
  );
  assert.match(
    contactSource,
    /\[data-copy-email-button\]\[data-copied\]\s*\[data-copy-icon\]\s*\{\s*animation:\s*copy-email-icon-decode 180ms/,
  );
  assert.match(
    contactSource,
    /@media \(prefers-reduced-motion: reduce\)[\s\S]*\[data-copy-email-button\] \[data-copy-icon\] > svg/,
  );
});

test("social contact icons reuse the decode on hover and keyboard focus", () => {
  const html = readHtml("es");
  const css = readBuiltCss();
  const globalStyles = readFileSync(
    resolve(root, "src/styles/global.css"),
    "utf8",
  );

  assert.match(html, /data-contact-social-link/);
  assert.match(
    globalStyles,
    /\[data-contact-social-link\]:hover\s+svg,\s*\[data-contact-social-link\]:focus-visible\s+svg,\s*\[data-project-social-link\]:hover\s+svg,\s*\[data-project-social-link\]:focus-visible\s+svg\s*\{\s*animation:\s*copy-email-icon-decode 180ms/,
  );
  assert.match(css, /data-project-social-link[^}]*copy-email-icon-decode/);
  assert.match(
    globalStyles,
    /@media \(prefers-reduced-motion: reduce\)[\s\S]*\[data-contact-social-link\]\s+svg,\s*\[data-project-social-link\]\s+svg/,
  );
});

test("homepage text buttons share typography and reveal the project catalog arrow label", () => {
  const arrowLinkSource = readFileSync(
    resolve(root, "src/components/ui/BackArrowLink.astro"),
    "utf8",
  );

  for (const locale of ["es", "en"]) {
    const html = readHtml(locale);
    const hero = html.match(
      /<section aria-labelledby="hero-title">([\s\S]*?)<\/section>/,
    )?.[1];
    const contact = html.match(
      /<section id="contact"[\s\S]*?<\/section>/,
    )?.[0];
    const projectLink = html.match(
      /<a\b[^>]*data-reveal-label[^>]*>[\s\S]*?<\/a>/,
    )?.[0];
    const heroLinks = [
      ...(hero ?? "").matchAll(/<a\b[^>]*class="([^"]*)"[^>]*>/g),
    ];

    assert.equal(heroLinks.length, 2, `Expected two hero links in ${locale}`);
    for (const [, className] of heroLinks) {
      assert.match(className, /\bfont-heading\b/);
    }

    assert.ok(projectLink, `Expected the project catalog reveal link in ${locale}`);
    assert.match(projectLink, /\baria-label="/);
    assert.match(projectLink, /font-heading/);
    assert.match(projectLink, /d="M5 12h14m-7-7 7 7-7 7"/);
    assert.match(
      contact ?? "",
      /data-copy-feedback[\s\S]*?font-heading/,
      `Expected copy-email feedback typography in ${locale}`,
    );
  }

  assert.match(
    arrowLinkSource,
    /\.back-arrow-link--reveal:hover\s*,\s*\.back-arrow-link--reveal:focus-visible/,
  );
  assert.match(arrowLinkSource, /@media \(hover: none\)/);
  assert.match(arrowLinkSource, /@media \(prefers-reduced-motion: reduce\)/);
});

test("both locales link to the confirmed LinkedIn profile and retain GitHub", () => {
  for (const locale of ["es", "en"]) {
    const html = readHtml(locale);

    assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/edwd3v\/"/);
    assert.doesNotMatch(html, /href="https:\/\/www\.linkedin\.com\/in\/edward-torres-b12b5b417\/"/);
    assert.match(html, /href="https:\/\/github\.com\/Edwd3v"/);
  }
});

test("GitHub Pages routes and public assets include the project base path", () => {
  const rootHtml = readFileSync(resolve(root, "dist/index.html"), "utf8");
  const spanishHome = readHtml("es");
  const englishHome = readHtml("en");
  const spanishCatalog = readFileSync(
    resolve(root, "dist/es/proyectos/index.html"),
    "utf8",
  );
  const englishCatalog = readFileSync(
    resolve(root, "dist/en/projects/index.html"),
    "utf8",
  );
  const css = readBuiltCss();

  assert.match(rootHtml, /\/AstroPortfolio\/es\//);
  assert.match(rootHtml, /\/AstroPortfolio\/en\//);
  assert.match(spanishHome, /href="\/AstroPortfolio\/en\/"/);
  assert.match(spanishHome, /href="\/AstroPortfolio\/es\/proyectos\/"/);
  assert.match(englishHome, /href="\/AstroPortfolio\/es\/"/);
  assert.match(englishHome, /href="\/AstroPortfolio\/en\/projects\/"/);
  assert.match(spanishCatalog, /href="\/AstroPortfolio\/es\/#projects"/);
  assert.match(englishCatalog, /href="\/AstroPortfolio\/en\/#projects"/);

  for (const html of [spanishHome, englishHome, spanishCatalog, englishCatalog]) {
    const logoSource = html.match(/<img src="([^"]+)" alt="Edwd3v logo"/)?.[1];

    assert.ok(logoSource, "the sidebar logo should be present");
    assert.ok(
      html.includes(`rel="icon" type="image/png" href="${logoSource}"`),
      "the browser tab icon should reuse the sidebar logo image",
    );
    assert.doesNotMatch(html, /href="\/AstroPortfolio\/favicon\.(?:svg|ico)"/);
  }

  assert.match(spanishHome, /\/AstroPortfolio\/circuit-traces\.svg/);
  assert.match(css, /background-image:\s*var\(--circuit-traces-image\)/);
});

test("GitHub Pages workflow deploys only main with scoped write permissions", () => {
  const workflow = readFileSync(
    resolve(root, ".github/workflows/deploy.yml"),
    "utf8",
  );
  const buildJob = workflow.match(/  build:\n([\s\S]*?)\n  deploy:/)?.[1] ?? "";
  const deployJob = workflow.match(/  deploy:\n([\s\S]*)$/)?.[1] ?? "";

  assert.match(
    deployJob,
    /if:\s*\$\{\{\s*github\.ref\s*==\s*'refs\/heads\/main'\s*\}\}/,
  );
  assert.match(workflow, /^permissions:\n  contents: read$/m);
  assert.doesNotMatch(buildJob, /pages:\s*write|id-token:\s*write/);
  assert.match(
    deployJob,
    /permissions:\n\s+pages: write\n\s+id-token: write/,
  );
});

test("localized SEO titles and descriptions are specific to each page", () => {
  const pages = [
    {
      html: readHtml("es"),
      lang: "es",
      title: "Edwd3v | Python, Datos y Desarrollo de Software",
      description:
        "Estudiante de Ingeniería de Sistemas enfocado en Python, SQL, análisis de datos, automatización e IA aplicada. Explora mis proyectos de software.",
    },
    {
      html: readHtml("en"),
      lang: "en",
      title: "Edwd3v | Python, Data & Software Development",
      description:
        "Systems Engineering student focused on Python, SQL, data analysis, workflow automation, and applied AI. Explore my software development projects.",
    },
    {
      html: readCatalogHtml("es"),
      lang: "es",
      title: "Proyectos de Desarrollo de Software | Edwd3v",
      description:
        "Explora los proyectos de software de Edwd3v y conoce las soluciones, tecnologías y objetivos de cada uno.",
    },
    {
      html: readCatalogHtml("en"),
      lang: "en",
      title: "Software Development Projects | Edwd3v",
      description:
        "Explore Edwd3v's software projects and learn about the solutions, technologies, and goals behind each one.",
    },
    {
      html: readSisbenDetailHtml("es"),
      lang: "es",
      title: "Generador de informes de gestión | Edwd3v",
      description:
        "Herramienta en Python que convierte archivos preparados de SISBENAPP en informes de gestión periódicos con indicadores, gráficas y salida en PDF.",
    },
    {
      html: readSisbenDetailHtml("en"),
      lang: "en",
      title: "Management Report Generator | Edwd3v",
      description:
        "Python tool that turns prepared SISBENAPP files into periodic management reports with metrics, charts, and PDF output.",
    },
  ];

  for (const { html, lang, title, description } of pages) {
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    assert.equal([...html.matchAll(/<title>/g)].length, 1);
    assert.equal([...html.matchAll(/<meta name="description"/g)].length, 1);
    assert.ok(
      html.includes(`<title>${title.replaceAll("&", "&amp;")}</title>`),
      `expected page title: ${title}`,
    );
    assert.ok(
      html.includes(`name="description" content="${description}"`),
      `expected page description: ${description}`,
    );
  }
});

test("all generated project detail pages keep localized titles and descriptions", () => {
  for (const [locale, slug] of [
    ...localizedProjectSlugs.map(({ es }) => ["es", es]),
    ...localizedProjectSlugs.map(({ en }) => ["en", en]),
  ]) {
    const html = readProjectDetailHtml(locale, slug);
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.trim();
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const metadataDescription = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    const pageDescription = html
      .match(/<h1\b[^>]*>[\s\S]*?<\/h1>\s*<p\b[^>]*>([\s\S]*?)<\/p>/)?.[1]
      ?.replace(/<[^>]+>/g, "")
      .trim();

    assert.ok(heading, `Expected an h1 on ${locale}/${slug}`);
    assert.equal(title, `${heading} | Edwd3v`);
    assert.equal(metadataDescription, pageDescription);
  }
});

test("each localized page has one absolute canonical with the GitHub Pages base", () => {
  const pages = [
    [readHtml("es"), "https://edwd3v.github.io/AstroPortfolio/es/"],
    [readHtml("en"), "https://edwd3v.github.io/AstroPortfolio/en/"],
    [
      readCatalogHtml("es"),
      "https://edwd3v.github.io/AstroPortfolio/es/proyectos/",
    ],
    [
      readCatalogHtml("en"),
      "https://edwd3v.github.io/AstroPortfolio/en/projects/",
    ],
    ...localizedProjectSlugs.flatMap(({ es, en }) => [
      [
        readProjectDetailHtml("es", es),
        `https://edwd3v.github.io/AstroPortfolio/es/proyectos/${es}/`,
      ],
      [
        readProjectDetailHtml("en", en),
        `https://edwd3v.github.io/AstroPortfolio/en/projects/${en}/`,
      ],
    ]),
  ];

  for (const [html, expectedCanonical] of pages) {
    const canonicalUrls = [
      ...html.matchAll(/<link rel="canonical" href="([^"]+)"\s*\/?>/g),
    ].map((match) => match[1]);

    assert.deepEqual(canonicalUrls, [expectedCanonical]);
    const ogUrls = [
      ...html.matchAll(/<meta property="og:url" content="([^"]+)"/g),
    ].map((match) => match[1]);
    assert.deepEqual(ogUrls, [expectedCanonical]);
  }
});

test("localized pages have reciprocal hreflang links with Spanish x-default", () => {
  const expectedAlternates = {
    es: "https://edwd3v.github.io/AstroPortfolio/es/",
    en: "https://edwd3v.github.io/AstroPortfolio/en/",
    "x-default": "https://edwd3v.github.io/AstroPortfolio/es/",
  };
  const expectedCatalogAlternates = {
    es: "https://edwd3v.github.io/AstroPortfolio/es/proyectos/",
    en: "https://edwd3v.github.io/AstroPortfolio/en/projects/",
    "x-default": "https://edwd3v.github.io/AstroPortfolio/es/proyectos/",
  };
  const pages = [
    [readHtml("es"), expectedAlternates],
    [readHtml("en"), expectedAlternates],
    [readCatalogHtml("es"), expectedCatalogAlternates],
    [readCatalogHtml("en"), expectedCatalogAlternates],
    ...localizedProjectSlugs.flatMap(({ es, en }) => {
      const expectedAlternates = {
        es: `https://edwd3v.github.io/AstroPortfolio/es/proyectos/${es}/`,
        en: `https://edwd3v.github.io/AstroPortfolio/en/projects/${en}/`,
        "x-default": `https://edwd3v.github.io/AstroPortfolio/es/proyectos/${es}/`,
      };

      return [
        [readProjectDetailHtml("es", es), expectedAlternates],
        [readProjectDetailHtml("en", en), expectedAlternates],
      ];
    }),
  ];

  for (const [html, expected] of pages) {
    const alternateTags = [
      ...html.matchAll(
        /<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"\s*\/?>/g,
      ),
    ];
    const alternates = Object.fromEntries(
      alternateTags.map((match) => [match[1], match[2]]),
    );

    assert.equal(alternateTags.length, 3);
    assert.deepEqual(alternates, expected);
  }
});

test("all project detail pages switch locale and return to the matching catalog", () => {
  for (const { es, en } of localizedProjectSlugs) {
    for (const [locale, slug, target, catalog] of [
      [
        "es",
        es,
        `/AstroPortfolio/en/projects/${en}/`,
        "/AstroPortfolio/es/proyectos/",
      ],
      [
        "en",
        en,
        `/AstroPortfolio/es/proyectos/${es}/`,
        "/AstroPortfolio/en/projects/",
      ],
    ]) {
      const html = readProjectDetailHtml(locale, slug);
      const languageSwitches = [
        ...html.matchAll(/<a\b[^>]*data-language-switch[^>]*>/g),
      ].map((match) => match[0]);

      assert.equal(languageSwitches.length, 2);
      assert.ok(languageSwitches.every((anchor) => anchor.includes(`href="${target}"`)));
      assert.match(html, new RegExp(`<a\\b[^>]*href="${catalog.replaceAll("/", "\\/")}"`));
    }
  }
});

test("the root language redirect remains noindex and has no canonical or hreflang", () => {
  const rootHtml = readFileSync(resolve(root, "dist/index.html"), "utf8");

  assert.match(rootHtml, /name="robots" content="noindex"/);
  assert.match(rootHtml, /\/AstroPortfolio\/es\//);
  assert.doesNotMatch(rootHtml, /rel="canonical"|hreflang=/);
});

test("localized pages expose complete Open Graph and Twitter image metadata", () => {
  const pages = [
    [readHtml("es"), "es_CO", "en_US", "Edwd3v: software que simplifica el trabajo, Python, datos y automatización"],
    [readHtml("en"), "en_US", "es_CO", "Edwd3v: software that simplifies work, Python, data, and automation"],
    [readCatalogHtml("es"), "es_CO", "en_US", "Edwd3v: software que simplifica el trabajo, Python, datos y automatización"],
    [readCatalogHtml("en"), "en_US", "es_CO", "Edwd3v: software that simplifies work, Python, data, and automation"],
    ...localizedProjectSlugs.flatMap(({ es, en }) => [
      [readProjectDetailHtml("es", es), "es_CO", "en_US", "Edwd3v: software que simplifica el trabajo, Python, datos y automatización"],
      [readProjectDetailHtml("en", en), "en_US", "es_CO", "Edwd3v: software that simplifies work, Python, data, and automation"],
    ]),
  ];

  for (const [html, locale, alternateLocale, imageAlt] of pages) {
    assert.match(html, new RegExp(`<meta property="og:locale" content="${locale}"`));
    assert.match(
      html,
      new RegExp(`<meta property="og:locale:alternate" content="${alternateLocale}"`),
    );
    assert.match(
      html,
      /<meta property="og:image" content="https:\/\/edwd3v\.github\.io\/AstroPortfolio\/og-image\.png"/,
    );
    assert.match(html, /<meta property="og:image:width" content="1200"/);
    assert.match(html, /<meta property="og:image:height" content="630"/);
    assert.ok(html.includes(`<meta property="og:image:alt" content="${imageAlt}"`));
    assert.match(
      html,
      /<meta name="twitter:image" content="https:\/\/edwd3v\.github\.io\/AstroPortfolio\/og-image\.png"/,
    );
    assert.ok(html.includes(`<meta name="twitter:image:alt" content="${imageAlt}"`));

    for (const [attribute, value] of [
      ["property", "og:image"],
      ["property", "og:image:width"],
      ["property", "og:image:height"],
      ["property", "og:image:alt"],
      ["property", "og:locale:alternate"],
      ["name", "twitter:image"],
      ["name", "twitter:image:alt"],
    ]) {
      assert.equal(
        [...html.matchAll(new RegExp(`<meta ${attribute}="${value}"`, "g"))].length,
        1,
        `expected one ${value} tag`,
      );
    }
  }
});

test("the public Open Graph image is an optimized 1200 by 630 PNG", () => {
  const image = readFileSync(resolve(root, "dist/og-image.png"));
  const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  assert.ok(image.subarray(0, 8).equals(pngSignature));
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  assert.ok(image.byteLength < 500_000, "the social image should remain lightweight");
});

test("localized JSON-LD describes the verified person and bilingual website", () => {
  const expectedPageIds = [
    readHtml("es"),
    readHtml("en"),
    readCatalogHtml("es"),
    readCatalogHtml("en"),
    ...localizedProjectSlugs.flatMap(({ es, en }) => [
      readProjectDetailHtml("es", es),
      readProjectDetailHtml("en", en),
    ]),
  ];
  const expectedPersonId = "https://edwd3v.github.io/AstroPortfolio/#person";
  const expectedWebsiteId = "https://edwd3v.github.io/AstroPortfolio/#website";

  for (const html of expectedPageIds) {
    const scripts = [
      ...html.matchAll(
        /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
      ),
    ];

    assert.equal(scripts.length, 1);
    const data = JSON.parse(scripts[0][1]);
    const person = data["@graph"].find((entry) => entry["@type"] === "Person");
    const website = data["@graph"].find((entry) => entry["@type"] === "WebSite");

    assert.equal(data["@context"], "https://schema.org");
    assert.equal(person["@id"], expectedPersonId);
    assert.equal(person.name, "Edwd3v");
    assert.deepEqual(person.sameAs, [
      "https://github.com/Edwd3v",
      "https://www.linkedin.com/in/edwd3v/",
    ]);
    assert.ok(person.knowsAbout.some((area) => /Python and SQL|Python y SQL/i.test(area)));
    assert.equal(website["@id"], expectedWebsiteId);
    assert.equal(website.url, "https://edwd3v.github.io/AstroPortfolio/");
    assert.deepEqual(website.inLanguage, ["es", "en"]);
    assert.equal(website.publisher["@id"], expectedPersonId);
  }
});

test("the sitemap contains all eighteen indexable localized pages and excludes the root redirect", () => {
  const dist = resolve(root, "dist");
  const sitemapFiles = readdirSync(dist).filter((file) => /^sitemap-\d+\.xml$/.test(file));
  const expectedUrls = [
    "https://edwd3v.github.io/AstroPortfolio/en/",
    "https://edwd3v.github.io/AstroPortfolio/en/projects/",
    "https://edwd3v.github.io/AstroPortfolio/es/",
    "https://edwd3v.github.io/AstroPortfolio/es/proyectos/",
    ...localizedProjectSlugs.flatMap(({ es, en }) => [
      `https://edwd3v.github.io/AstroPortfolio/en/projects/${en}/`,
      `https://edwd3v.github.io/AstroPortfolio/es/proyectos/${es}/`,
    ]),
  ].sort();

  assert.ok(sitemapFiles.length > 0, "the build should emit sitemap XML");
  const entries = sitemapFiles.flatMap((file) => {
    const xml = readFileSync(resolve(dist, file), "utf8");
    return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
  });
  const urls = entries
    .map((entry) => entry.match(/<loc>([^<]+)<\/loc>/)?.[1])
    .filter(Boolean)
    .sort();

  assert.deepEqual(urls, expectedUrls);
  const localizedHomeEntries = entries.filter((entry) =>
    /<loc>https:\/\/edwd3v\.github\.io\/AstroPortfolio\/(?:en|es)\/<\/loc>/.test(entry),
  );
  assert.equal(localizedHomeEntries.length, 2);
  assert.ok(
    localizedHomeEntries.every(
      (entry) => entry.includes('hreflang="es-CO"') && entry.includes('hreflang="en-US"'),
    ),
    "matching localized home routes should expose reciprocal sitemap alternates",
  );
  assert.ok(
    entries.every((entry) => !entry.includes("https://edwd3v.github.io/AstroPortfolio/</loc>")),
    "the noindex root language redirect must not be indexable",
  );
});

test("the project subpath does not publish a misleading robots.txt", () => {
  assert.ok(
    !readdirSync(resolve(root, "dist")).includes("robots.txt"),
    "GitHub Pages project subpaths cannot provide the host-root robots.txt",
  );
});
