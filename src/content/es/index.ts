import type { SiteContent } from "../types";
import { en } from "../en";

/** Contenido en castellano. Misma estructura y mismos hechos que la versión inglesa. */
export const es: SiteContent = {
  profile: {
    name: "David Domínguez Ruiz",
    role: "Físico · Estudiante del Máster en Meteorología",
    intro: [
      "Me gradué en Física en la Universitat Autònoma de Barcelona y ahora curso el Máster en Meteorología en la Universitat de Barcelona.",
      "Me interesa entender el mundo que nos rodea para poder predecirlo mejor: cómo los modelos meteorológicos representan la atmósfera, y cómo encontrar nuevas formas de observar el planeta que permitan análisis y predicciones más precisos.",
      "Fuera de las clases construyo cosas para mí: desde un análisis climático a largo plazo del Vallès Occidental hasta una aplicación para seguir mi entrenamiento y un servidor Linux que funciona en casa.",
      "También hago deporte de todo tipo: empecé con el tenis, después pasé por la gimnasia y el voleibol, y ahora lo combino todo con gimnasio y calistenia. Hacer deporte me parece básico para la salud, tanto física como mental.",
    ],
    location: "Área de Barcelona, Cataluña",
    portrait: en.profile.portrait,
  },

  contact: en.contact,

  interests: [
    "Física y matemática aplicada",
    "Ciencias de la atmósfera",
    "Modelización climática",
    "Predicción numérica del tiempo",
    "Computación científica",
    "Teledetección",
    "Energías renovables",
    "Visualización interactiva de datos",
  ],

  directions: [
    { title: "Modelización atmosférica y NWP", body: "Cómo los modelos numéricos representan la atmósfera y cómo se verifican sus resultados con observaciones." },
    { title: "Datos climáticos y predicción", body: "Series de observación largas, detección de tendencias y la estadística necesaria para afirmar algo defendible sobre el cambio." },
    { title: "Aplicaciones meteorológicas", body: "Convertir datos ambientales en productos que la gente use de verdad." },
    { title: "Teledetección y observación de la Tierra", body: "Meteorología por satélite y productos de observación en malla." },
    { title: "Ciencia de datos y modelización predictiva", body: "Análisis estadístico y aprendizaje automático aplicados a sistemas físicos, evaluados con honestidad." },
    { title: "Energía eólica y solar", body: "Evaluación y predicción del recurso, donde la meteorología se encuentra con las decisiones de ingeniería." },
  ],

  principles: [
    { title: "Primero, la curiosidad", body: "La mayoría de proyectos empiezan con una pregunta que quería responder, no con una herramienta que quería usar." },
    { title: "Trabajar en equipo", body: "Las mejores ideas salen de poner en común puntos de vista distintos. Me gusta colaborar, escuchar y que se cuestione mi trabajo: los resultados salen más sólidos y más críticos." },
    { title: "El buen ambiente también suma", body: "Un equipo donde todos se sienten cómodos para preguntar y opinar trabaja mejor y aprende más rápido. Intento contribuir con respeto, buen humor y ganas de echar una mano." },
    { title: "Saber relacionarse", body: "Explicar bien lo que haces y entender lo que necesitan los demás es tan importante como la parte técnica. Los años dando clases me han enseñado a adaptarme a cada persona." },
  ],

  exploring: [
    "Compaginar el TFM del máster con unas prácticas, para llevar lo que aprendo a un entorno real",
    "Trabajo en el mundo de los datos: data science, data engineering y analítica",
    "IA aplicada a la ingeniería: sigo de cerca las novedades (agentes, asistentes de programación, LLMs) y las incorporo a mi flujo de trabajo para construir más rápido y mejor",
    "Observación meteorológica: nuevas formas de obtener datos de la atmósfera, desde las estaciones automáticas hasta los satélites",
    "Dinámica atmosférica y NWP en el máster",
  ],

  education: [
    {
      degree: "Máster en Meteorología",
      institution: "Universitat de Barcelona (UB)",
      period: "2026 — actualidad",
      status: "in-progress",
      focus: ["Dinámica atmosférica", "Meteorología sinóptica", "Predicción numérica del tiempo", "Termodinámica atmosférica", "Meteorología por satélite y teledetección", "Ciencia del clima"],
    },
    {
      degree: "Grado en Física",
      institution: "Universitat Autònoma de Barcelona (UAB)",
      period: "Finalizado en julio de 2025",
      status: "completed",
      focus: ["Física clásica y moderna", "Modelización matemática", "Métodos numéricos", "Análisis estadístico", "Programación científica", "Procesamiento y visualización de datos"],
      note: "Trabajo de Fin de Grado realizado en el ICE-CSIC (Instituto de Ciencias del Espacio).",
    },
    {
      degree: "Prácticas",
      institution: "Observatori Astronòmic de Sabadell",
      period: "Julio de 2024",
      status: "completed",
      focus: ["Limpieza de imágenes", "Consultas a catálogos", "Análisis de curvas de luz de exoplanetas"],
    },
    {
      degree: "Profesor de matemáticas y física",
      institution: "Pitàgores Rubí (2019–2021) · Egara Terrassa (2021–2024)",
      period: "2019 — 2024",
      status: "completed",
      focus: ["Matemáticas", "Física", "ESO", "Bachillerato", "PAU", "Primeros cursos universitarios"],
    },
    {
      degree: "IBM Data Science Professional Certificate",
      institution: "IBM",
      period: "Certificado",
      status: "completed",
      focus: ["Python", "Análisis de datos", "Aprendizaje automático"],
    },
    {
      degree: "Ingeniería Industrial (2 cursos)",
      institution: "Estudios previos",
      period: "Antes de Física",
      status: "completed",
      focus: ["Fundamentos de ingeniería", "Disciplinas técnicas aplicadas"],
    },
  ],

  skills: [
    {
      id: "data",
      title: "Programación y datos",
      description: "Las herramientas del día a día para analizar datos.",
      items: [
        { name: "Python", evidence: "Todos los proyectos" },
        { name: "NumPy · Pandas", evidence: "VO-evolution, TFG" },
        { name: "SciPy", evidence: "Tests de tendencia de VO-evolution" },
        { name: "Matplotlib", evidence: "VO-evolution, TFG" },
        { name: "Plotly · Dash", evidence: "Dashboard de VO-evolution" },
        { name: "Jupyter", evidence: "Notebooks de VO-evolution" },
        { name: "Astropy", evidence: "TFG (FITS)" },
      ],
    },
    {
      id: "science",
      title: "Computación científica",
      description: "Métodos que he aplicado a datos reales.",
      items: [
        { name: "Análisis de series temporales" },
        { name: "Tests de tendencia (Mann-Kendall, Sen, Pettitt)" },
        { name: "Suavizado LOESS" },
        { name: "Índices de sequía (SPI / SPEI)" },
        { name: "Limpieza y control de calidad de datos" },
        { name: "Ajuste de imágenes (GALFIT)" },
        { name: "Flujos reproducibles · pytest" },
      ],
    },
    {
      id: "ml",
      title: "Aprendizaje automático",
      description: "Para modelización predictiva, siempre comparado con una referencia física.",
      items: [
        { name: "scikit-learn" },
        { name: "Perceptrón multicapa" },
        { name: "Random Forest" },
        { name: "K vecinos más cercanos" },
        { name: "XGBoost", evidence: "En el código del pipeline; no en la comparación final ejecutada" },
        { name: "Búsqueda de hiperparámetros con validación cruzada" },
      ],
    },
    {
      id: "infra",
      title: "Desarrollo e infraestructura",
      description: "Lo que hace funcionar mis proyectos.",
      items: [
        { name: "Linux (Debian)" },
        { name: "Git · GitHub" },
        { name: "Línea de comandos" },
        { name: "Servicios autoalojados" },
        { name: "Gestión de almacenamiento" },
        { name: "Desarrollo web" },
      ],
    },
    {
      id: "ai",
      title: "La IA como herramienta de trabajo",
      description: "Uso la IA para ser más productivo y llegar más lejos, sin renunciar al rigor ni al pensamiento crítico: todo lo que genera lo reviso, lo contrasto y lo entiendo antes de darlo por bueno.",
      items: [
        { name: "Asistentes de programación con IA (Claude Code)", evidence: "Esta web" },
        { name: "Modelos de lenguaje (ChatGPT, Claude)" },
        { name: "Prototipado y automatización de tareas" },
        { name: "Revisión y validación crítica de los resultados" },
      ],
    },
  ],

  projects: [
    {
      ...en.projects[0],
      year: "Mayo de 2026 — actualidad", // confirmado (ver en/index.ts)
      title: "Tres décadas de tiempo en el Vallès Occidental",
      kicker: "Destacado · Análisis de datos climáticos",
      summary:
        "Análisis a largo plazo de tres estaciones de Meteocat (1996–2026): recogida de datos, control de calidad, detección de tendencias con Mann-Kendall y la pendiente de Sen, índices de sequía y un modelo de aprendizaje automático que reconstruye curvas de temperatura de 30 minutos a partir de valores diarios.",
    },
    {
      ...en.projects[1],
      kicker: "Trabajo de Fin de Grado · ICE-CSIC",
      summary: "Mejorar las medidas de tamaño de galaxias compactas y masivas del censo DESI DR1 y comparar los ajustes de GALFIT con el catálogo de Tractor.",
    },
  ],

  projectDetails: {
    "red-nuggets-desi": {
      ...en.projectDetails["red-nuggets-desi"],
      kicker: "Trabajo de Fin de Grado · ICE-CSIC",
      summary: "Mejorar las medidas de tamaño de galaxias compactas y masivas del censo DESI DR1 y comparar los ajustes de GALFIT con el catálogo de Tractor.",
      context: [
        "Las red nuggets son galaxias compactas, masivas y quiescentes. Como en el cielo son tan pequeñas, el tamaño que se les mide depende mucho de cómo se modeliza el perfil de luz, y eso condiciona cualquier conclusión que se saque de ellas.",
        "Mi Trabajo de Fin de Grado, realizado en el Instituto de Ciencias del Espacio (ICE-CSIC), se centró en obtener radios más fiables para una muestra de estas galaxias con datos de la primera publicación de DESI (DR1).",
      ],
      sections: [
        {
          title: "Qué hice",
          body: ["El trabajo consistió sobre todo en construir un proceso cuidadoso alrededor de imágenes y catálogos:"],
          bullets: [
            "Seleccionar y filtrar galaxias candidatas a partir de datos de DESI DR1.",
            "Leer y procesar imágenes y tablas FITS con Astropy.",
            "Ajustar perfiles de luz de galaxias con GALFIT.",
            "Evaluar la calidad de los ajustes y descartar los casos poco fiables.",
            "Comparar estadísticamente los resultados con los tamaños que da Tractor.",
          ],
        },
        {
          title: "La muestra en cifras",
          body: [],
          bullets: [
            "Catálogos de entrada de hasta ~17 millones de objetos (DESI EDR/DR1).",
            "209.170 ajustes de GALFIT buenos.",
            "22.520 galaxias compactas (R < 2 kpc).",
            "Una muestra representativa inicial de 130 galaxias, 88 de ellas con un ajuste single-Sérsic válido.",
          ],
        },
        {
          title: "Tractor vs GALFIT",
          body: [
            "En la muestra analizada, los radios de Tractor eran en general entre 1,5 y 2 veces mayores que los obtenidos con GALFIT. Para objetos tan compactos, una diferencia sistemática de ese tamaño basta para cambiar qué galaxias se clasificarían como red nuggets.",
          ],
        },
        {
          title: "Por qué es relevante para lo que hago ahora",
          body: [
            "La astrofísica no es mi orientación actual, pero las habilidades se trasladan directamente: trabajar con grandes censos de datos, analizar imágenes, filtrar y controlar la calidad, y comparar dos métodos de medida sin dar por hecho que uno de los dos es el correcto.",
          ],
        },
      ],
      outcome: [
        { label: "Galaxias compactas", value: "22.520", note: "R < 2 kpc" },
        { label: "Radio Tractor / GALFIT", value: "≈ 1,5–2×", note: "Ratio típica en la muestra analizada" },
      ],
    },
  },

  applications: [
    {
      ...en.applications[0],
      title: "Dashboard de entrenamiento personal",
      kicker: "Aplicación · Herramienta personal",
      summary:
        "Un dashboard adaptable para registrar y seguir el entrenamiento en disciplinas muy distintas, de sesiones de elíptica a progresiones de front lever, con historial y gráficos por ejercicio.",
      status: "En uso",
      tags: ["Dashboard", "Formularios", "Gráficos"],
    },
    {
      ...en.applications[1],
      title: "Servidor doméstico y centro de datos personal",
      kicker: "Infraestructura · Autoalojado",
      summary:
        "Un portátil antiguo convertido en un servidor Debian que centraliza archivos, fotos y multimedia, con 4 TB de almacenamiento externo, Jellyfin y Navidrome, y acceso remoto seguro con Tailscale.",
      status: "En funcionamiento",
    },
  ],
};
