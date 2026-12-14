export type Locale = 'en' | 'es';

export type RoadmapItemStatus = 'complete' | 'in-progress' | 'scheduled' | 'pending';

export interface RoadmapMilestone {
  index: string;
  title: string;
  detail: string;
  status: RoadmapItemStatus;
}

export interface TranslationDictionary {
  meta: {
    title: string;
  };
  nav: {
    brand: string;
    monograph: string;
    observatory: string;
    equations: string;
    catalog: string;
    download: string;
    inspectParameters: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    abstract: string;
    primaryCta: string;
    secondaryCta: string;
    authors: string;
    division: string;
    issn: string;
    plateCaption: string;
    plateAlt: string;
    metrics: {
      schwarzschildLabel: string;
      schwarzschildUnit: string;
      kerrLabel: string;
      kerrUnit: string;
      vlbiLabel: string;
      vlbiUnit: string;
      epochLabel: string;
      epochUnit: string;
    };
  };
  observatory: {
    kicker: string;
    titlePrefix: string;
    titleItalic: string;
    titleSuffix: string;
    pauseFlow: string;
    resumeFlow: string;
    reset: string;
    physicalParameters: string;
    customMetric: string;
    calibrationPresets: string;
    presets: {
      m87: string;
      sgra: string;
      cygx1: string;
      extremal: string;
    };
    spinLabel: string;
    spinRetro: string;
    spinPro: string;
    inclinationLabel: string;
    inclinationFaceOn: string;
    inclinationEdgeOn: string;
    accretionLabel: string;
    observingBand: string;
    diagnosticOverlays: string;
    metricGrid: string;
    dopplerVectors: string;
    on: string;
    off: string;
    readouts: {
      isco: string;
      photonCapture: string;
      peakTemp: string;
      dopplerRatio: string;
    };
    canvas: {
      figPrefix: string;
      moveCursorHint: string;
      shadowRegion: string;
      dopplerLabel: string;
      blueshiftLegend: string;
      redshiftLegend: string;
      approachingVec: string;
      recedingVec: string;
      scaleUnit: string;
      ariaLabel: string;
      captionPrefix: string;
      captionMiddle: string;
      captionSuffix: string;
    };
    charts: {
      radialKicker: string;
      radialTitle: string;
      radialFluxLegend: string;
      radialTempLegend: string;
      spectralKicker: string;
      spectralTitle: string;
      spectralAsymmetry: string;
      spectralLegend: string;
      spectralRest: string;
    };
  };
  equations: {
    kicker: string;
    titlePrefix: string;
    titleItalic: string;
    paragraph1Part1: string;
    paragraph1Part2: string;
    paragraph2Part1: string;
    paragraph2Part2: string;
    plateCaption: string;
    plateAlt: string;
    livePrefix: string;
    eq1: {
      label: string;
      bodyPart1: string;
      bodyAnd: string;
      bodyPart2: string;
      bodyPart3: string;
    };
    eq2: {
      label: string;
      bodyPart1: string;
      bodyPart2: string;
    };
    eq3: {
      label: string;
      bodyPart1: string;
      bodyOr: string;
      bodyPart2: string;
      bodyPart3: string;
    };
  };
  catalog: {
    kicker: string;
    titlePrefix: string;
    titleItalic: string;
    description: string;
    plateCaption: string;
    plateAlt: string;
    categories: {
      all: string;
      agn: string;
      galactic: string;
      xrb: string;
    };
    showingCount: string;
    headers: {
      source: string;
      class: string;
      mass: string;
      spin: string;
      inclination: string;
      shadow: string;
    };
    activeInModel: string;
    metadataLabel: string;
    coordinatesLabel: string;
    distanceLabel: string;
    epochLabel: string;
    accretionLabel: string;
    loadTargetBtn: string;
    loadedNoticePrefix: string;
    loadedNoticeSuffix: string;
    dismissNotice: string;
    targets: Record<
      string,
      {
        name: string;
        designation: string;
        categoryLabel: string;
        notes: string;
      }
    >;
  };
  download: {
    kicker: string;
    titlePrefix: string;
    titleItalic: string;
    comingSoonHeading: string;
    comingSoonBody: string;
    availableHeading: string;
    availableBody: string;
    releasePanelTitle: string;
    statusLabel: string;
    statusComingSoon: string;
    statusAvailable: string;
    platformLabel: string;
    architectureLabel: string;
    graphicsApiLabel: string;
    expectedReleaseLabel: string;
    versionLabel: string;
    releaseDateLabel: string;
    fileSizeLabel: string;
    osLabel: string;
    requirementsLabel: string;
    downloadUnavailableBtn: string;
    downloadUnavailableHint: string;
    downloadAvailableBtn: string;
    sourceCodeLink: string;
    releaseNotesLink: string;
    roadmapTitle: string;
    roadmapStatusLabels: Record<RoadmapItemStatus, string>;
    roadmapMilestones: RoadmapMilestone[];
    distributionNote: string;
  };
  footer: {
    brand: string;
    subtitle: string;
    simulator: string;
    equations: string;
    catalog: string;
    download: string;
    returnToZenith: string;
  };
}
