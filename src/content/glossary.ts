import type { Locale } from "@/lib/i18n";

/**
 * Glossary of technical terms and references. Any text passed through
 * `createRich(locale)` gets the first appearance of each term on the page
 * shown bold + underlined, with a click-to-open explanation.
 *
 * To add a term: add an entry with the exact spellings to match in each
 * language (`match`, case-sensitive), a title and a one- or two-sentence body.
 */
export type GlossaryEntry = { id: string; match: string[]; title: string; body: string; href?: string };

export const glossaryLabels: Record<Locale, { close: string; more: string }> = {
  en: { close: "Close", more: "Learn more" },
  ca: { close: "Tanca", more: "Més informació" },
  es: { close: "Cerrar", more: "Más información" },
};

export const glossary: Record<Locale, GlossaryEntry[]> = {
  en: [
    { id: "meteocat", match: ["Servei Meteorològic de Catalunya (Meteocat)", "Meteocat"], title: "Meteocat", body: "The Servei Meteorològic de Catalunya, Catalonia's public weather service. It runs the network of automatic weather stations and publishes their data as open data.", href: "https://www.meteo.cat" },
    { id: "mann-kendall", match: ["Mann-Kendall"], title: "Mann-Kendall test", body: "A non-parametric statistical test that checks whether a time series has a consistent upward or downward trend, without assuming the trend is linear or the data are normally distributed." },
    { id: "sen", match: ["Sen's slope", "Theil–Sen"], title: "Sen's slope (Theil–Sen)", body: "A robust estimate of how fast a series changes: the median of the slopes between every pair of points. Unlike a least-squares line, a few extreme years barely move it." },
    { id: "loess", match: ["LOESS"], title: "LOESS", body: "Local regression: fits a smooth curve by doing small weighted regressions around each point. It shows the shape of a series without forcing it into a straight line." },
    { id: "pettitt", match: ["Pettitt"], title: "Pettitt test", body: "A test that looks for the point in a series where the average shifts abruptly (a change point), for example after a sensor or location change." },
    { id: "spei", match: ["SPI / SPEI", "SPEI"], title: "SPI and SPEI", body: "Standardised drought indices. SPI uses precipitation only; SPEI also accounts for evapotranspiration, the atmosphere's demand for water, which grows with temperature." },
    { id: "rmse", match: ["RMSE"], title: "RMSE", body: "Root-mean-square error: the typical size of a model's error, in the same units as the variable (here °C). Lower is better." },
    { id: "mlp", match: ["MLP", "neural network"], title: "Neural network (MLP)", body: "A multilayer perceptron: a simple kind of neural network with layers of connected neurons, able to learn non-linear relationships between variables." },
    { id: "p-value", match: ["p-value"], title: "p-value", body: "The probability of seeing a result at least this strong if there were actually no effect. Below 0.05 is the usual threshold for calling a result significant." },
    { id: "autocorrelation", match: ["serial autocorrelation", "autocorrelation"], title: "Autocorrelation", body: "When one year's value tends to resemble the previous year's. If a test ignores it, a trend can look more significant than it really is." },
    { id: "nwp", match: ["NWP"], title: "NWP", body: "Numerical Weather Prediction: producing forecasts by solving the equations that govern the atmosphere on a computer." },
    { id: "downscaling", match: ["Statistical downscaling", "statistical downscaling"], title: "Statistical downscaling", body: "Going from coarse to finer resolution using statistics or machine learning. Here: reconstructing a 30-minute temperature curve from a day's summary values." },
    { id: "r-line", match: ["R-LINE"], title: "R-LINE", body: "A Gaussian dispersion model from the US EPA designed for line sources such as roads. It estimates how traffic pollutants spread around them." },
    { id: "inversion", match: ["thermal inversions"], title: "Thermal inversion", body: "A layer where temperature increases with height instead of decreasing. It acts like a lid that traps pollution close to the ground, especially in valleys." },
    { id: "valles", match: ["Vallès Occidental"], title: "Vallès Occidental", body: "A county (comarca) in Catalonia, north-west of Barcelona, with Sabadell and Terrassa as its main towns." },
    { id: "ice-csic", match: ["ICE-CSIC"], title: "ICE-CSIC", body: "Institute of Space Sciences, a research centre of the Spanish National Research Council (CSIC) on the UAB campus, working on astrophysics and space science.", href: "https://www.ice.csic.es" },
    { id: "desi", match: ["DESI EDR/DR1", "DESI DR1", "DESI"], title: "DESI", body: "The Dark Energy Spectroscopic Instrument, a survey measuring spectra of tens of millions of galaxies to map the expansion of the Universe. DR1 is its first public data release." },
    { id: "galfit", match: ["GALFIT"], title: "GALFIT", body: "A program that fits mathematical light profiles (such as a Sérsic profile) to a galaxy in an image, to measure its size and shape." },
    { id: "tractor", match: ["Tractor"], title: "Tractor", body: "Software that models every source in an image at once. It produces the shapes and sizes in the imaging catalogues used by DESI." },
    { id: "red-nuggets", match: ["Red nuggets", "red nuggets"], title: "Red nuggets", body: "Very compact, massive galaxies that no longer form stars. They may be almost untouched relics of galaxies from the early Universe." },
    { id: "fits", match: ["FITS"], title: "FITS", body: "The standard file format in astronomy for images and tables, with the metadata stored alongside the data." },
    { id: "debian", match: ["Debian"], title: "Debian", body: "A free, very stable Linux distribution, widely used on servers." },
    { id: "jellyfin", match: ["Jellyfin"], title: "Jellyfin", body: "A free, self-hosted media server: it organises films and series and streams them to any device." },
    { id: "navidrome", match: ["Navidrome"], title: "Navidrome", body: "A free, self-hosted music server for listening to your own collection from a phone or browser." },
    { id: "tailscale", match: ["Tailscale"], title: "Tailscale", body: "A private, encrypted network (VPN) between your own devices. It lets you reach a home server from outside without opening ports to the internet." },
  ],

  ca: [
    { id: "meteocat", match: ["Servei Meteorològic de Catalunya (Meteocat)", "Meteocat"], title: "Meteocat", body: "El Servei Meteorològic de Catalunya, el servei públic de meteorologia de la Generalitat. Gestiona la xarxa d'estacions automàtiques i en publica les dades obertes.", href: "https://www.meteo.cat" },
    { id: "mann-kendall", match: ["Mann-Kendall"], title: "Test de Mann-Kendall", body: "Un test estadístic no paramètric que comprova si una sèrie temporal té una tendència sostinguda a pujar o a baixar, sense suposar que sigui lineal ni que les dades segueixin una distribució normal." },
    { id: "sen", match: ["pendent de Sen", "Theil–Sen"], title: "Pendent de Sen (Theil–Sen)", body: "Una estimació robusta de la velocitat de canvi d'una sèrie: la mediana dels pendents entre tots els parells de punts. A diferència d'una recta de mínims quadrats, uns quants anys extrems gairebé no la mouen." },
    { id: "loess", match: ["LOESS"], title: "LOESS", body: "Regressió local: ajusta una corba suau fent petites regressions ponderades al voltant de cada punt. Mostra la forma de la sèrie sense obligar-la a ser una recta." },
    { id: "pettitt", match: ["Pettitt"], title: "Test de Pettitt", body: "Un test que busca el punt d'una sèrie on la mitjana canvia de manera brusca (un punt de canvi), per exemple després d'un canvi de sensor o d'ubicació." },
    { id: "spei", match: ["SPI / SPEI", "SPEI"], title: "SPI i SPEI", body: "Índexs de sequera estandarditzats. L'SPI només fa servir la precipitació; l'SPEI també té en compte l'evapotranspiració, la demanda d'aigua de l'atmosfera, que creix amb la temperatura." },
    { id: "rmse", match: ["RMSE"], title: "RMSE", body: "L'arrel de l'error quadràtic mitjà: la mida típica de l'error d'un model, en les mateixes unitats que la variable (aquí, °C). Com més baix, millor." },
    { id: "mlp", match: ["MLP", "xarxa neuronal"], title: "Xarxa neuronal (MLP)", body: "Un perceptró multicapa: un tipus senzill de xarxa neuronal amb capes de neurones connectades, capaç d'aprendre relacions no lineals entre variables." },
    { id: "p-value", match: ["p-valor"], title: "p-valor", body: "La probabilitat d'obtenir un resultat almenys tan fort com l'observat si en realitat no hi hagués cap efecte. Per sota de 0,05 se sol considerar significatiu." },
    { id: "autocorrelation", match: ["autocorrelació"], title: "Autocorrelació", body: "Quan el valor d'un any tendeix a assemblar-se al de l'any anterior. Si un test no ho té en compte, una tendència pot semblar més significativa del que és." },
    { id: "nwp", match: ["NWP"], title: "NWP", body: "Numerical Weather Prediction, predicció numèrica del temps: fer previsions resolent amb ordinador les equacions que governen l'atmosfera." },
    { id: "downscaling", match: ["Downscaling estadístic", "downscaling estadístic"], title: "Downscaling estadístic", body: "Passar d'una resolució grossa a una de més fina amb estadística o aprenentatge automàtic. Aquí: reconstruir la corba de temperatura cada 30 minuts a partir dels valors resum d'un dia." },
    { id: "r-line", match: ["R-LINE"], title: "R-LINE", body: "Un model gaussià de dispersió de l'EPA dels Estats Units pensat per a fonts lineals com les carreteres. Estima com es dispersen els contaminants del trànsit." },
    { id: "inversion", match: ["inversions tèrmiques"], title: "Inversió tèrmica", body: "Una capa on la temperatura augmenta amb l'altura en lloc de disminuir. Fa de tapa i reté la contaminació a prop del terra, sobretot a les valls." },
    { id: "valles", match: ["Vallès Occidental"], title: "Vallès Occidental", body: "Comarca de Catalunya al nord-oest de Barcelona, amb Sabadell i Terrassa com a ciutats principals." },
    { id: "ice-csic", match: ["ICE-CSIC"], title: "ICE-CSIC", body: "L'Institut de Ciències de l'Espai, un centre de recerca del CSIC al campus de la UAB dedicat a l'astrofísica i les ciències de l'espai.", href: "https://www.ice.csic.es" },
    { id: "desi", match: ["DESI EDR/DR1", "DESI DR1", "DESI"], title: "DESI", body: "El Dark Energy Spectroscopic Instrument, un cens que mesura l'espectre de desenes de milions de galàxies per cartografiar l'expansió de l'Univers. DR1 és la seva primera publicació pública de dades." },
    { id: "galfit", match: ["GALFIT"], title: "GALFIT", body: "Un programa que ajusta perfils de llum matemàtics (com el perfil de Sérsic) a una galàxia d'una imatge per mesurar-ne la mida i la forma." },
    { id: "tractor", match: ["Tractor"], title: "Tractor", body: "Un programari que modela alhora totes les fonts d'una imatge. Dona les formes i mides dels catàlegs d'imatge que fa servir DESI." },
    { id: "red-nuggets", match: ["red nuggets"], title: "Red nuggets", body: "Galàxies molt compactes i massives que ja no formen estrelles. Podrien ser relíquies gairebé intactes de galàxies de l'Univers jove." },
    { id: "fits", match: ["FITS"], title: "FITS", body: "El format de fitxer estàndard en astronomia per a imatges i taules, amb les metadades guardades al costat de les dades." },
    { id: "debian", match: ["Debian"], title: "Debian", body: "Una distribució de Linux lliure i molt estable, molt utilitzada en servidors." },
    { id: "jellyfin", match: ["Jellyfin"], title: "Jellyfin", body: "Un servidor multimèdia lliure i autoallotjat: organitza pel·lícules i sèries i les reprodueix a qualsevol dispositiu." },
    { id: "navidrome", match: ["Navidrome"], title: "Navidrome", body: "Un servidor de música lliure i autoallotjat per escoltar la teva pròpia col·lecció des del mòbil o el navegador." },
    { id: "tailscale", match: ["Tailscale"], title: "Tailscale", body: "Una xarxa privada i xifrada (VPN) entre els teus dispositius. Permet entrar al servidor de casa des de fora sense obrir ports a internet." },
  ],

  es: [
    { id: "meteocat", match: ["Servei Meteorològic de Catalunya (Meteocat)", "Meteocat"], title: "Meteocat", body: "El Servei Meteorològic de Catalunya, el servicio público de meteorología de la Generalitat. Gestiona la red de estaciones automáticas y publica sus datos abiertos.", href: "https://www.meteo.cat" },
    { id: "mann-kendall", match: ["Mann-Kendall"], title: "Test de Mann-Kendall", body: "Un test estadístico no paramétrico que comprueba si una serie temporal tiene una tendencia sostenida a subir o a bajar, sin suponer que sea lineal ni que los datos sigan una distribución normal." },
    { id: "sen", match: ["pendiente de Sen", "Theil–Sen"], title: "Pendiente de Sen (Theil–Sen)", body: "Una estimación robusta de la velocidad de cambio de una serie: la mediana de las pendientes entre todos los pares de puntos. A diferencia de una recta de mínimos cuadrados, unos pocos años extremos apenas la mueven." },
    { id: "loess", match: ["LOESS"], title: "LOESS", body: "Regresión local: ajusta una curva suave haciendo pequeñas regresiones ponderadas alrededor de cada punto. Muestra la forma de la serie sin obligarla a ser una recta." },
    { id: "pettitt", match: ["Pettitt"], title: "Test de Pettitt", body: "Un test que busca el punto de una serie donde la media cambia de forma brusca (un punto de cambio), por ejemplo tras un cambio de sensor o de ubicación." },
    { id: "spei", match: ["SPI / SPEI", "SPEI"], title: "SPI y SPEI", body: "Índices de sequía estandarizados. El SPI solo usa la precipitación; el SPEI también tiene en cuenta la evapotranspiración, la demanda de agua de la atmósfera, que crece con la temperatura." },
    { id: "rmse", match: ["RMSE"], title: "RMSE", body: "La raíz del error cuadrático medio: el tamaño típico del error de un modelo, en las mismas unidades que la variable (aquí, °C). Cuanto más bajo, mejor." },
    { id: "mlp", match: ["MLP", "red neuronal"], title: "Red neuronal (MLP)", body: "Un perceptrón multicapa: un tipo sencillo de red neuronal con capas de neuronas conectadas, capaz de aprender relaciones no lineales entre variables." },
    { id: "p-value", match: ["p-valor"], title: "p-valor", body: "La probabilidad de obtener un resultado al menos tan fuerte como el observado si en realidad no hubiera ningún efecto. Por debajo de 0,05 se suele considerar significativo." },
    { id: "autocorrelation", match: ["autocorrelación"], title: "Autocorrelación", body: "Cuando el valor de un año tiende a parecerse al del año anterior. Si un test no lo tiene en cuenta, una tendencia puede parecer más significativa de lo que es." },
    { id: "nwp", match: ["NWP"], title: "NWP", body: "Numerical Weather Prediction, predicción numérica del tiempo: hacer previsiones resolviendo por ordenador las ecuaciones que gobiernan la atmósfera." },
    { id: "downscaling", match: ["Downscaling estadístico", "downscaling estadístico"], title: "Downscaling estadístico", body: "Pasar de una resolución gruesa a una más fina con estadística o aprendizaje automático. Aquí: reconstruir la curva de temperatura cada 30 minutos a partir de los valores resumen de un día." },
    { id: "r-line", match: ["R-LINE"], title: "R-LINE", body: "Un modelo gaussiano de dispersión de la EPA de Estados Unidos pensado para fuentes lineales como las carreteras. Estima cómo se dispersan los contaminantes del tráfico." },
    { id: "inversion", match: ["inversiones térmicas"], title: "Inversión térmica", body: "Una capa donde la temperatura aumenta con la altura en lugar de disminuir. Actúa como una tapa que retiene la contaminación cerca del suelo, sobre todo en los valles." },
    { id: "valles", match: ["Vallès Occidental"], title: "Vallès Occidental", body: "Comarca de Cataluña al noroeste de Barcelona, con Sabadell y Terrassa como ciudades principales." },
    { id: "ice-csic", match: ["ICE-CSIC"], title: "ICE-CSIC", body: "El Instituto de Ciencias del Espacio, un centro de investigación del CSIC en el campus de la UAB dedicado a la astrofísica y las ciencias del espacio.", href: "https://www.ice.csic.es" },
    { id: "desi", match: ["DESI EDR/DR1", "DESI DR1", "DESI"], title: "DESI", body: "El Dark Energy Spectroscopic Instrument, un censo que mide el espectro de decenas de millones de galaxias para cartografiar la expansión del Universo. DR1 es su primera publicación pública de datos." },
    { id: "galfit", match: ["GALFIT"], title: "GALFIT", body: "Un programa que ajusta perfiles de luz matemáticos (como el perfil de Sérsic) a una galaxia de una imagen para medir su tamaño y su forma." },
    { id: "tractor", match: ["Tractor"], title: "Tractor", body: "Un software que modela a la vez todas las fuentes de una imagen. Da las formas y tamaños de los catálogos de imagen que usa DESI." },
    { id: "red-nuggets", match: ["red nuggets"], title: "Red nuggets", body: "Galaxias muy compactas y masivas que ya no forman estrellas. Podrían ser reliquias casi intactas de galaxias del Universo joven." },
    { id: "fits", match: ["FITS"], title: "FITS", body: "El formato de archivo estándar en astronomía para imágenes y tablas, con los metadatos guardados junto a los datos." },
    { id: "debian", match: ["Debian"], title: "Debian", body: "Una distribución de Linux libre y muy estable, muy usada en servidores." },
    { id: "jellyfin", match: ["Jellyfin"], title: "Jellyfin", body: "Un servidor multimedia libre y autoalojado: organiza películas y series y las reproduce en cualquier dispositivo." },
    { id: "navidrome", match: ["Navidrome"], title: "Navidrome", body: "Un servidor de música libre y autoalojado para escuchar tu propia colección desde el móvil o el navegador." },
    { id: "tailscale", match: ["Tailscale"], title: "Tailscale", body: "Una red privada y cifrada (VPN) entre tus dispositivos. Permite entrar al servidor de casa desde fuera sin abrir puertos a internet." },
  ],
};
