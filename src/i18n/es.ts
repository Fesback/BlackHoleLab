import { TranslationDictionary } from './types';

export const es: TranslationDictionary = {
  meta: {
    title:
      'Laboratorio Schwarzschild — Acreción Relativista y Astrofísica de Horizonte',
  },
  nav: {
    brand: 'Laboratorio Schwarzschild',
    monograph: 'Monografía',
    observatory: 'Observatorio',
    equations: 'Ecuaciones',
    catalog: 'Catálogo',
    download: 'Descargar',
    inspectParameters: 'Inspeccionar parámetros',
    languageLabel: 'Cambiar idioma',
  },
  hero: {
    kicker: 'N.º 01 · VOL. XIV · SERIE MONOGRÁFICA · 40°14′N 105°31′O',
    headlinePrefix: 'Sobre la geometría de la',
    headlineItalic: 'acreción luminosa',
    headlineSuffix: 'y la luz a escala de horizonte',
    abstract:
      'Un tratado observacional y consola de transferencia radiativa relativista en tiempo real que examina cómo el arrastre de marcos de Kerr, la colimación Doppler y la lente gravitacional del anillo fotónico moldean la emisión observable en torno a objetos compactos supermasivos.',
    primaryCta: 'Abrir modelo del disco',
    secondaryCta: 'Leer ecuaciones de campo',
    authors: 'Autores: H. Lindqvist · K. Takahashi · M. Vance',
    division: 'División de Trazado de Rayos Relativista e Interferometría',
    issn: 'ISSN 2641-908X',
    plateCaption:
      'Cúpula Óptica y Milimétrica de Alta Altitud · Cota 2.840 m · Seeing 0,42″',
    plateAlt:
      'Cúpula de observatorio astronómico contemporáneo a gran altitud bajo un cielo nocturno azul marino profundo',
    metrics: {
      schwarzschildLabel: 'ESCALA DE SCHWARZSCHILD',
      schwarzschildUnit: 'km / M☉',
      kerrLabel: 'EFICIENCIA MÁX. DE KERR',
      kerrUnit: '% mc²',
      vlbiLabel: 'RESOLUCIÓN DE RED VLBI',
      vlbiUnit: 'μas @ 230 GHz',
      epochLabel: 'ÉPOCA ASTROMÉTRICA',
      epochUnit: 'ICRS',
    },
  },
  observatory: {
    kicker: 'N.º 02 · SIMULACIÓN INTERACTIVA · MÉTRICA DE KERR',
    titlePrefix: 'Observatorio del',
    titleItalic: 'disco de acreción',
    titleSuffix: 'relativista',
    pauseFlow: 'Pausar flujo orbital',
    resumeFlow: 'Reanudar flujo orbital',
    reset: 'Restablecer',
    physicalParameters: 'PARÁMETROS FÍSICOS',
    customMetric: 'Métrica personalizada',
    calibrationPresets: 'PREAJUSTES DE CALIBRACIÓN',
    presets: {
      m87: 'M87*',
      sgra: 'Sgr A*',
      cygx1: 'Cygnus X-1',
      extremal: 'Kerr extremo',
    },
    spinLabel: 'Espín adimensional',
    spinRetro: '−0,998 (Retrógrado)',
    spinPro: '+0,998 (Prógrado)',
    inclinationLabel: 'Inclinación del observador',
    inclinationFaceOn: '5° Frontal',
    inclinationEdgeOn: '85° De perfil',
    accretionLabel: 'Tasa de acreción',
    observingBand: 'BANDA DE OBSERVACIÓN',
    diagnosticOverlays: 'CAPAS DE DIAGNÓSTICO',
    metricGrid: 'Retícula métrica de Boyer–Lindquist',
    dopplerVectors: 'Vectores de velocidad Doppler',
    on: 'ACTIVO',
    off: 'INACTIVO',
    readouts: {
      isco: 'Radio ISCO (r_ISCO)',
      photonCapture: 'Captura fotónica (b_c)',
      peakTemp: 'Temp. de brillo máxima',
      dopplerRatio: 'Razón de refuerzo Doppler',
    },
    canvas: {
      figPrefix: 'FIG. 01',
      moveCursorHint: 'MUEVA EL CURSOR PARA SONDEAR LA MÉTRICA DEL ESPACIOTEMPO',
      shadowRegion: 'REGIÓN: SOMBRA DE CAPTURA FOTÓNICA',
      dopplerLabel: 'FACTOR g',
      blueshiftLegend: 'CORRIMIENTO AL AZUL (g > 1)',
      redshiftLegend: 'CORRIMIENTO AL ROJO (g < 1)',
      approachingVec: 'ACERCÁNDOSE (g > 1)',
      recedingVec: 'ALEJÁNDOSE (g < 1)',
      scaleUnit: '5 r_g (GM/c²)',
      ariaLabel:
        'Visualización interactiva del disco de acreción relativista de un agujero negro de Kerr',
      captionPrefix:
        'Simulación Fig. 01 — Integración kepleriana de plasma en tiempo real con lente gravitacional de primer orden en el anillo fotónico e invariante de Liouville',
      captionMiddle: 'g³',
      captionSuffix: 'para la colimación de intensidad.',
    },
    charts: {
      radialKicker: 'FIG. 02A · PERFIL DE NOVIKOV–THORNE',
      radialTitle: 'Emisividad superficial radial',
      radialFluxLegend: 'Flujo F(r)',
      radialTempLegend: 'Temperatura T(r)',
      spectralKicker: 'FIG. 02B · ESPECTROSCOPÍA RELATIVISTA',
      spectralTitle: 'Línea ensanchada por efecto Doppler',
      spectralAsymmetry: 'asimetría',
      spectralLegend: 'Ala al rojo (E/E₀ < 1) · Pico al azul (E/E₀ > 1)',
      spectralRest: 'Reposo: 1,00',
    },
  },
  equations: {
    kicker: 'N.º 03 · MARCO TEÓRICO · COORDENADAS DE BOYER–LINDQUIST',
    titlePrefix: 'Curvatura métrica y',
    titleItalic: 'transferencia radiativa',
    paragraph1Part1:
      'En las inmediaciones de una masa compacta en rotación, el espaciotiempo deja de ser estático. El término métrico no diagonal',
    paragraph1Part2:
      'arrastra los marcos inerciales en el sentido del momento angular del agujero negro, contrayendo la órbita circular estable más interna para plasma prógrado y elevando la eficiencia de ligadura gravitacional hasta un 42,1%.',
    paragraph2Part1:
      'Los fotones emitidos desde el disco interno recorren geodésicas nulas fuertemente curvadas antes de alcanzar a un observador lejano. A lo largo de cada rayo, el invariante de intensidad específica',
    paragraph2Part2:
      'amplifica la emisión en el limbo que se aproxima mientras desplaza al rojo el flujo que se aleja tras la sombra de captura fotónica.',
    plateCaption:
      'Banco óptico criogénico de retardo de fase · Combinador interferométrico',
    plateAlt:
      'Espejos interferométricos ópticos de precisión y monturas de aluminio anodizado oscuro en un laboratorio de instrumentación',
    livePrefix: 'EN VIVO',
    eq1: {
      label: 'ECUACIÓN 01 · ELEMENTO DE LÍNEA DE KERR Y ARRASTRE DE MARCOS',
      bodyPart1: 'Donde',
      bodyAnd: 'y',
      bodyPart2: 'Con el espín actual',
      bodyPart3: 'el horizonte de sucesos exterior se sitúa en',
    },
    eq2: {
      label: 'ECUACIÓN 02 · ISCO DE BARDEEN–PRESS–TEUKOLSKY',
      bodyPart1:
        'Define la frontera interna de la acreción kepleriana estable. Pasar de rotación retrógrada (9,00 r_g) a prógrada extrema comprime el borde interno del disco hacia el horizonte, elevando la eficiencia radiativa hasta',
      bodyPart2: '.',
    },
    eq3: {
      label: 'ECUACIÓN 03 · INVARIANTE RELATIVISTA DE LIOUVILLE',
      bodyPart1:
        'La colimación Doppler relativista escala el brillo superficial bolométrico según',
      bodyOr: '(o',
      bodyPart2: 'integrado en frecuencia). Con una inclinación de observación',
      bodyPart3:
        'el limbo occidental que se aproxima domina el flujo integrado.',
    },
  },
  catalog: {
    kicker: 'N.º 04 · ARCHIVO OBSERVACIONAL · INTERFEROMETRÍA MILIMÉTRICA',
    titlePrefix: 'Catálogo de fuentes',
    titleItalic: 'a escala de horizonte',
    description:
      'Parámetros físicos seleccionados de campañas globales de interferometría de línea de base muy larga y espectroscopía de reflexión en rayos X. Seleccione cualquier fuente astronómica para examinar su ficha técnica o proyectar su geometría en el observatorio.',
    plateCaption:
      'Red interferométrica submilimétrica · Meseta de Chajnantor, 5.058 m',
    plateAlt:
      'Conjunto de radiotelescopios interferométricos de ondas milimétricas en una meseta desértica al crepúsculo',
    categories: {
      all: 'Todas las fuentes',
      agn: 'AGN supermasivos',
      galactic: 'Centro Galáctico',
      xrb: 'Binarias de rayos X',
    },
    showingCount: 'MOSTRANDO {visible} DE {total} FUENTES',
    headers: {
      source: 'FUENTE',
      class: 'CLASE',
      mass: 'MASA',
      spin: 'ESPÍN a*',
      inclination: 'INCL.',
      shadow: 'SOMBRA',
    },
    activeInModel: 'Activo en el modelo',
    metadataLabel: 'METADATOS TÉCNICOS',
    coordinatesLabel: 'Coordenadas (J2000)',
    distanceLabel: 'Distancia de luminosidad',
    epochLabel: 'Época de observación',
    accretionLabel: 'Tasa de acreción',
    loadTargetBtn: 'Cargar fuente en el simulador',
    loadedNoticePrefix: 'Parámetros de',
    loadedNoticeSuffix: 'cargados en la consola del observatorio.',
    dismissNotice: 'Cerrar',
    targets: {
      m87: {
        name: 'M87*',
        designation: 'Núcleo NGC 4486',
        categoryLabel: 'AGN supermasivos',
        notes:
          'Núcleo galáctico activo de baja luminosidad en Virgo A que expulsa un chorro de plasma relativista de 1,5 kpc. Presenta una marcada asimetría de brillo meridional debida a la colimación Doppler prógrada.',
      },
      sgra: {
        name: 'Sagitario A*',
        designation: 'Centro Galáctico',
        categoryLabel: 'Centro Galáctico',
        notes:
          'Fuente compacta de radio en el centro dinámico de la Vía Láctea. Exhibe una rápida variabilidad intradiaria en horizontes submilimétricos en escalas de 4 a 30 minutos.',
      },
      cygx1: {
        name: 'Cygnus X-1',
        designation: 'HDE 226868',
        categoryLabel: 'Binarias de rayos X',
        notes:
          'Sistema binario de rayos X de alta masa con un espín prógrado casi extremo medido mediante espectroscopía de reflexión relativista Fe Kα y ajuste de continuo térmico.',
      },
      m104: {
        name: 'Núcleo M104',
        designation: 'Galaxia del Sombrero',
        categoryLabel: 'AGN supermasivos',
        notes:
          'Núcleo LINER lenticular observado casi de perfil. Su alta inclinación amplifica la lente gravitacional del disco lejano sobre la sombra fotónica y genera un contraste Doppler bilateral extremo.',
      },
      cena: {
        name: 'Centaurus A',
        designation: 'NGC 5128',
        categoryLabel: 'AGN supermasivos',
        notes:
          'La galaxia activa intensa en radio más cercana, con colimación de chorro brillante en los bordes hasta 0,014 pc. Modelada aquí con momento angular orbital retrógrado.',
      },
      grs1915: {
        name: 'GRS 1915+105',
        designation: 'V1487 Aquilae',
        categoryLabel: 'Binarias de rayos X',
        notes:
          'Microcuásar galáctico con oscilaciones de ciclo límite de gran amplitud en rayos X y eyecciones superlumínicas en radio próximas al régimen de acreción de Eddington.',
      },
    },
  },
  download: {
    kicker: 'N.º 05 · INSTRUMENTO DE ESCRITORIO · DISTRIBUCIÓN BINARIA',
    titlePrefix: 'Descargar el',
    titleItalic: 'Laboratorio',
    comingSoonHeading: 'EL LABORATORIO ESTÁ TOMANDO FORMA.',
    comingSoonBody:
      'La aplicación de escritorio Schwarzschild se encuentra actualmente en desarrollo. La primera versión pública llevará el trazado de rayos relativista y la visualización interactiva de agujeros negros a su escritorio.',
    availableHeading: 'INSTRUMENTO DE ESCRITORIO LISTO PARA DISTRIBUCIÓN.',
    availableBody:
      'Laboratorio Schwarzschild integra geodésicas nulas retrógradas en tiempo real sobre hardware GPU dedicado, permitiendo la inspección continua de la geometría de acreción de Kerr, anillos fotónicos y espectros radiativos.',
    releasePanelTitle: 'ESPECIFICACIÓN DE LANZAMIENTO',
    statusLabel: 'Estado de lanzamiento',
    statusComingSoon: 'Próximamente',
    statusAvailable: 'Disponible',
    platformLabel: 'Plataforma objetivo',
    architectureLabel: 'Implementación',
    graphicsApiLabel: 'Motor gráfico',
    expectedReleaseLabel: 'Fecha prevista de lanzamiento',
    versionLabel: 'Versión',
    releaseDateLabel: 'Fecha de publicación',
    fileSizeLabel: 'Tamaño del paquete',
    osLabel: 'Sistema operativo compatible',
    requirementsLabel: 'REQUISITOS MÍNIMOS DEL SISTEMA',
    downloadUnavailableBtn: 'Descarga no disponible',
    downloadUnavailableHint:
      'Los binarios públicos para Windows x64 se distribuirán mediante GitHub Releases una vez verificada y firmada la primera compilación.',
    downloadAvailableBtn: 'Descargar para Windows (x64)',
    sourceCodeLink: 'Ver repositorio de código fuente',
    releaseNotesLink: 'Leer notas de la versión',
    roadmapTitle: 'HOJA DE RUTA DE INGENIERÍA',
    roadmapStatusLabels: {
      complete: 'Completado',
      'in-progress': 'En curso',
      scheduled: 'Programado',
      pending: 'Pendiente',
    },
    roadmapMilestones: [
      {
        index: '01',
        title: 'Integrador geodésico simpléctico de Kerr',
        detail:
          'Solucionador de rayos nulos Runge–Kutta de cuarto orden en coordenadas de Boyer–Lindquist.',
        status: 'complete',
      },
      {
        index: '02',
        title: 'Trazador por cómputo OpenGL 4.5',
        detail:
          'Pipeline de cómputo en GPU por teselas con búfer de acumulación en tiempo real.',
        status: 'in-progress',
      },
      {
        index: '03',
        title: 'Tablas espectrales de transferencia radiativa',
        detail:
          'Tablas precalculadas de emisividad Novikov–Thorne y corrimiento Doppler.',
        status: 'scheduled',
      },
      {
        index: '04',
        title: 'Empaquetado Win64 y publicación en GitHub',
        detail:
          'Verificación del binario autónomo C++20 y manifiesto de sumas SHA-256.',
        status: 'pending',
      },
    ],
    distributionNote:
      'Los artefactos binarios se alojan de forma externa en GitHub Releases y no se empaquetan dentro del sitio web.',
  },
  footer: {
    brand: 'Laboratorio Schwarzschild',
    subtitle: 'Revista de Astrofísica Relativista · Monografía N.º 01',
    simulator: 'Simulador',
    equations: 'Ecuaciones',
    catalog: 'Catálogo',
    download: 'Descargar',
    returnToZenith: 'Volver al cenit ↑',
  },
};
