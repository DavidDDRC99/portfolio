import type { SiteContent } from "../types";
import { en } from "../en";

/** Contingut en català. Mateixa estructura i mateixos fets que la versió anglesa. */
export const ca: SiteContent = {
  profile: {
    name: "David Domínguez Ruiz",
    role: "Físic · Estudiant del Màster en Meteorologia",
    intro: [
      "Em vaig graduar en Física a la Universitat Autònoma de Barcelona i ara curso el Màster en Meteorologia a la Universitat de Barcelona.",
      "M'interessa entendre el món que ens envolta per poder predir-lo millor: com els models meteorològics representen l'atmosfera, i com trobar noves maneres d'observar el planeta que permetin fer anàlisis i prediccions més acurades.",
      "Fora de les classes construeixo coses per a mi mateix: des d'una anàlisi climàtica de llarg termini del Vallès Occidental fins a una aplicació per seguir l'entrenament i un servidor Linux que funciona a casa.",
      "També faig esport de tota mena: vaig començar amb el tennis, després vaig passar per la gimnàstica i el voleibol, i ara ho combino tot amb gimnàs i calistènia. Fer esport em sembla bàsic per a la salut, tant física com mental.",
    ],
    location: "Àrea de Barcelona, Catalunya",
    portrait: en.profile.portrait,
  },

  contact: en.contact,

  interests: [
    "Física i matemàtica aplicada",
    "Ciències de l'atmosfera",
    "Modelització climàtica",
    "Predicció numèrica del temps",
    "Computació científica",
    "Teledetecció",
    "Energies renovables",
    "Visualització interactiva de dades",
  ],

  directions: [
    { title: "Modelització atmosfèrica i NWP", body: "Com els models numèrics representen l'atmosfera i com es verifiquen els seus resultats amb observacions." },
    { title: "Dades climàtiques i predicció", body: "Sèries d'observació llargues, detecció de tendències i l'estadística necessària per afirmar alguna cosa defensable sobre el canvi." },
    { title: "Aplicacions meteorològiques", body: "Convertir dades ambientals en productes que la gent faci servir de veritat." },
    { title: "Teledetecció i observació de la Terra", body: "Meteorologia per satèl·lit i productes d'observació en malla." },
    { title: "Ciència de dades i modelització predictiva", body: "Anàlisi estadística i aprenentatge automàtic aplicats a sistemes físics, avaluats amb honestedat." },
    { title: "Energia eòlica i solar", body: "Avaluació i predicció del recurs, on la meteorologia es troba amb les decisions d'enginyeria." },
  ],

  principles: [
    { title: "Primer, la curiositat", body: "La majoria de projectes comencen amb una pregunta que volia respondre, no amb una eina que volia fer servir." },
    { title: "Treballar en equip", body: "Les millors idees surten de posar en comú punts de vista diferents. M'agrada col·laborar, escoltar i que es qüestioni la meva feina: els resultats surten més sòlids i més crítics." },
    { title: "El bon ambient també suma", body: "Un equip on tothom se sent còmode per preguntar i opinar treballa millor i aprèn més de pressa. Hi intento contribuir amb respecte, bon humor i ganes de donar un cop de mà." },
    { title: "Saber relacionar-se", body: "Explicar bé el que fas i entendre el que necessiten els altres és tan important com la part tècnica. Els anys fent classes m'han ensenyat a adaptar-me a cada persona." },
  ],

  exploring: [
    "Compaginar el TFM del màster amb unes pràctiques, per portar el que aprenc a un entorn real",
    "Feina en el món de les dades: data science, data engineering i analítica",
    "IA aplicada a l'enginyeria: segueixo de prop les novetats (agents, assistents de programació, LLMs) i les incorporo al meu flux de treball per construir més ràpid i millor",
    "Observació meteorològica: noves maneres d'obtenir dades de l'atmosfera, de les estacions automàtiques als satèl·lits",
    "Dinàmica atmosfèrica i NWP al màster",
  ],

  education: [
    {
      degree: "Màster en Meteorologia",
      institution: "Universitat de Barcelona (UB)",
      period: "2026 — actualitat",
      status: "in-progress",
      focus: ["Dinàmica atmosfèrica", "Meteorologia sinòptica", "Predicció numèrica del temps", "Termodinàmica atmosfèrica", "Meteorologia per satèl·lit i teledetecció", "Ciència del clima"],
    },
    {
      degree: "Grau en Física",
      institution: "Universitat Autònoma de Barcelona (UAB)",
      period: "Finalitzat el juliol de 2025",
      status: "completed",
      focus: ["Física clàssica i moderna", "Modelització matemàtica", "Mètodes numèrics", "Anàlisi estadística", "Programació científica", "Processament i visualització de dades"],
      note: "Treball de Fi de Grau realitzat a l'ICE-CSIC (Institut de Ciències de l'Espai).",
    },
    {
      degree: "Pràctiques",
      institution: "Observatori Astronòmic de Sabadell",
      period: "Juliol de 2024",
      status: "completed",
      focus: ["Neteja d'imatges", "Consultes a catàlegs", "Anàlisi de corbes de llum d'exoplanetes"],
    },
    {
      degree: "Professor de matemàtiques i física",
      institution: "Pitàgores Rubí (2019–2021) · Egara Terrassa (2021–2024)",
      period: "2019 — 2024",
      status: "completed",
      focus: ["Matemàtiques", "Física", "ESO", "Batxillerat", "PAU", "Primers cursos universitaris"],
    },
    {
      degree: "IBM Data Science Professional Certificate",
      institution: "IBM",
      period: "Certificat",
      status: "completed",
      focus: ["Python", "Anàlisi de dades", "Aprenentatge automàtic"],
    },
    {
      degree: "Enginyeria Industrial (2 cursos)",
      institution: "Estudis previs",
      period: "Abans de Física",
      status: "completed",
      focus: ["Fonaments d'enginyeria", "Disciplines tècniques aplicades"],
    },
  ],

  skills: [
    {
      id: "data",
      title: "Programació i dades",
      description: "Les eines del dia a dia per analitzar dades.",
      items: [
        { name: "Python", evidence: "Tots els projectes" },
        { name: "NumPy · Pandas", evidence: "VO-evolution, TFG" },
        { name: "SciPy", evidence: "Tests de tendència de VO-evolution" },
        { name: "Matplotlib", evidence: "VO-evolution, TFG" },
        { name: "Plotly · Dash", evidence: "Dashboard de VO-evolution" },
        { name: "Jupyter", evidence: "Notebooks de VO-evolution" },
        { name: "Astropy", evidence: "TFG (FITS)" },
      ],
    },
    {
      id: "science",
      title: "Computació científica",
      description: "Mètodes que he aplicat a dades reals.",
      items: [
        { name: "Anàlisi de sèries temporals" },
        { name: "Tests de tendència (Mann-Kendall, Sen, Pettitt)" },
        { name: "Suavitzat LOESS" },
        { name: "Índexs de sequera (SPI / SPEI)" },
        { name: "Neteja i control de qualitat de dades" },
        { name: "Ajust d'imatges (GALFIT)" },
        { name: "Fluxos reproduïbles · pytest" },
      ],
    },
    {
      id: "ml",
      title: "Aprenentatge automàtic",
      description: "Per a modelització predictiva, sempre comparat amb una referència física.",
      items: [
        { name: "scikit-learn" },
        { name: "Perceptró multicapa" },
        { name: "Random Forest" },
        { name: "K veïns més propers" },
        { name: "XGBoost", evidence: "Al codi del pipeline; no a la comparació final executada" },
        { name: "Cerca d'hiperparàmetres amb validació creuada" },
      ],
    },
    {
      id: "infra",
      title: "Desenvolupament i infraestructura",
      description: "El que fa funcionar els meus projectes.",
      items: [
        { name: "Linux (Debian)" },
        { name: "Git · GitHub" },
        { name: "Línia d'ordres" },
        { name: "Serveis autoallotjats" },
        { name: "Gestió d'emmagatzematge" },
        { name: "Desenvolupament web" },
      ],
    },
    {
      id: "ai",
      title: "La IA com a eina de treball",
      description: "Faig servir la IA per ser més productiu i arribar més lluny, sense renunciar al rigor ni al pensament crític: tot el que genera ho reviso, ho contrasto i ho entenc abans de donar-ho per bo.",
      items: [
        { name: "Assistents de programació amb IA (Claude Code)", evidence: "Aquesta web" },
        { name: "Models de llenguatge (ChatGPT, Claude)" },
        { name: "Prototipatge i automatització de tasques" },
        { name: "Revisió i validació crítica dels resultats" },
      ],
    },
  ],

  projects: [
    {
      ...en.projects[0],
      year: "Maig de 2026 — actualitat", // confirmat (vegeu en/index.ts)
      title: "Tres dècades de temps al Vallès Occidental",
      kicker: "Destacat · Anàlisi de dades climàtiques",
      summary:
        "Anàlisi de llarg termini de tres estacions de Meteocat (1996–2026): recollida de dades, control de qualitat, detecció de tendències amb Mann-Kendall i el pendent de Sen, índexs de sequera i un model d'aprenentatge automàtic que reconstrueix corbes de temperatura de 30 minuts a partir de valors diaris.",
    },
    {
      ...en.projects[1],
      kicker: "Treball de Fi de Grau · ICE-CSIC",
      summary: "Millorar les mesures de mida de galàxies compactes i massives del cens DESI DR1 i comparar els ajustos de GALFIT amb el catàleg de Tractor.",
    },
  ],

  projectDetails: {
    "red-nuggets-desi": {
      ...en.projectDetails["red-nuggets-desi"],
      kicker: "Treball de Fi de Grau · ICE-CSIC",
      summary: "Millorar les mesures de mida de galàxies compactes i massives del cens DESI DR1 i comparar els ajustos de GALFIT amb el catàleg de Tractor.",
      context: [
        "Les red nuggets són galàxies compactes, massives i quiescents. Com que al cel són tan petites, la mida que se'ls mesura depèn molt de com es modelitza el perfil de llum, i això condiciona qualsevol conclusió que se'n tregui.",
        "El meu Treball de Fi de Grau, fet a l'Institut de Ciències de l'Espai (ICE-CSIC), es va centrar a obtenir radis més fiables per a una mostra d'aquestes galàxies amb dades de la primera publicació de DESI (DR1).",
      ],
      sections: [
        {
          title: "Què vaig fer",
          body: ["La feina va consistir sobretot a construir un procés acurat al voltant d'imatges i catàlegs:"],
          bullets: [
            "Seleccionar i filtrar galàxies candidates a partir de dades de DESI DR1.",
            "Llegir i processar imatges i taules FITS amb Astropy.",
            "Ajustar perfils de llum de galàxies amb GALFIT.",
            "Avaluar la qualitat dels ajustos i descartar els casos poc fiables.",
            "Comparar estadísticament els resultats amb les mides que dona Tractor.",
          ],
        },
        {
          title: "La mostra en xifres",
          body: [],
          bullets: [
            "Catàlegs d'entrada de fins a ~17 milions d'objectes (DESI EDR/DR1).",
            "209.170 ajustos de GALFIT bons.",
            "22.520 galàxies compactes (R < 2 kpc).",
            "Una mostra representativa inicial de 130 galàxies, 88 de les quals amb un ajust single-Sérsic vàlid.",
          ],
        },
        {
          title: "Tractor vs GALFIT",
          body: [
            "A la mostra analitzada, els radis de Tractor eren en general entre 1,5 i 2 vegades més grans que els obtinguts amb GALFIT. Per a objectes tan compactes, una diferència sistemàtica d'aquesta mida és prou gran per canviar quines galàxies es classificarien com a red nuggets.",
          ],
        },
        {
          title: "Per què és rellevant per al que faig ara",
          body: [
            "L'astrofísica no és la meva orientació actual, però les habilitats es traslladen directament: treballar amb grans censos de dades, analitzar imatges, filtrar i controlar la qualitat, i comparar dos mètodes de mesura sense donar per fet que un dels dos és el correcte.",
          ],
        },
      ],
      outcome: [
        { label: "Galàxies compactes", value: "22.520", note: "R < 2 kpc" },
        { label: "Radi Tractor / GALFIT", value: "≈ 1,5–2×", note: "Ràtio típica a la mostra analitzada" },
      ],
    },
  },

  applications: [
    {
      ...en.applications[0],
      title: "Dashboard d'entrenament personal",
      kicker: "Aplicació · Eina personal",
      summary:
        "Un dashboard adaptable per registrar i seguir l'entrenament en disciplines molt diferents, de sessions d'el·líptica a progressions de front lever, amb historial i gràfics per exercici.",
      status: "En ús",
      tags: ["Dashboard", "Formularis", "Gràfics"],
    },
    {
      ...en.applications[1],
      title: "Servidor domèstic i centre de dades personal",
      kicker: "Infraestructura · Autoallotjat",
      summary:
        "Un portàtil antic convertit en un servidor Debian que centralitza fitxers, fotos i multimèdia, amb 4 TB d'emmagatzematge extern, Jellyfin i Navidrome, i accés remot segur amb Tailscale.",
      status: "En funcionament",
    },
  ],
};
