export type Project = {
  title: string;
  description: string;
  problem?: string;
  solution?: string;
  result?: string;
  tech: string[];
  status?: string;
  href?: string;
  repository?: string;
  links?: {
    label: string;
    href: string;
  }[];
};

export type ProjectLocale = "es" | "en";

export type ProjectCollection = {
  featured: Project[];
  inDevelopment: Project[];
  academic: Project[];
  personal: Project[];
};

export const localizedProjects: Record<ProjectLocale, ProjectCollection> = {
  es: {
    featured: [
      {
        title: "Automatización de indicadores del SISBÉN",
        description:
          "Scripts en Python para convertir históricos de solicitudes en indicadores útiles para el seguimiento mensual.",
        problem:
          "La aplicación oficial del DNP administraba solicitudes, pero no mostraba los tiempos de respuesta, los pendientes, los rechazos ni la evolución de la gestión.",
        solution:
          "Procesé los datos históricos con scripts en Python para medir tiempos por etapa, detectar causas de rechazo y ordenar el seguimiento operativo.",
        result:
          "Ayudó a monitorear mejor los pendientes mensuales y a mantener un control más claro y preciso del proceso, sin depender únicamente de la revisión manual.",
        tech: ["Python", "Pandas", "OpenPyXL", "Jinja2", "Matplotlib", "Excel"],
        status: "Funcional / En evolución",
      },
      {
        title: "Envío de mensajes por WhatsApp",
        description:
          "Automatización en Python para enviar mensajes por WhatsApp Web y filtrar contactos según la necesidad operativa.",
        problem:
          "Había que contactar a cerca de 400 personas para depurar errores del SISBÉN sin presupuesto para una plataforma de pago ni tiempo para llamadas individuales.",
        solution:
          "Construí una automatización para WhatsApp Web que envía mensajes a números específicos sin guardarlos como contactos y filtra por tipo de verificación, vereda (localidad rural) o grupo del SISBÉN.",
        result:
          "Ahorra trabajo manual y sigue apoyando la depuración de datos casi todas las semanas, aunque requiere mantenimiento cuando cambia WhatsApp Web.",
        tech: ["Python", "Selenium", "PyAutoGUI", "Pandas", "OpenPyXL", "Flask", "BeautifulSoup"],
        status: "Funcional / Mantenimiento",
      },
      {
        title: "Newmann — agente personal de notas",
        description:
          "Agente personal de notas basado en OpenClaw, autoalojado en un teléfono Android con Termux y accesible desde Telegram.",
        problem:
          "Quería interactuar con mi agente de notas desde Telegram usando un teléfono Android como host.",
        solution:
          "Instalé OpenClaw en Termux y conecté Newmann con Telegram para interactuar con el agente desde el chat.",
        result:
          "Newmann se ejecuta en el teléfono Android y puede recibir interacciones a través de Telegram.",
        tech: ["OpenClaw", "Termux", "Android", "Telegram"],
        status: "Proyecto personal / Android",
      },
    ],
    inDevelopment: [
      {
        title: "Panel de control del portafolio de inversión",
        description:
          "Panel de control en Django para reemplazar el control manual en Excel por una vista segmentada del portafolio de inversión compartido.",
        problem:
          "La app del bróker no segmentaba la información como se necesitaba y llevar movimientos, precios, dividendos y participaciones en Excel ya era ineficiente.",
        solution:
          "Estoy construyendo un panel de control en Django donde cada participante puede ver solo su parte, mientras el sistema organiza movimientos, usuarios y la lectura de extractos PDF.",
        result:
          "Aunque sigue en construcción, ya orienta la transición desde un control manual disperso hacia una plataforma más clara para revisar información y validar cuentas.",
        tech: ["Django", "PostgreSQL", "HTMX", "Tailwind CSS", "Celery", "Redis", "Chart.js"],
        status: "Beta / En desarrollo",
      },
    ],
    academic: [
      {
        title: "LogiExpress",
        description:
          "Proyecto universitario que compara BFS, DFS y Dijkstra sobre una red logística simulada.",
        problem:
          "Comparar cómo los algoritmos de búsqueda y de costo encuentran rutas en un grafo.",
        solution:
          "Implementé una demostración de rutas con ubicaciones y pesos ficticios, y servicios HTTP para calcular y comparar resultados.",
        result:
          "Permite visualizar rutas, orden de visita y costo abstracto sin representar una red logística real.",
        tech: ["Python", "FastAPI", "React", "BFS", "DFS", "Dijkstra"],
        status: "Universitario / Simulación",
      },
      {
        title: "Simulador de estacionamiento inteligente",
        description:
          "Simulador académico de concurrencia para coordinar solicitudes de vehículos, capacidad y recursos compartidos.",
        problem:
          "Representar solicitudes simultáneas sin asignar un hilo por vehículo ni permitir que la interfaz gestione los recursos.",
        solution:
          "Un proceso de motor coordina el estado mediante colas de multiprocessing e IPC validado; la interfaz Tkinter consume eventos.",
        result:
          "Visualiza capacidad, espera, ocupación, liberación y resultados por solicitud.",
        tech: ["Python", "Tkinter", "multiprocessing", "IPC"],
        status: "Universitario / Concurrencia",
      },
    ],
    personal: [
      {
        title: "AstroPortfolio — Portafolio personal",
        description:
          "Portafolio web bilingüe desarrollado con Astro para documentar proyectos, presentar soluciones técnicas y consolidar mi identidad profesional.",
        problem:
          "Necesitaba un espacio propio para presentar mis proyectos de desarrollo, explicar los problemas que resuelven y centralizar mi presencia profesional.",
        solution:
          "Construí un sitio estático bilingüe con componentes reutilizables, contenido centralizado, transiciones de navegación, pruebas automatizadas y despliegue mediante GitHub Actions.",
        result:
          "Un portafolio publicado en GitHub Pages, con una estructura modular que facilita incorporar nuevos proyectos y mantener la coherencia entre idiomas.",
        tech: [
          "Astro",
          "TypeScript",
          "JavaScript",
          "Tailwind CSS",
          "Node.js",
          "GitHub Actions",
          "GitHub Pages",
          "OpenSpec",
        ],
        status: "Publicado / En evolución",
        repository: "https://github.com/Edwd3v/AstroPortfolio",
      },
    ],
  },
  en: {
    featured: [
      {
        title: "SISBÉN Indicators Automation",
        description:
          "Python scripts that turn request history into useful indicators for monthly operational follow-up.",
        problem:
          "The official DNP application managed requests, but it did not show response times, pending work, rejections, or process evolution.",
        solution:
          "I processed historical request data with Python scripts to measure stage-by-stage times, surface rejection causes, and organize operational follow-up.",
        result:
          "It helped monitor monthly pending work more clearly and sustain tighter control without relying only on manual review.",
        tech: ["Python", "Pandas", "OpenPyXL", "Jinja2", "Matplotlib", "Excel"],
        status: "Functional / Evolving",
      },
      {
        title: "WhatsApp Message Automation",
        description:
          "Python automation for sending WhatsApp Web messages and filtering contacts by the operational need.",
        problem:
          "I needed to contact around 400 people to clean SISBÉN data errors without budget for a paid platform or time for one-by-one calls.",
        solution:
          "I built a WhatsApp Web automation that sends to specific numbers, even unsaved ones, and filters lists by verification type, rural area, or SISBÉN group.",
        result:
          "It saves manual work and still helps almost every week to move data cleanup forward, although it needs maintenance when WhatsApp Web changes.",
        tech: ["Python", "Selenium", "PyAutoGUI", "Pandas", "OpenPyXL", "Flask", "BeautifulSoup"],
        status: "Functional / Maintenance",
      },
      {
        title: "Newmann — Personal Notes Agent",
        description:
          "Personal notes agent based on OpenClaw, self-hosted on an Android phone with Termux and accessible through Telegram.",
        problem:
          "I wanted to interact with my notes agent through Telegram using an Android phone as its host.",
        solution:
          "I installed OpenClaw in Termux and connected Newmann to Telegram so I can interact with the agent through chat.",
        result:
          "Newmann runs on the Android phone and can receive interactions through Telegram.",
        tech: ["OpenClaw", "Termux", "Android", "Telegram"],
        status: "Personal project / Android",
      },
    ],
    inDevelopment: [
      {
        title: "Investment Portfolio Dashboard",
        description:
          "Django dashboard to replace manual Excel tracking with a segmented view of a shared investment portfolio.",
        problem:
          "The broker app did not segment information the way we needed, and tracking prices, movements, dividends, and ownership in Excel had become inefficient.",
        solution:
          "I am building a Django dashboard where each participant signs in to see only their own data while the system organizes movements, users, and PDF statement parsing.",
        result:
          "It is still under construction, but it is already shaping the move from scattered manual control to a clearer platform for reviewing information and validating accounts.",
        tech: ["Django", "PostgreSQL", "HTMX", "Tailwind CSS", "Celery", "Redis", "Chart.js"],
        status: "Beta / In development",
      },
    ],
    academic: [
      {
        title: "LogiExpress",
        description:
          "University project comparing BFS, DFS, and Dijkstra over a simulated logistics network.",
        problem:
          "Compare how search and cost-based algorithms find routes through a graph.",
        solution:
          "I built a route demonstration with fictional locations and weights, plus HTTP services to calculate and compare results.",
        result:
          "It visualizes routes, visit order, and abstract cost without representing a real logistics network.",
        tech: ["Python", "FastAPI", "React", "BFS", "DFS", "Dijkstra"],
        status: "University / Simulation",
      },
      {
        title: "Smart Parking Simulator",
        description:
          "Academic concurrency simulator for coordinating vehicle requests, capacity, and shared resources.",
        problem:
          "Represent concurrent requests without creating one thread per vehicle or letting the interface manage resources.",
        solution:
          "A simulation process coordinates state through multiprocessing queues and validated IPC; the Tkinter interface consumes events.",
        result:
          "It visualizes capacity, waiting, occupancy, release, and per-request outcomes.",
        tech: ["Python", "Tkinter", "multiprocessing", "IPC"],
        status: "University / Concurrency",
      },
    ],
    personal: [
      {
        title: "AstroPortfolio — Personal Developer Portfolio",
        description:
          "Bilingual developer portfolio built with Astro to document projects, showcase technical solutions, and consolidate my professional identity.",
        problem:
          "I needed a dedicated platform to showcase my software projects, explain the problems they solve, and centralize my professional presence.",
        solution:
          "I built a bilingual static website with reusable components, centralized content, navigation transitions, automated tests, and deployment through GitHub Actions.",
        result:
          "A portfolio published on GitHub Pages with a modular architecture that makes it easier to add projects and maintain consistency across languages.",
        tech: [
          "Astro",
          "TypeScript",
          "JavaScript",
          "Tailwind CSS",
          "Node.js",
          "GitHub Actions",
          "GitHub Pages",
          "OpenSpec",
        ],
        status: "Published / Evolving",
        repository: "https://github.com/Edwd3v/AstroPortfolio",
      },
    ],
  },
};

export const projects: Project[] = [
  ...localizedProjects.es.featured,
  ...localizedProjects.es.inDevelopment,
  ...localizedProjects.es.academic,
  ...localizedProjects.es.personal,
];
