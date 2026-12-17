export type ProjectId =
  | "sisben-indicators"
  | "whatsapp-messaging"
  | "newmann-notes-agent"
  | "investment-portfolio"
  | "logiexpress"
  | "smart-parking-simulator"
  | "astroportfolio";

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  fit?: "cover" | "contain";
  position?: "left";
};

export type Project = {
  id: ProjectId;
  slug: string;
  title: string;
  description: string;
  problem?: string;
  solution?: string;
  result?: string;
  workflow: string[];
  tech: string[];
  status?: string;
  image: ProjectImage;
  catalogCover?: string;
  /** Whether the catalog cover also appears in the detail gallery (default: true). */
  includeCatalogCoverInGallery?: boolean;
  /** Additional detail-page slides besides the primary image. */
  gallery?: ProjectImage[];
  href?: string;
  repository?: string;
  links?: {
    label: string;
    href: string;
    icon?: "github" | "youtube";
  }[];
};

export type ProjectLocale = "es" | "en";

export type ProjectCollection = {
  featured: Project[];
  inDevelopment: Project[];
  academic: Project[];
  personal: Project[];
};

export function getProjectCatalogImage(
  project: Project,
  locale: ProjectLocale,
): ProjectImage {
  if (!project.catalogCover) {
    return project.image;
  }

  return {
    src: project.catalogCover,
    alt:
      locale === "es"
        ? `Portada del proyecto: ${project.title}`
        : `Project cover: ${project.title}`,
    caption:
      locale === "es"
        ? "Portada utilizada en el catálogo de proyectos."
        : "Cover image used in the project catalog.",
    fit: "cover",
  };
}

export function getProjectsForLocale(locale: ProjectLocale): Project[] {
  const collection = localizedProjects[locale];

  return [
    ...collection.featured,
    ...collection.inDevelopment,
    ...collection.academic,
    ...collection.personal,
  ];
}

export function getProjectDetailPaths(locale: ProjectLocale) {
  const alternateLocale: ProjectLocale = locale === "es" ? "en" : "es";
  const alternateProjects = getProjectsForLocale(alternateLocale);

  return getProjectsForLocale(locale).map((project) => {
    const alternateProject = alternateProjects.find(
      (candidate) => candidate.id === project.id,
    );

    if (!alternateProject) {
      throw new Error(`Missing ${alternateLocale} project for ${project.id}.`);
    }

    const localizedSlugs =
      locale === "es"
        ? { es: project.slug, en: alternateProject.slug }
        : { es: alternateProject.slug, en: project.slug };

    return {
      params: { slug: project.slug },
      props: { locale, project, localizedSlugs },
    };
  });
}

