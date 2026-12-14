import { TranslationDictionary } from './types';

export const en: TranslationDictionary = {
  meta: {
    title: 'Schwarzschild Laboratory — Relativistic Accretion & Horizon-Scale Astrophysics',
  },
  nav: {
    brand: 'Schwarzschild Laboratory',
    monograph: 'Monograph',
    observatory: 'Observatory',
    equations: 'Equations',
    catalog: 'Catalog',
    download: 'Download',
    inspectParameters: 'Inspect Parameters',
    languageLabel: 'Switch language',
  },
  hero: {
    kicker: 'NO. 01 · VOL. XIV · MONOGRAPH SERIES · 40°14′N 105°31′W',
    headlinePrefix: 'On the Geometry of Luminous',
    headlineItalic: 'Accretion',
    headlineSuffix: '& Horizon-Scale Light',
    abstract:
      'An observational treatise and real-time relativistic transfer console examining how Kerr frame-dragging, Doppler beaming, and photon-ring lensing sculpt the observable emission around supermassive compact objects.',
    primaryCta: 'Launch Disk Model',
    secondaryCta: 'Read Field Equations',
    authors: 'Authors: H. Lindqvist · K. Takahashi · M. Vance',
    division: 'Relativistic Ray Tracing & Interferometry Division',
    issn: 'ISSN 2641-908X',
    plateCaption:
      'High-Altitude Millimeter & Optical Dome · Elevation 2,840 m · Seeing 0.42″',
    plateAlt:
      'Contemporary astronomical observatory dome at high altitude under deep navy night sky',
    metrics: {
      schwarzschildLabel: 'SCHWARZSCHILD SCALE',
      schwarzschildUnit: 'km / M☉',
      kerrLabel: 'MAX KERR EFFICIENCY',
      kerrUnit: '% mc²',
      vlbiLabel: 'VLBI ARRAY RESOLUTION',
      vlbiUnit: 'μas @ 230 GHz',
      epochLabel: 'ASTROMETRIC EPOCH',
      epochUnit: 'ICRS',
    },
  },
  observatory: {
    kicker: 'NO. 02 · INTERACTIVE SIMULATION · KERR SPACETIME METRIC',
    titlePrefix: 'Relativistic',
    titleItalic: 'Accretion Disk',
    titleSuffix: 'Observatory',
    pauseFlow: 'Pause Orbital Flow',
    resumeFlow: 'Resume Orbital Flow',
    reset: 'Reset',
    physicalParameters: 'PHYSICAL PARAMETERS',
    customMetric: 'Custom Metric',
    calibrationPresets: 'CALIBRATION PRESETS',
    presets: {
      m87: 'M87*',
      sgra: 'Sgr A*',
      cygx1: 'Cygnus X-1',
      extremal: 'Extremal Kerr',
    },
    spinLabel: 'Dimensionless Spin',
    spinRetro: '−0.998 (Retro)',
    spinPro: '+0.998 (Pro)',
    inclinationLabel: 'Observer Inclination',
    inclinationFaceOn: '5° Face-on',
    inclinationEdgeOn: '85° Edge-on',
    accretionLabel: 'Accretion Rate',
    observingBand: 'OBSERVING BAND',
    diagnosticOverlays: 'DIAGNOSTIC OVERLAYS',
    metricGrid: 'Boyer–Lindquist Metric Grid',
    dopplerVectors: 'Doppler Velocity Vectors',
    on: 'ON',
    off: 'OFF',
    readouts: {
      isco: 'ISCO Radius (r_ISCO)',
      photonCapture: 'Photon Capture (b_c)',
      peakTemp: 'Peak Brightness Temp',
      dopplerRatio: 'Doppler Boost Ratio',
    },
    canvas: {
      figPrefix: 'FIG. 01',
      moveCursorHint: 'MOVE CURSOR TO PROBE SPACETIME METRIC',
      shadowRegion: 'REGION: PHOTON CAPTURE SHADOW',
      dopplerLabel: 'DOPPLER g',
      blueshiftLegend: 'BLUESHIFT (g > 1)',
      redshiftLegend: 'REDSHIFT (g < 1)',
      approachingVec: 'APPROACHING (g > 1)',
      recedingVec: 'RECEDING (g < 1)',
      scaleUnit: '5 r_g (GM/c²)',
      ariaLabel:
        'Interactive relativistic Kerr black hole accretion disk visualization',
      captionPrefix:
        'Simulation Fig. 01 — Real-time Keplerian plasma integration with first-order photon-ring gravitational lensing and Liouville',
      captionMiddle: 'g³',
      captionSuffix: 'intensity beaming.',
    },
    charts: {
      radialKicker: 'FIG. 02A · NOVIKOV–THORNE PROFILE',
      radialTitle: 'Radial Surface Emissivity',
      radialFluxLegend: 'Flux F(r)',
      radialTempLegend: 'Temperature T(r)',
      spectralKicker: 'FIG. 02B · RELATIVISTIC SPECTROSCOPY',
      spectralTitle: 'Doppler-Broadened Line',
      spectralAsymmetry: 'asymmetry',
      spectralLegend: 'Redshift Wing (E/E₀ < 1) · Blue Horn (E/E₀ > 1)',
      spectralRest: 'Rest: 1.00',
    },
  },
  equations: {
    kicker: 'NO. 03 · THEORETICAL FRAMEWORK · BOYER–LINDQUIST COORDINATES',
    titlePrefix: 'Metric Curvature &',
    titleItalic: 'Radiative Transfer',
    paragraph1Part1:
      'Near a rotating compact mass, spacetime ceases to be static. The off-diagonal metric term',
    paragraph1Part2:
      'drags inertial frames in the sense of the black hole’s angular momentum, shrinking the innermost stable circular orbit for prograde plasma and elevating gravitational binding efficiency up to 42.1%.',
    paragraph2Part1:
      'Photons emitted from the inner disk traverse strongly curved null geodesics before reaching a distant observer. Along each ray, the specific intensity invariant',
    paragraph2Part2:
      'amplifies emission on the approaching limb while redshifting the receding flow behind the photon capture shadow.',
    plateCaption:
      'Cryogenic Phase-Delay Optical Bench · Interferometric Beam Combiner',
    plateAlt:
      'Precision optical interferometer mirrors and dark anodized aluminum mounts inside an instrumentation laboratory',
    livePrefix: 'LIVE',
    eq1: {
      label: 'EQUATION 01 · KERR LINE ELEMENT & FRAME DRAGGING',
      bodyPart1: 'Where',
      bodyAnd: 'and',
      bodyPart2: 'At current spin',
      bodyPart3: 'the outer event horizon settles at',
    },
    eq2: {
      label: 'EQUATION 02 · BARDEEN–PRESS–TEUKOLSKY ISCO',
      bodyPart1:
        'Defines the inner boundary of stable Keplerian accretion. Moving from retrograde (9.00 r_g) to extremal prograde rotation compresses the inner disk edge toward the horizon, raising radiative efficiency to',
      bodyPart2: '.',
    },
    eq3: {
      label: 'EQUATION 03 · RELATIVISTIC LIOUVILLE INVARIANT',
      bodyPart1:
        'Relativistic Doppler beaming scales bolometric surface brightness by',
      bodyOr: '(or',
      bodyPart2: 'integrated over frequency). At observer inclination',
      bodyPart3: 'the approaching western limb dominates the integrated flux.',
    },
  },
  catalog: {
    kicker: 'NO. 04 · OBSERVATIONAL ARCHIVE · MILLIMETER INTERFEROMETRY',
    titlePrefix: 'Horizon-Scale',
    titleItalic: 'Target Catalog',
    description:
      'Curated physical parameters from global Very Long Baseline Interferometry campaigns and X-ray reflection spectroscopy. Select any astronomical source below to inspect its archival dossier or project its geometry into the observatory canvas.',
    plateCaption:
      'Submillimeter Interferometric Baseline Array · Chajnantor Plateau, 5,058 m',
    plateAlt:
      'Millimeter-wave radio telescope interferometer dish array on a high desert plateau at twilight',
    categories: {
      all: 'All Targets',
      agn: 'Supermassive AGN',
      galactic: 'Galactic Center',
      xrb: 'X-Ray Binaries',
    },
    showingCount: 'SHOWING {visible} OF {total} SOURCES',
    headers: {
      source: 'SOURCE',
      class: 'CLASS',
      mass: 'MASS',
      spin: 'SPIN a*',
      inclination: 'INCL.',
      shadow: 'SHADOW',
    },
    activeInModel: 'Active in Model',
    metadataLabel: 'TECHNICAL METADATA',
    coordinatesLabel: 'Coordinates (J2000)',
    distanceLabel: 'Luminosity Distance',
    epochLabel: 'Observing Epoch',
    accretionLabel: 'Accretion Rate',
    loadTargetBtn: 'Load Target into Simulator',
    loadedNoticePrefix: 'Loaded parameters for',
    loadedNoticeSuffix: 'into the observatory console.',
    dismissNotice: 'Dismiss',
    targets: {
      m87: {
        name: 'M87*',
        designation: 'NGC 4486 Core',
        categoryLabel: 'Supermassive AGN',
        notes:
          'Low-luminosity active galactic nucleus in Virgo A launching a 1.5 kpc relativistic plasma jet. Pronounced southern brightness asymmetry driven by prograde Doppler beaming.',
      },
      sgra: {
        name: 'Sagittarius A*',
        designation: 'Galactic Center',
        categoryLabel: 'Galactic Center',
        notes:
          'Compact radio source at the Milky Way dynamical center. Rapid intraday variability across submillimeter horizons on timescales of 4–30 minutes.',
      },
      cygx1: {
        name: 'Cygnus X-1',
        designation: 'HDE 226868',
        categoryLabel: 'X-Ray Binaries',
        notes:
          'High-mass X-ray binary system exhibiting a near-extremal prograde spin measured via relativistic Fe Kα reflection spectroscopy and thermal continuum fitting.',
      },
      m104: {
        name: 'M104 Core',
        designation: 'Sombrero AGN',
        categoryLabel: 'Supermassive AGN',
        notes:
          'Nearly edge-on lenticular LINER nucleus. High inclination amplifies gravitational lensing of the far disk over the photon shadow and produces extreme bilateral Doppler contrast.',
      },
      cena: {
        name: 'Centaurus A',
        designation: 'NGC 5128',
        categoryLabel: 'Supermassive AGN',
        notes:
          'Nearest radio-loud active galaxy displaying limb-brightened jet collimation down to 0.014 pc. Modeled here with retrograde orbital angular momentum.',
      },
      grs1915: {
        name: 'GRS 1915+105',
        designation: 'V1487 Aquilae',
        categoryLabel: 'X-Ray Binaries',
        notes:
          'Galactic microquasar exhibiting high-amplitude X-ray limit-cycle oscillations and superluminal radio ejections near the Eddington accretion regime.',
      },
    },
  },
  download: {
    kicker: 'NO. 05 · DESKTOP INSTRUMENT · BINARY DISTRIBUTION',
    titlePrefix: 'Download the',
    titleItalic: 'Laboratory',
    comingSoonHeading: 'THE LABORATORY IS TAKING SHAPE.',
    comingSoonBody:
      'The Schwarzschild desktop application is currently under development. The first public release will bring relativistic ray tracing and interactive black hole visualization to your desktop.',
    availableHeading: 'NATIVE DESKTOP INSTRUMENT READY FOR DISTRIBUTION.',
    availableBody:
      'Schwarzschild Laboratory integrates backward null geodesics in real time on dedicated GPU hardware, enabling continuous inspection of Kerr accretion geometry, photon rings, and radiative spectra.',
    releasePanelTitle: 'RELEASE SPECIFICATION',
    statusLabel: 'Release status',
    statusComingSoon: 'Coming Soon',
    statusAvailable: 'Available',
    platformLabel: 'Target platform',
    architectureLabel: 'Implementation',
    graphicsApiLabel: 'Graphics pipeline',
    expectedReleaseLabel: 'Expected release date',
    versionLabel: 'Version',
    releaseDateLabel: 'Release date',
    fileSizeLabel: 'Archive size',
    osLabel: 'Supported operating system',
    requirementsLabel: 'MINIMUM SYSTEM REQUIREMENTS',
    downloadUnavailableBtn: 'Download Unavailable',
    downloadUnavailableHint:
      'Public Windows x64 binaries will be distributed through GitHub Releases once the first milestone build is signed.',
    downloadAvailableBtn: 'Download for Windows (x64)',
    sourceCodeLink: 'View Source Repository',
    releaseNotesLink: 'Read Release Notes',
    roadmapTitle: 'ENGINEERING ROADMAP',
    roadmapStatusLabels: {
      complete: 'Complete',
      'in-progress': 'In Progress',
      scheduled: 'Scheduled',
      pending: 'Pending',
    },
    roadmapMilestones: [
      {
        index: '01',
        title: 'Symplectic Kerr Geodesic Integrator',
        detail: 'Fourth-order Runge–Kutta null-ray solver in Boyer–Lindquist coordinates.',
        status: 'complete',
      },
      {
        index: '02',
        title: 'OpenGL 4.5 Compute Ray Tracer',
        detail: 'Tile-based GPU compute pipeline with real-time accumulation buffer.',
        status: 'in-progress',
      },
      {
        index: '03',
        title: 'Spectral Radiative Transfer LUTs',
        detail: 'Precomputed Novikov–Thorne emissivity and Doppler-shift lookup tables.',
        status: 'scheduled',
      },
      {
        index: '04',
        title: 'Win64 Packaging & GitHub Release',
        detail: 'Standalone C++20 binary verification and SHA-256 checksum manifest.',
        status: 'pending',
      },
    ],
    distributionNote:
      'Binary artifacts are hosted externally via GitHub Releases rather than bundled with the web publication.',
  },
  footer: {
    brand: 'Schwarzschild Laboratory',
    subtitle: 'Journal of Relativistic Astrophysics · Monograph No. 01',
    simulator: 'Simulator',
    equations: 'Equations',
    catalog: 'Catalog',
    download: 'Download',
    returnToZenith: 'Return to Zenith ↑',
  },
};
