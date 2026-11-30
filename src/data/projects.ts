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
};

export const localizedProjects: Record<ProjectLocale, ProjectCollection> = {
  es: {
    featured: [
      {
        title: "Automatización de Indicadores SISBEN",
        description:
          "Scripts en Python para convertir históricos de solicitudes en indicadores útiles para seguimiento mensual.",
        problem:
          "La aplicación oficial del DNP administraba solicitudes, pero no mostraba tiempos de respuesta, pendientes, rechazos ni evolución de gestión.",
        solution:
          "Procesé los datos históricos con scripts en Python para medir tiempos por etapa, detectar causas de rechazo y ordenar el seguimiento operativo.",
        result:
          "Ayudó a monitorear mejor los pendientes mensuales y a sostener un control más claro y preciso del proceso sin depender solo de revisión manual.",
        tech: ["Python", "Pandas", "OpenPyXL", "Jinja2", "Matplotlib", "Excel"],
        status: "Funcional / En evolución",
      },
      {
        title: "Envío de Mensajes por WhatsApp",
        description:
          "Automatización en Python para enviar mensajes por WhatsApp Web y filtrar contactos según la necesidad operativa.",
        problem:
          "Había que contactar cerca de 400 personas para depurar errores del SISBÉN sin presupuesto para una plataforma paga ni tiempo para llamadas individuales.",
        solution:
          "Construí una automatización sobre WhatsApp Web que envía a números específicos, incluso sin guardar contacto, y filtra por tipo de verificación, vereda o grupo SISBÉN.",
        result:
          "Ahorra trabajo manual y sigue ayudando casi cada semana a mover la depuración de datos, aunque requiere mantenimiento cuando cambia WhatsApp Web.",
        tech: ["Python", "Selenium", "PyAutoGUI", "Pandas", "OpenPyXL", "Flask", "BeautifulSoup"],
        status: "Funcional / Mantenimiento",
      },
      {
        title: "Newmann — Agente personal de notas",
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
        title: "Dashboard de Portafolio de Inversión",
        description:
          "Dashboard en Django para reemplazar control manual en Excel por una vista segmentada del portafolio compartido.",
        problem:
          "La app del bróker no segmentaba la información como se necesitaba y llevar movimientos, precios, dividendos y participaciones en Excel ya era ineficiente.",
        solution:
          "Estoy construyendo un dashboard en Django donde cada participante ve solo su parte, mientras el sistema organiza movimientos, usuarios y lectura de extractos PDF.",
        result:
          "Sigue en construcción, pero ya orienta el paso desde control manual disperso hacia una plataforma más clara para revisar información y validar cuentas.",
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
        title: "Simulador de Parqueadero Inteligente",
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
  },
  en: {
    featured: [
      {
        title: "SISBEN Indicators Automation",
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
  },
};

export const projects: Project[] = [
  ...localizedProjects.es.featured,
  ...localizedProjects.es.inDevelopment,
  ...localizedProjects.es.academic,
];
