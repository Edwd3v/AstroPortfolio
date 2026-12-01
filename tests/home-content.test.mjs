import assert from "node:assert/strict";
import { test } from "node:test";
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

function readHtml(locale) {
  return readFileSync(resolve(root, `dist/${locale}/index.html`), "utf8");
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

  assert.match(html, /<title>Edwd3v \| Ingeniería de Sistemas<\/title>/);
  assert.match(html, /estudiante de ingeniería de sistemas/i);
  assert.doesNotMatch(html, /estudiante de ingeniería de software/i);
  assert.doesNotMatch(html, /Ingeniero de sistemas/i);
  assert.ok(
    html.includes(
      'name="description" content="Portafolio de Edwd3v, estudiante de ingeniería de sistemas enfocado en Python, SQL, análisis de datos, automatización de procesos y desarrollo asistido por IA."',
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

  assert.match(html, /<title>Edwd3v \| Systems Engineering<\/title>/);
  assert.match(html, /systems engineering student/i);
  assert.doesNotMatch(html, /software engineering student/i);
  assert.doesNotMatch(html, /\bSystems Engineer\b/i);
  assert.ok(
    html.includes(
      'name="description" content="Portfolio of Edwd3v, a systems engineering student focused on Python, SQL, data analysis, workflow automation, and AI-assisted development."',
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
  const contactSource = readFileSync(
    resolve(root, "src/components/sections/Contact.astro"),
    "utf8",
  );

  assert.match(html, /data-contact-social-link/);
  assert.match(css, /data-contact-social-link[^}]*copy-email-icon-decode/);
  assert.match(
    contactSource,
    /\[data-contact-social-link\]:hover\s+svg,\s*\[data-contact-social-link\]:focus-visible\s+svg\s*\{\s*animation:\s*copy-email-icon-decode 180ms/,
  );
  assert.match(
    contactSource,
    /@media \(prefers-reduced-motion: reduce\)[\s\S]*\[data-contact-social-link\]\s+svg/,
  );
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
    assert.match(html, /href="\/AstroPortfolio\/favicon\.svg"/);
    assert.match(html, /href="\/AstroPortfolio\/favicon\.ico"/);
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
