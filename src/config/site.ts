export type Locale = "es" | "en";

export type SocialLink = {
  label: "GitHub" | "LinkedIn";
  href: string;
};

export const defaultLocale: Locale = "es";

export const projectCatalogSectionIds = {
  featured: "featured-projects",
  inDevelopment: "in-development",
  academic: "university-projects",
  personal: "personal-projects",
} as const;

const linkedInUrl = "https://www.linkedin.com/in/edwd3v/";

const sharedSocialLinks: ReadonlyArray<SocialLink> = (() => {
  const links: SocialLink[] = [{ label: "GitHub", href: "https://github.com/Edwd3v" }];

  if (linkedInUrl) {
    links.push({ label: "LinkedIn", href: linkedInUrl });
  }

  return links;
})();

export const localizedSite = {
  es: {
    navItems: [
      { href: "#projects", label: "Proyectos" },
      { href: "#about", label: "Sobre mí" },
      { href: "#contact", label: "Contacto" },
    ],
    socialLinks: sharedSocialLinks,
    labels: {
      skipToContent: "Saltar al contenido",
      goHome: "Ir al inicio de Edwd3v",
      mainNavigation: "Navegación principal",
      sectionsNavigation: "Secciones",
      currentLanguage: "Español",
      alternateLanguage: "English",
      alternateLanguagePending: "Inglés pendiente de implementación",
    },
    siteConfig: {
      name: "Edwd3v",
      role: "Estudiante de\nIngeniería de sistemas",
      title: "Edwd3v | Python, Datos y Desarrollo de Software",
      description:
        "Estudiante de Ingeniería de Sistemas enfocado en Python, SQL, análisis de datos, automatización e IA aplicada. Explora mis proyectos de software.",
      locale: "es_CO",
      htmlLang: "es",
      email: "edwd3v@gmail.com",
      identity: {
        shortName: "Edwd3v",
        fullName: "Edwd3v",
        role: "Estudiante de ingeniería de sistemas | Automatización de procesos, análisis de datos y soluciones con Python y SQL",
        location: "Colombia",
        focus: [
          "Automatización de procesos y análisis de datos con Python y SQL",
          "Desarrollo asistido por IA",
          "Bases de datos, Linux, terminal y flujos con Git/GitHub",
        ],
      },
      seo: {
        defaultTitle: "Edwd3v | Python, Datos y Desarrollo de Software",
        titleTemplate: "%s | Edwd3v",
        ogImage: "og-image.png",
        ogImageAlt:
          "Edwd3v: software que simplifica el trabajo, Python, datos y automatización",
      },
      cta: {
        primary: {
          label: "Ver enfoque",
          href: "#about",
        },
        secondary: {
          label: "Contacto",
          href: "#contact",
        },
      },
      hero: {
        eyebrow: "Automatización y datos con Python",
        headline:
          "Construyo herramientas con Python para automatizar procesos y organizar datos.",
        summary:
          "Soy estudiante de ingeniería de sistemas y me enfoco en organizar datos y automatizar procesos operativos con Python, SQL e IA aplicada.",
      },
      projects: {
        title: "Proyectos",
        allProjectsLabel: "Ver todos los proyectos",
        emptyStatus: "En preparación",
        emptyText:
          "Estoy seleccionando proyectos reales que representen mejor mi enfoque técnico. Esta sección quedará lista para publicarlos sin cambiar la estructura del sitio.",
      },
      about: {
        title: "Sobre mí",
        heading:
          "Entender el problema antes de elegir herramientas.",
        intro:
          "Priorizo entender el problema y validar la solución antes de elegir herramientas.",
        principles: [
          {
            icon: "target",
            label: "Problema primero",
            text: "Defino necesidad, usuario y resultado esperado antes de elegir herramientas.",
          },
          {
            icon: "checklist",
            label: "Estructura verificable",
            text: "Busco sistemas con documentación, criterios claros y una forma concreta de validarlos.",
          },
          {
            icon: "spark",
            label: "IA con criterio",
            text: "Uso IA para acelerar y revisar, sin soltar el criterio sobre decisiones técnicas.",
          },
        ],
      },
      contact: {
        title: "Contacto",
        cta:
          "Si necesitas automatizar tareas, organizar datos o convertir un proceso manual en software útil, puedes escribirme.",
        copyEmailLabel: "Copiar correo",
        copiedEmailLabel: "Copiado",
        githubLabel: "Abrir GitHub",
        linkedInLabel: "Abrir LinkedIn",
      },
      footer: {
        tagline: "Construyo con Python, datos e IA.",
      },
    },
    projectCatalog: {
      pageTitle: "Todos los proyectos",
      seoTitle: "Proyectos de Desarrollo de Software | Edwd3v",
      seoDescription:
        "Explora los proyectos de software de Edwd3v y conoce las soluciones, tecnologías y objetivos de cada uno.",
      featuredTitle: "Proyectos destacados",
      inDevelopmentTitle: "En desarrollo",
      academicTitle: "Proyectos universitarios",
      personalTitle: "Proyectos personales",
    },
  },
  en: {
    navItems: [
      { href: "#projects", label: "Projects" },
      { href: "#about", label: "About" },
      { href: "#contact", label: "Contact" },
    ],
    socialLinks: sharedSocialLinks,
    labels: {
      skipToContent: "Skip to content",
      goHome: "Go to Edwd3v home",
      mainNavigation: "Main navigation",
      sectionsNavigation: "Sections",
      currentLanguage: "English",
      alternateLanguage: "Español",
      alternateLanguagePending: "Spanish version",
    },
    siteConfig: {
      name: "Edwd3v",
      role: "Systems Engineering\nStudent",
      title: "Edwd3v | Python, Data & Software Development",
      description:
        "Systems Engineering student focused on Python, SQL, data analysis, workflow automation, and applied AI. Explore my software development projects.",
      locale: "en_US",
      htmlLang: "en",
      email: "edwd3v@gmail.com",
      identity: {
        shortName: "Edwd3v",
        fullName: "Edwd3v",
        role: "Systems Engineering Student | Python, SQL, Data Analysis, and Workflow Automation",
        location: "Colombia",
        focus: [
          "Workflow automation and data analysis with Python and SQL",
          "AI-assisted development",
          "Databases, Linux, terminal workflows, and Git/GitHub",
        ],
      },
      seo: {
        defaultTitle: "Edwd3v | Python, Data & Software Development",
        titleTemplate: "%s | Edwd3v",
        ogImage: "og-image.png",
        ogImageAlt:
          "Edwd3v: software that simplifies work, Python, data, and automation",
      },
      cta: {
        primary: {
          label: "View focus",
          href: "#about",
        },
        secondary: {
          label: "Contact",
          href: "#contact",
        },
      },
      hero: {
        eyebrow: "Automation and data with Python",
        headline:
          "I build Python tools to automate processes and organize data.",
        summary:
          "I am a systems engineering student focused on organizing data and automating operational workflows with Python, SQL, and applied AI.",
      },
      projects: {
        title: "Projects",
        allProjectsLabel: "View all projects",
        emptyStatus: "In progress",
        emptyText:
          "I am selecting real projects that best represent my technical focus. This section is ready to publish them without changing the site structure.",
      },
      about: {
        title: "About",
        heading:
          "Understand the problem before choosing tools.",
        intro:
          "I prioritize understanding the problem and validating the solution before choosing tools.",
        principles: [
          {
            icon: "target",
            label: "Problem first",
            text: "I define the need, user, and expected outcome before choosing tools.",
          },
          {
            icon: "checklist",
            label: "Verifiable structure",
            text: "I aim for systems with documentation, clear criteria, and a concrete way to validate them.",
          },
          {
            icon: "spark",
            label: "AI with judgment",
            text: "I use AI to accelerate and review without giving up ownership of technical decisions.",
          },
        ],
      },
      contact: {
        title: "Contact",
        cta:
          "If you need to automate tasks, organize data, or turn a manual process into useful software, write to me.",
        copyEmailLabel: "Copy email",
        copiedEmailLabel: "Copied",
        githubLabel: "Open GitHub",
        linkedInLabel: "Open LinkedIn",
      },
      footer: {
        tagline: "Built with Python, data, and AI.",
      },
    },
    projectCatalog: {
      pageTitle: "All projects",
      seoTitle: "Software Development Projects | Edwd3v",
      seoDescription:
        "Explore Edwd3v's software projects and learn about the solutions, technologies, and goals behind each one.",
      featuredTitle: "Featured projects",
      inDevelopmentTitle: "In development",
      academicTitle: "University projects",
      personalTitle: "Personal Projects",
    },
  },
} as const;

export type SiteContent = (typeof localizedSite)[Locale];
export type SiteConfig = SiteContent["siteConfig"];

export const navItems = localizedSite[defaultLocale].navItems;
export const socialLinks = localizedSite[defaultLocale].socialLinks;
export const siteConfig = localizedSite[defaultLocale].siteConfig;