export const localizedProjects: Record<ProjectLocale, ProjectCollection> = {
  es: {
    featured: [
      {
        id: "sisben-indicators",
        slug: "indicadores-sisben",
        title: "Generador de informes de gestión",
        description:
          "Herramienta en Python que convierte archivos preparados de SISBENAPP en informes de gestión periódicos con indicadores, gráficas y salida en PDF.",
        problem:
          "Los datos exportados de SISBENAPP requieren organización y limpieza antes de poder analizar la gestión y comparar períodos.",
        solution:
          "El programa detecta el lote de datos más reciente, permite elegir el tipo y período —mensual, bimestral, trimestral, semestral o anual— y genera un informe con métricas y gráficas.",
        result:
          "Produce un PDF para revisar el estado de las solicitudes, los tiempos de respuesta, los pendientes y la distribución territorial, además de exportar una tabla maestra a Excel.",
        workflow: [
          "Organizo y limpio los archivos exportados de SISBENAPP para que puedan procesarse.",
          "Elijo el tipo de informe y el período que quiero revisar.",
          "El programa procesa el lote más reciente, genera métricas y gráficas, y entrega el informe en PDF.",
        ],
        tech: ["Python", "Pandas", "OpenPyXL", "Jinja2", "Matplotlib", "Excel"],
        status: "Funcional / En evolución",
        image: {
          src: "projects/sisben-management-report.png",
          alt: "Tablero ejecutivo de un informe de gestión SISBÉN para el segundo semestre de 2026, con indicadores agregados.",
          caption: "Extracto del informe de gestión SISBÉN — S2 2026.",
          fit: "contain",
        },
        catalogCover: "projects/sisben-report-cover.svg",
        gallery: [
          {
            src: "projects/sisben-approved-requests.png",
            alt: "Gráfica de barras que compara solicitudes aprobadas locales y foráneas en tres semestres; S2 2026 suma 207 solicitudes.",
            caption: "Distribución de solicitudes aprobadas por período.",
            fit: "contain",
          },
          {
            src: "projects/sisben-response-times.png",
            alt: "Gráfica de tendencia del tiempo promedio de respuesta, desde 12 días en S1 2025 hasta 26 días en S2 2026.",
            caption: "Tendencia del tiempo promedio de respuesta.",
            fit: "contain",
          },
          {
            src: "projects/sisben-pending-backlog.png",
            alt: "Gráfica agregada del rezago al cierre de S2 2026: 33 solicitudes pendientes superan los 31 días y la permanencia promedio es de 92,1 días.",
            caption: "Antigüedad de las solicitudes pendientes — S2 2026.",
            fit: "contain",
          },
          {
            src: "projects/sisben-terminal-input-checks.png",
            alt: "Terminal del generador que muestra la validación de archivos de entrada y las opciones de tipo de informe.",
            caption: "Validación de archivos y selección del tipo de informe.",
            fit: "contain",
          },
          {
            src: "projects/sisben-terminal-period-selection.png",
            alt: "Terminal con las opciones para seleccionar el período semestral de un informe.",
            caption: "Selección del período del informe.",
            fit: "contain",
          },
          {
            src: "projects/sisben-terminal-report-generation.png",
            alt: "Salida de terminal que confirma la generación de un informe PDF de 21 páginas; se ocultaron las rutas locales.",
            caption: "Generación del informe y confirmación del resultado.",
            fit: "cover",
            position: "left",
          },
        ],
      },
      {
        id: "whatsapp-messaging",
        slug: "envio-mensajes-whatsapp",
        title: "Convocatorias segmentadas por WhatsApp",
        description:
          "Automatización en Python para segmentar mensajes de actualización por tipo de verificación y vereda, revisar destinatarios y enviarlos desde WhatsApp Web.",
        problem:
          "Contactar a cada persona por separado era ineficiente, y una convocatoria sin segmentar podía concentrar solicitudes en la oficina y dificultar la planeación de visitas.",
        solution:
          "Desde la terminal se filtran los registros por tipo de verificación y vereda. El operador revisa los destinatarios y confirma antes de que el script abra WhatsApp Web y envíe los mensajes.",
        result:
          "Facilita organizar las convocatorias por zona y registra los resultados del envío. Como depende de la interfaz de WhatsApp Web, requiere mantenimiento cuando esta cambia; se evalúa evolucionarlo hacia una integración por API.",
        workflow: [
          "Filtro los registros por tipo de verificación y vereda para organizar las convocatorias y las visitas.",
          "Reviso en la terminal quiénes recibirán el mensaje y confirmo el envío.",
          "Inicio sesión en WhatsApp Web y el script envía los mensajes; los logs permiten revisar resultados y fallos.",
        ],
        tech: ["Python", "Selenium", "PyAutoGUI", "Pandas", "OpenPyXL", "Flask", "BeautifulSoup"],
        status: "Funcional / Mantenimiento",
        image: {
          src: "projects/whatsapp-outreach-01-menu.png",
          alt: "Menú de la terminal con opciones para casos en verificación, personas sin encuesta del SISBÉN y personas sin afiliación a una EPS.",
          caption: "Menú para seleccionar el flujo de convocatoria.",
          fit: "contain",
        },
        catalogCover: "projects/whatsapp-outreach-cover.svg",
        includeCatalogCoverInGallery: false,
        gallery: [
          {
            src: "projects/whatsapp-outreach-02-localities.png",
            alt: "Terminal que muestra las veredas disponibles para filtrar una convocatoria.",
            caption: "Veredas disponibles para segmentar.",
            fit: "contain",
          },
          {
            src: "projects/whatsapp-outreach-03-locality-selection.png",
            alt: "Terminal con más veredas disponibles y la solicitud de sus códigos.",
            caption: "Selección de veredas para la convocatoria.",
            fit: "contain",
          },
          {
            src: "projects/whatsapp-outreach-04-locality-filter.png",
            alt: "Terminal que confirma los códigos de vereda y pregunta si se aplicará un filtro por tipo de verificación.",
            caption: "Confirmación del filtro territorial.",
            fit: "contain",
          },
          {
            src: "projects/whatsapp-outreach-05-verification-types.png",
            alt: "Terminal con los tipos de verificación disponibles para refinar la convocatoria.",
            caption: "Tipos de verificación disponibles.",
            fit: "contain",
          },
          {
            src: "projects/whatsapp-outreach-06-recipient-preview.png",
            alt: "Tabla de destinatarios segmentados; los campos de nombre solo conservan el primer nombre.",
            caption: "Vista previa segmentada; se ocultan documentos, teléfonos, edades, segundos nombres y apellidos.",
            fit: "contain",
          },
          {
            src: "projects/whatsapp-outreach-07-no-survey.png",
            alt: "Vista previa filtrada de destinatarios sin encuesta; los campos de nombre solo conservan el primer nombre.",
            caption: "Vista previa sin encuesta; los documentos, teléfonos y apellidos están censurados.",
            fit: "contain",
          },
          {
            src: "projects/whatsapp-outreach-08-no-eps.png",
            alt: "Vista previa filtrada de destinatarios sin afiliación a una EPS; los campos de nombre solo conservan el primer nombre.",
            caption: "Vista previa sin afiliación a una EPS; los documentos, teléfonos y apellidos están censurados.",
            fit: "contain",
          },
        ],
      },
      {
        id: "newmann-notes-agent",
        slug: "newmann",
        title: "Agente personal de notas",
        description:
          "Agente personal de notas basado en OpenClaw, autoalojado en un teléfono Android con Termux y accesible desde Telegram.",
        problem:
          "Quería interactuar con mi agente de notas desde Telegram usando un teléfono Android como host.",
        solution:
          "Instalé OpenClaw en Termux y conecté Newmann con Telegram para interactuar con el agente desde el chat.",
        result:
          "Newmann se ejecuta en el teléfono Android y puede recibir interacciones a través de Telegram.",
        workflow: [
          "Telegram funciona como canal para interactuar con el agente de notas.",
          "OpenClaw recibe y procesa las interacciones del chat.",
          "El agente se ejecuta en Android mediante Termux.",
        ],
        tech: ["OpenClaw", "Termux", "Android", "Telegram"],
        status: "Proyecto personal / Android",
        image: {
          src: "projects/newmann-notes-01-chat.jpeg",
          alt: "Chat de Telegram con Newmann: inicio de una sesión y respuesta sobre notas de un video.",
          caption: "Inicio de sesión y consulta de notas desde Telegram.",
          fit: "contain",
        },
        catalogCover: "projects/newmann-notes-cover.svg",
        includeCatalogCoverInGallery: false,
        gallery: [
          {
            src: "projects/newmann-notes-02-video.jpeg",
            alt: "Respuesta de Newmann en Telegram con resumen de notas y vista previa del video mencionado.",
            caption: "Respuesta contextual y vista previa del video mencionado.",
            fit: "contain",
          },
          {
            src: "projects/newmann-notes-03-sync.jpeg",
            alt: "Chat de Telegram donde Newmann informa sobre versiones de notas en conflicto de sincronización.",
            caption: "Revisión de notas y versiones en conflicto.",
            fit: "contain",
          },
          {
            src: "projects/newmann-notes-04-explanation.jpeg",
            alt: "Respuesta de Newmann en Telegram que explica las copias de conflicto de sincronización.",
            caption: "Explicación del estado de sincronización de las notas.",
            fit: "contain",
          },
        ],
      },
    ],
    inDevelopment: [
      {
        id: "investment-portfolio",
        slug: "panel-portafolio-inversion",
        title: "Panel de control del portafolio de inversión",
        description:
          "Aplicación Django en desarrollo para organizar inversiones personales por objetivo y registrar asignaciones correspondientes a distintos inversionistas.",
        problem:
          "Trii no permite hacer seguimiento a las inversiones según el objetivo del ahorro, y separar ese seguimiento de las participaciones de otras personas requiere un control adicional.",
        solution:
          "El panel registra movimientos y los organiza por inversionista y por bolsillos asociados a objetivos, con resúmenes de posiciones y valorización.",
        result:
          "Centraliza el seguimiento de objetivos personales y distintas participaciones en una herramienta propia que continúa en desarrollo.",
        workflow: [
          "Registro los movimientos de inversión para mantener un historial centralizado.",
          "Los asigno a objetivos personales mediante bolsillos y a inversionistas distintos cuando corresponde.",
          "Consulto resúmenes de posición y valorización para seguir por separado cada objetivo y asignación.",
        ],
        tech: ["Django", "PostgreSQL", "HTMX", "Tailwind CSS", "Celery", "Redis", "Chart.js"],
        status: "Beta / En desarrollo",
        image: {
          src: "projects/investment-portfolio-01.png",
          alt: "Panel administrativo de inversiones con indicadores y cifras ficticias.",
          caption: "Resumen administrativo recreado con datos ficticios.",
          fit: "contain",
        },
        catalogCover: "projects/investment-portfolio-cover.svg",
        includeCatalogCoverInGallery: false,
        gallery: [
          {
            src: "projects/investment-portfolio-02.png",
            alt: "Selector de reportes, gráfico de actividad y composición por activo con datos ficticios.",
            caption: "Reportes y composición de la cartera con datos ficticios.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-03.png",
            alt: "Gráfico de actividad y distribución de activos simulados.",
            caption: "Actividad de inversión y distribución simuladas.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-04.png",
            alt: "Valorización por participantes ficticios y movimientos de ejemplo.",
            caption: "Valorización y movimientos con nombres y cifras ficticias.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-05.png",
            alt: "Resumen de posiciones abiertas y cerradas con valores ficticios.",
            caption: "Resumen por activo con posiciones de ejemplo.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-06.png",
            alt: "Tabla de activos cerrados y resultados simulados.",
            caption: "Resultados de posiciones cerradas simuladas.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-07.png",
            alt: "Selector de inversionista con un nombre ficticio.",
            caption: "Selección de vista individual con un participante ficticio.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-08.png",
            alt: "Panel individual de un inversionista ficticio con cifras inventadas.",
            caption: "Vista individual recreada con información ficticia.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-09.png",
            alt: "Reporte mensual y posiciones por activo con cifras simuladas.",
            caption: "Reporte y posiciones individuales con datos ficticios.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-10.png",
            alt: "Listado de movimientos con códigos, fechas y valores de ejemplo.",
            caption: "Historial de movimientos completamente ficticio.",
            fit: "contain",
          },
        ],
      },
    ],
    academic: [
      {
        id: "logiexpress",
        slug: "logiexpress",
        title: "LogiExpress",
        description:
          "Proyecto universitario que compara BFS, DFS y Dijkstra sobre una red logística simulada.",
        problem:
          "Comparar cómo los algoritmos de búsqueda y de costo encuentran rutas en un grafo.",
        solution:
          "Implementé una demostración de rutas con ubicaciones y pesos ficticios, y servicios HTTP para calcular y comparar resultados.",
        result:
          "Permite visualizar rutas, orden de visita y costo abstracto sin representar una red logística real.",
        workflow: [
          "El simulador construye un grafo con ubicaciones y pesos ficticios.",
          "Servicios HTTP ejecutan BFS, DFS y Dijkstra sobre la misma red.",
          "La interfaz compara rutas, orden de visita y costo abstracto.",
        ],
        tech: ["Python", "FastAPI", "React", "BFS", "DFS", "Dijkstra"],
        status: "Universitario / Simulación",
        repository: "https://github.com/Edwd3v/logiexpress",
        image: {
          src: "projects/logiexpress-01-planner.png",
          alt: "Planificador de rutas LogiExpress con el resumen de la red logística simulada.",
          caption: "Planificador de rutas y resumen del grafo simulado.",
          fit: "contain",
        },
        catalogCover: "projects/logiexpress-cover.png",
        includeCatalogCoverInGallery: false,
        gallery: [
          {
            src: "projects/logiexpress-02-graph.png",
            alt: "Grafo de distribución ficticio con origen, destino y algoritmo Dijkstra seleccionados.",
            caption: "Grafo y controles para configurar el análisis de rutas.",
            fit: "contain",
          },
          {
            src: "projects/logiexpress-03-route.png",
            alt: "Ruta de menor costo resaltada sobre el grafo logístico simulado.",
            caption: "Ruta calculada y resaltada en el grafo.",
            fit: "contain",
          },
          {
            src: "projects/logiexpress-04-result.png",
            alt: "Resultado de Dijkstra con el costo abstracto, los saltos y el recorrido encontrado.",
            caption: "Resultado detallado del recorrido de menor costo.",
            fit: "contain",
          },
          {
            src: "projects/logiexpress-05-comparison.png",
            alt: "Comparación de BFS, DFS y Dijkstra con costos abstractos y cantidad de saltos.",
            caption: "Comparación de resultados entre los tres algoritmos.",
            fit: "contain",
          },
          {
            src: "projects/logiexpress-06-analysis.png",
            alt: "Análisis dinámico de Dijkstra y explicación académica de los resultados.",
            caption: "Interpretación académica de las rutas calculadas.",
            fit: "contain",
          },
        ],
        links: [
          {
            label: "Ver video explicativo en YouTube",
            href: "https://www.youtube.com/watch?v=ZCQAbfALaRQ",
            icon: "youtube",
          },
        ],
      },
      {
        id: "smart-parking-simulator",
        slug: "simulador-estacionamiento",
        title: "Simulador de estacionamiento inteligente",
        description:
          "Simulador académico de concurrencia para coordinar solicitudes de vehículos, capacidad y recursos compartidos.",
        problem:
          "Representar solicitudes simultáneas sin asignar un hilo por vehículo ni permitir que la interfaz gestione los recursos.",
        solution:
          "Un proceso de motor coordina el estado mediante colas de multiprocessing e IPC validado; la interfaz Tkinter consume eventos.",
        result:
          "Visualiza capacidad, espera, ocupación, liberación y resultados por solicitud.",
        workflow: [
          "El motor recibe solicitudes y coordina la capacidad disponible.",
          "Procesos y colas de multiprocessing intercambian eventos mediante IPC validado.",
          "La interfaz Tkinter consume los eventos y muestra espera, ocupación y liberación.",
        ],
        tech: ["Python", "Tkinter", "multiprocessing", "IPC"],
        status: "Universitario / Concurrencia",
        repository: "https://github.com/miguelbel00/smart-parking-simulator",
        image: {
          src: "projects/smart-parking.svg",
          alt: "Ilustración conceptual de espacios de estacionamiento y solicitudes simuladas, sin placas ni datos reales.",
          caption: "Visual conceptual de una simulación; no muestra vehículos ni datos reales.",
        },
        catalogCover: "projects/smart-parking-cover.svg",
        gallery: [
          {
            src: "projects/smart-parking-01.png",
            alt: "Panel principal del simulador con seis espacios disponibles y ninguna solicitud pendiente.",
            caption: "Vista inicial de la simulación, con seis espacios disponibles.",
            fit: "contain",
          },
          {
            src: "projects/smart-parking-02.png",
            alt: "Tabla de seguimiento con nueve solicitudes en estados de ingreso, espera y creación.",
            caption: "Seguimiento del ciclo de vida de nueve solicitudes de vehículos.",
            fit: "contain",
          },
          {
            src: "projects/smart-parking-03.png",
            alt: "Panel de telemetría del escenario 3 con solicitudes generadas y aceptadas, capacidad, ocupación y métricas de espera.",
            caption: "Indicadores de ejecución, capacidad y rendimiento del escenario 3.",
            fit: "contain",
          },
          {
            src: "projects/smart-parking-04.png",
            alt: "Simulación activa con cuatro espacios ocupados, dos disponibles y ocho solicitudes pendientes.",
            caption: "Ocupación actual y cola FIFO durante el procesamiento de solicitudes.",
            fit: "contain",
          },
          {
            src: "projects/smart-parking-05.png",
            alt: "Registro cronológico de eventos que muestra solicitudes creadas, vehículos en espera, entradas y salidas.",
            caption: "Secuencia temporal de eventos del ciclo de vida de los vehículos.",
            fit: "contain",
          },
        ],
        links: [
          {
            label: "Ver video explicativo en YouTube",
            href: "https://www.youtube.com/watch?v=R58AUI7AD0k&t=2s",
            icon: "youtube",
          },
        ],
      },
    ],
    personal: [
      {
        id: "astroportfolio",
        slug: "astroportfolio",
        title: "Portafolio personal",
        description:
          "Portafolio web bilingüe desarrollado con Astro para documentar proyectos, presentar soluciones técnicas y consolidar mi identidad profesional.",
        problem:
          "Necesitaba un espacio propio para presentar mis proyectos de desarrollo, explicar los problemas que resuelven y centralizar mi presencia profesional.",
        solution:
          "Construí un sitio estático bilingüe con componentes reutilizables, contenido centralizado, transiciones de navegación, pruebas automatizadas y despliegue mediante GitHub Actions.",
        result:
          "Un portafolio publicado en GitHub Pages, con una estructura modular que facilita incorporar nuevos proyectos y mantener la coherencia entre idiomas.",
        workflow: [
          "Astro genera páginas estáticas en español e inglés a partir de contenido centralizado.",
          "Componentes reutilizables mantienen una estructura coherente entre las secciones.",
          "Pruebas automatizadas validan el sitio antes del despliegue en GitHub Pages.",
        ],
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
        image: {
          src: "projects/astroportfolio.svg",
          alt: "Ilustración conceptual de un portafolio web bilingüe con secciones de proyectos, sin representar una captura exacta.",
          caption: "Visual conceptual; no es una captura de la interfaz publicada.",
        },
        catalogCover: "projects/astroportfolio-cover.png",
        gallery: [
          {
            src: "projects/astroportfolio-locales.svg",
            alt: "Composición conceptual de las versiones en español e inglés del portafolio, no una captura del sitio.",
            caption: "Vista provisional de la estructura bilingüe; no representa una captura real.",
          },
        ],
        repository: "https://github.com/Edwd3v/AstroPortfolio",
      },
    ],
  },
  en: {
    featured: [
      {
        id: "sisben-indicators",
        slug: "sisben-indicators",
        title: "Management Report Generator",
        description:
          "Python tool that turns prepared SISBENAPP files into periodic management reports with metrics, charts, and PDF output.",
        problem:
          "SISBENAPP exports need to be organized and cleaned before management activity can be analyzed and compared across periods.",
        solution:
          "The program selects the latest available data batch, lets the operator choose a reporting period—monthly, bimonthly, quarterly, semiannual, or annual—and generates a report with metrics and charts.",
        result:
          "Produces a PDF for reviewing request status, response times, pending cases, and geographic distribution, plus a master Excel export.",
        workflow: [
          "I organize and clean the files exported from SISBENAPP so the program can process them.",
          "I select the report type and period I want to review.",
          "The program processes the latest batch, calculates metrics, creates charts, and produces a PDF report.",
        ],
        tech: ["Python", "Pandas", "OpenPyXL", "Jinja2", "Matplotlib", "Excel"],
        status: "Functional / Evolving",
        image: {
          src: "projects/sisben-management-report.png",
          alt: "Executive dashboard from a SISBÉN management report for the second half of 2026, showing aggregated indicators.",
          caption: "Excerpt from the SISBÉN management report — H2 2026.",
          fit: "contain",
        },
        catalogCover: "projects/sisben-report-cover.svg",
        gallery: [
          {
            src: "projects/sisben-approved-requests.png",
            alt: "Bar chart comparing locally handled and external approved requests across three semesters; S2 2026 totals 207 requests.",
            caption: "Approved requests by reporting period.",
            fit: "contain",
          },
          {
            src: "projects/sisben-response-times.png",
            alt: "Line chart of average response time, rising from 12 days in S1 2025 to 26 days in S2 2026.",
            caption: "Average response-time trend.",
            fit: "contain",
          },
          {
            src: "projects/sisben-pending-backlog.png",
            alt: "Aggregated S2 2026 backlog chart: 33 pending requests exceed 31 days, with an average age of 92.1 days.",
            caption: "Age of pending requests — S2 2026.",
            fit: "contain",
          },
          {
            src: "projects/sisben-terminal-input-checks.png",
            alt: "Generator terminal showing input-file checks and report-type options.",
            caption: "Input-file checks and report-type selection.",
            fit: "contain",
          },
          {
            src: "projects/sisben-terminal-period-selection.png",
            alt: "Terminal showing options for selecting a semester for the management report.",
            caption: "Selecting the report period.",
            fit: "contain",
          },
          {
            src: "projects/sisben-terminal-report-generation.png",
            alt: "Terminal output confirming a 21-page PDF report was generated; local paths have been removed.",
            caption: "Report generation and completion confirmation.",
            fit: "cover",
            position: "left",
          },
        ],
      },
      {
        id: "whatsapp-messaging",
        slug: "whatsapp-automation",
        title: "Segmented WhatsApp Outreach",
        description:
          "Python automation to segment information-update outreach by verification type and rural locality, preview recipients, and send messages through WhatsApp Web.",
        problem:
          "One-to-one outreach was inefficient, while unsegmented invitations could concentrate requests at the office and complicate field-visit planning.",
        solution:
          "The terminal workflow filters records by verification type and locality. The operator reviews recipients and confirms before the script opens WhatsApp Web and sends messages.",
        result:
          "Supports organizing outreach by area and records sending outcomes. Because it relies on WhatsApp Web's interface, it needs maintenance when that interface changes; an API-based evolution is being evaluated.",
        workflow: [
          "I filter records by verification type and locality to organize outreach and visits.",
          "I review the recipient list in the terminal and confirm before sending.",
          "I sign in to WhatsApp Web; the script sends the messages, and logs support follow-up of outcomes and failures.",
        ],
        tech: ["Python", "Selenium", "PyAutoGUI", "Pandas", "OpenPyXL", "Flask", "BeautifulSoup"],
        status: "Functional / Maintenance",
        image: {
          src: "projects/whatsapp-outreach-01-menu.png",
          alt: "Terminal menu listing options for cases under verification, people without a SISBÉN survey, and people without EPS affiliation.",
          caption: "Menu for choosing an outreach workflow.",
          fit: "contain",
        },
        catalogCover: "projects/whatsapp-outreach-cover.svg",
        includeCatalogCoverInGallery: false,
        gallery: [
          {
            src: "projects/whatsapp-outreach-02-localities.png",
            alt: "Terminal listing localities available for filtering an outreach segment.",
            caption: "Localities available for segmentation.",
            fit: "contain",
          },
          {
            src: "projects/whatsapp-outreach-03-locality-selection.png",
            alt: "Terminal showing additional localities and prompting for their codes.",
            caption: "Selecting localities for the outreach segment.",
            fit: "contain",
          },
          {
            src: "projects/whatsapp-outreach-04-locality-filter.png",
            alt: "Terminal confirming locality codes and asking whether to filter by verification type.",
            caption: "Confirming the locality filter.",
            fit: "contain",
          },
          {
            src: "projects/whatsapp-outreach-05-verification-types.png",
            alt: "Terminal listing verification types available to refine the outreach segment.",
            caption: "Available verification types.",
            fit: "contain",
          },
          {
            src: "projects/whatsapp-outreach-06-recipient-preview.png",
            alt: "Segmented recipient table; name fields retain only first given names.",
            caption: "Segmented preview; documents, phone numbers, ages, additional given names, and surnames are redacted.",
            fit: "contain",
          },
          {
            src: "projects/whatsapp-outreach-07-no-survey.png",
            alt: "Filtered preview of recipients without a survey; name fields retain only first given names.",
            caption: "No-survey preview; documents, phone numbers, and surnames are redacted.",
            fit: "contain",
          },
          {
            src: "projects/whatsapp-outreach-08-no-eps.png",
            alt: "Filtered preview of recipients without EPS affiliation; name fields retain only first given names.",
            caption: "No-EPS preview; documents, phone numbers, and surnames are redacted.",
            fit: "contain",
          },
        ],
      },
      {
        id: "newmann-notes-agent",
        slug: "newmann-notes-agent",
        title: "Personal Notes Agent",
        description:
          "Personal notes agent based on OpenClaw, self-hosted on an Android phone with Termux and accessible through Telegram.",
        problem:
          "I wanted to interact with my notes agent through Telegram using an Android phone as its host.",
        solution:
          "I installed OpenClaw in Termux and connected Newmann to Telegram so I can interact with the agent through chat.",
        result:
          "Newmann runs on the Android phone and can receive interactions through Telegram.",
        workflow: [
          "Telegram is the interaction channel for the notes agent.",
          "OpenClaw receives and processes chat interactions.",
          "The agent runs on Android through Termux.",
        ],
        tech: ["OpenClaw", "Termux", "Android", "Telegram"],
        status: "Personal project / Android",
        image: {
          src: "projects/newmann-notes-01-chat.jpeg",
          alt: "Telegram chat with Newmann starting a session and answering a question about video notes.",
          caption: "Starting a session and asking about notes in Telegram.",
          fit: "contain",
        },
        catalogCover: "projects/newmann-notes-cover.svg",
        includeCatalogCoverInGallery: false,
        gallery: [
          {
            src: "projects/newmann-notes-02-video.jpeg",
            alt: "Newmann's Telegram reply with a note summary and preview of the referenced video.",
            caption: "Contextual reply and preview of the referenced video.",
            fit: "contain",
          },
          {
            src: "projects/newmann-notes-03-sync.jpeg",
            alt: "Telegram chat where Newmann reports conflicting synchronized note versions.",
            caption: "Review of notes with synchronization conflicts.",
            fit: "contain",
          },
          {
            src: "projects/newmann-notes-04-explanation.jpeg",
            alt: "Newmann's Telegram reply explaining synchronization conflict copies.",
            caption: "Explanation of the notes' synchronization state.",
            fit: "contain",
          },
        ],
      },
    ],
    inDevelopment: [
      {
        id: "investment-portfolio",
        slug: "investment-portfolio",
        title: "Investment Portfolio Dashboard",
        description:
          "Django application in development for organizing personal investments by goal and recording allocations across different investors.",
        problem:
          "Trii does not track investments by savings goal, and keeping that view separate from other investors' allocations requires additional record-keeping.",
        solution:
          "The dashboard records transactions and organizes them by investor and goal-based pockets, with position and valuation summaries.",
        result:
          "Brings personal goal tracking and separate investor allocations into one custom tool that is still in development.",
        workflow: [
          "I record investment transactions to keep a centralized history.",
          "I allocate them to personal goal-based pockets and to different investors when needed.",
          "I review position and valuation summaries to track each goal and allocation separately.",
        ],
        tech: ["Django", "PostgreSQL", "HTMX", "Tailwind CSS", "Celery", "Redis", "Chart.js"],
        status: "Beta / In development",
        image: {
          src: "projects/investment-portfolio-01.png",
          alt: "Investment administration dashboard with fictional figures and indicators.",
          caption: "Administrative overview recreated with fictional data.",
          fit: "contain",
        },
        catalogCover: "projects/investment-portfolio-cover.svg",
        includeCatalogCoverInGallery: false,
        gallery: [
          {
            src: "projects/investment-portfolio-02.png",
            alt: "Report selector, activity chart, and asset composition with fictional data.",
            caption: "Reports and portfolio composition with fictional data.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-03.png",
            alt: "Investment activity chart and simulated asset distribution.",
            caption: "Simulated investment activity and distribution.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-04.png",
            alt: "Valuations for fictional investors and example transactions.",
            caption: "Valuations and transactions with fictional names and figures.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-05.png",
            alt: "Open and closed position summary with fictional values.",
            caption: "Asset summary with example positions.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-06.png",
            alt: "Closed asset table and simulated results.",
            caption: "Simulated results for closed positions.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-07.png",
            alt: "Investor selector showing a fictional name.",
            caption: "Individual view selection with a fictional investor.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-08.png",
            alt: "Fictional investor dashboard with invented figures.",
            caption: "Individual dashboard recreated with fictional data.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-09.png",
            alt: "Monthly report and asset positions with simulated figures.",
            caption: "Individual report and positions with fictional data.",
            fit: "contain",
          },
          {
            src: "projects/investment-portfolio-10.png",
            alt: "Transaction list with example codes, dates, and values.",
            caption: "Entirely fictional transaction history.",
            fit: "contain",
          },
        ],
      },
    ],
    academic: [
      {
        id: "logiexpress",
        slug: "logiexpress",
        title: "LogiExpress",
        description:
          "University project comparing BFS, DFS, and Dijkstra over a simulated logistics network.",
        problem:
          "Compare how search and cost-based algorithms find routes through a graph.",
        solution:
          "I built a route demonstration with fictional locations and weights, plus HTTP services to calculate and compare results.",
        result:
          "It visualizes routes, visit order, and abstract cost without representing a real logistics network.",
        workflow: [
          "The simulator builds a graph with fictional locations and weights.",
          "HTTP services run BFS, DFS, and Dijkstra over the same network.",
          "The interface compares routes, visit order, and abstract cost.",
        ],
        tech: ["Python", "FastAPI", "React", "BFS", "DFS", "Dijkstra"],
        status: "University / Simulation",
        repository: "https://github.com/Edwd3v/logiexpress",
        image: {
          src: "projects/logiexpress-01-planner.png",
          alt: "LogiExpress route planner summarizing the simulated logistics network.",
          caption: "Route planner and simulated graph overview.",
          fit: "contain",
        },
        catalogCover: "projects/logiexpress-cover.png",
        includeCatalogCoverInGallery: false,
        gallery: [
          {
            src: "projects/logiexpress-02-graph.png",
            alt: "Fictional distribution graph with the origin, destination, and Dijkstra algorithm selected.",
            caption: "Graph and controls for configuring route analysis.",
            fit: "contain",
          },
          {
            src: "projects/logiexpress-03-route.png",
            alt: "Lowest-cost route highlighted on the simulated logistics graph.",
            caption: "Calculated route highlighted on the graph.",
            fit: "contain",
          },
          {
            src: "projects/logiexpress-04-result.png",
            alt: "Dijkstra result showing abstract cost, number of hops, and the calculated route.",
            caption: "Detailed result of the lowest-cost route.",
            fit: "contain",
          },
          {
            src: "projects/logiexpress-05-comparison.png",
            alt: "BFS, DFS, and Dijkstra compared by abstract cost and number of hops.",
            caption: "Results compared across the three algorithms.",
            fit: "contain",
          },
          {
            src: "projects/logiexpress-06-analysis.png",
            alt: "Dynamic Dijkstra analysis with an academic explanation of the results.",
            caption: "Academic interpretation of the calculated routes.",
            fit: "contain",
          },
        ],
        links: [
          {
            label: "Watch the project overview on YouTube",
            href: "https://www.youtube.com/watch?v=ZCQAbfALaRQ",
            icon: "youtube",
          },
        ],
      },
      {
        id: "smart-parking-simulator",
        slug: "smart-parking-simulator",
        title: "Smart Parking Simulator",
        description:
          "Academic concurrency simulator for coordinating vehicle requests, capacity, and shared resources.",
        problem:
          "Represent concurrent requests without creating one thread per vehicle or letting the interface manage resources.",
        solution:
          "A simulation process coordinates state through multiprocessing queues and validated IPC; the Tkinter interface consumes events.",
        result:
          "It visualizes capacity, waiting, occupancy, release, and per-request outcomes.",
        workflow: [
          "The engine receives requests and coordinates available capacity.",
          "Multiprocessing workers and queues exchange events through validated IPC.",
          "The Tkinter interface consumes events and displays waiting, occupancy, and release.",
        ],
        tech: ["Python", "Tkinter", "multiprocessing", "IPC"],
        status: "University / Concurrency",
        repository: "https://github.com/miguelbel00/smart-parking-simulator",
        image: {
          src: "projects/smart-parking.svg",
          alt: "Conceptual illustration of parking spaces and simulated requests, with no real plates or data.",
          caption: "Conceptual simulation visual; it shows no real vehicles or data.",
        },
        catalogCover: "projects/smart-parking-cover.svg",
        gallery: [
          {
            src: "projects/smart-parking-01.png",
            alt: "Simulator overview showing six available spaces and no pending requests.",
            caption: "Initial simulation view with all six spaces available.",
            fit: "contain",
          },
          {
            src: "projects/smart-parking-02.png",
            alt: "Request tracking table with nine requests across entered, waiting, and created states.",
            caption: "Nine vehicle requests shown across their processing states.",
            fit: "contain",
          },
          {
            src: "projects/smart-parking-03.png",
            alt: "Scenario 3 telemetry panel with generated and accepted requests, capacity, occupancy, and wait metrics.",
            caption: "Execution, capacity, and performance metrics for scenario 3.",
            fit: "contain",
          },
          {
            src: "projects/smart-parking-04.png",
            alt: "Active simulation with four occupied spaces, two available spaces, and eight pending requests.",
            caption: "Current occupancy and FIFO queue while requests are processed.",
            fit: "contain",
          },
          {
            src: "projects/smart-parking-05.png",
            alt: "Chronological event log showing created requests, waiting vehicles, arrivals, and exits.",
            caption: "Timeline of vehicle lifecycle events.",
            fit: "contain",
          },
        ],
        links: [
          {
            label: "Watch the project overview on YouTube",
            href: "https://www.youtube.com/watch?v=R58AUI7AD0k&t=2s",
            icon: "youtube",
          },
        ],
      },
    ],
    personal: [
      {
        id: "astroportfolio",
        slug: "astroportfolio",
        title: "Personal Portfolio",
        description:
          "Bilingual developer portfolio built with Astro to document projects, showcase technical solutions, and consolidate my professional identity.",
        problem:
          "I needed a dedicated platform to showcase my software projects, explain the problems they solve, and centralize my professional presence.",
        solution:
          "I built a bilingual static website with reusable components, centralized content, navigation transitions, automated tests, and deployment through GitHub Actions.",
        result:
          "A portfolio published on GitHub Pages with a modular architecture that makes it easier to add projects and maintain consistency across languages.",
        workflow: [
          "Astro generates static Spanish and English pages from centralized content.",
          "Reusable components keep a consistent structure across site sections.",
          "Automated tests validate the site before deployment to GitHub Pages.",
        ],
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
        image: {
          src: "projects/astroportfolio.svg",
          alt: "Conceptual illustration of a bilingual project portfolio with project sections, not an exact screenshot.",
          caption: "Conceptual visual; it is not a screenshot of the published interface.",
        },
        catalogCover: "projects/astroportfolio-cover.png",
        gallery: [
          {
            src: "projects/astroportfolio-locales.svg",
            alt: "Conceptual composition of the portfolio's Spanish and English versions, not a screenshot of the site.",
            caption: "Provisional view of the bilingual structure; it is not an actual screenshot.",
          },
        ],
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
