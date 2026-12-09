export type RGB = [number, number, number];

export type AvengersEffect =
  | 'arcreactor'
  | 'shield'
  | 'mjolnir'
  | 'eldritch'
  | 'wakanda'
  | 'infinity';

export type ComponentLayout =
  | 'crest-frame'
  | 'faceted-slab'
  | 'astral-pill'
  | 'botanical-dock'
  | 'parchment-folio'
  | 'patronus-orb';

export type AvengersFilter = 'all' | 'tech' | 'heroes' | 'cosmic';

export interface ColorStop {
  t: number;
  rgb: RGB;
}

export interface VariationTheme {
  isLight: boolean;
  stageBg: string;
  cardIdleBg: string;
  cardVoiceBg: string;
  cardIdleGradient: string;
  cardVoiceGradient: string;
  inputWellBg: string;
  inputWellBorder: string;
  emblemColor: string;
  cardBorder: string;
  cardHoverBorder: string;
  cardActiveBorder: string;
  bezelTint: string;
  ornamentColor: string;
  dividerColor: string;
  dockBg: string;
  buttonBg: string;
  buttonHoverBg: string;
  buttonBorder: string;
  buttonText: string;
  buttonMutedText: string;
  activeMicBg: string;
  activeMicBorder: string;
  activeMicGlow: string;
  activeMicRing: string;
  inputText: string;
  placeholderText: string;
  interimText: string;
  popoverBg: string;
  popoverBorder: string;
  popoverItemHover: string;
  popoverItemActive: string;
  cardShadow: string;
}

export interface VariationPalette {
  listeningStops: ColorStop[];
  plumeStops: ColorStop[];
  voiceStops: ColorStop[];
  baseGlowRgb: RGB;
  spireGlowRgb: RGB;
  voiceGlowRgb: RGB;
  coreMixRgb: RGB;
  accentRgb: RGB;
}

export interface VariationConfig {
  id: string;
  index: string;
  name: string;
  heroGroupLabel: string;
  componentStyleLabel: string;
  barKicker: string;
  idlePlaceholder: string;
  listeningPlaceholder: string;
  filterGroup: Exclude<AvengersFilter, 'all'>;
  avengersEffect: AvengersEffect;
  componentLayout: ComponentLayout;
  useDisplayTranscript: boolean;
  defaultPrompt: string;
  agentModes: string[];
  theme: VariationTheme;
  palette: VariationPalette;
}

export const AVENGERS_VARIATIONS: VariationConfig[] = [
  {
    id: 'iron-man-arc',
    index: '01',
    name: 'Iron Man Arc Reactor',
    heroGroupLabel: 'Stark Tech',
    componentStyleLabel: 'Stark crimson HUD bar · Arc core coils',
    barKicker: 'Stark Mark 85',
    idlePlaceholder: 'Ask J.A.R.V.I.S. anything...',
    listeningPlaceholder: 'F.R.I.D.A.Y. listening...',
    filterGroup: 'tech',
    avengersEffect: 'arcreactor',
    componentLayout: 'crest-frame',
    useDisplayTranscript: false,
    defaultPrompt: 'Run diagnostics on the Mark 85\nflight stabilizers and power core',
    agentModes: ['Diagnostics', 'Flight', 'Armor', 'HUD'],
    theme: {
      isLight: false,
      stageBg: '#09070a',
      cardIdleBg: '#190d11',
      cardVoiceBg: '#130a0e',
      cardIdleGradient:
        'linear-gradient(148deg, #2b1016 0%, #190d12 52%, #0e1720 100%)',
      cardVoiceGradient:
        'linear-gradient(155deg, #240d13 0%, #130b10 54%, #0b151e 100%)',
      inputWellBg: 'rgba(11, 20, 29, 0.56)',
      inputWellBorder: 'rgba(56, 189, 248, 0.24)',
      emblemColor: '#7dd3fc',
      cardBorder: 'rgba(245, 178, 62, 0.28)',
      cardHoverBorder: 'rgba(125, 211, 252, 0.44)',
      cardActiveBorder: 'rgba(56, 189, 248, 0.66)',
      bezelTint: 'rgba(245, 178, 62, 0.045)',
      ornamentColor: 'rgba(245, 178, 62, 0.62)',
      dividerColor: 'rgba(56, 189, 248, 0.18)',
      dockBg: 'rgba(16, 11, 14, 0.68)',
      buttonBg: '#2e151b',
      buttonHoverBg: '#3c1b23',
      buttonBorder: 'rgba(245, 178, 62, 0.3)',
      buttonText: '#f4f9ff',
      buttonMutedText: '#bce0f7',
      activeMicBg: '#0e3c54',
      activeMicBorder: 'rgba(125, 211, 252, 0.82)',
      activeMicGlow: '0 0 26px rgba(56, 189, 248, 0.5)',
      activeMicRing: 'rgba(56, 189, 248, 0.6)',
      inputText: '#edf7ff',
      placeholderText: '#9aaec2',
      interimText: '#7dd3fc',
      popoverBg: '#211116',
      popoverBorder: 'rgba(245, 178, 62, 0.28)',
      popoverItemHover: 'rgba(56, 189, 248, 0.1)',
      popoverItemActive: 'rgba(56, 189, 248, 0.2)',
      cardShadow: '0 26px 68px rgba(0, 0, 0, 0.82)',
    },
    palette: {
      listeningStops: [
        {t: 0.08, rgb: [185, 28, 28]},
        {t: 0.3, rgb: [245, 158, 11]},
        {t: 0.52, rgb: [56, 189, 248]},
        {t: 0.74, rgb: [186, 230, 253]},
        {t: 0.92, rgb: [220, 38, 38]},
      ],
      plumeStops: [
        {t: 0.0, rgb: [14, 165, 233]},
        {t: 0.48, rgb: [125, 211, 252]},
        {t: 0.82, rgb: [224, 242, 254]},
        {t: 1.0, rgb: [255, 255, 255]},
      ],
      voiceStops: [
        {t: 0.1, rgb: [14, 165, 233]},
        {t: 0.45, rgb: [56, 189, 248]},
        {t: 0.75, rgb: [245, 178, 62]},
        {t: 0.92, rgb: [186, 230, 253]},
      ],
      baseGlowRgb: [56, 189, 248],
      spireGlowRgb: [245, 178, 62],
      voiceGlowRgb: [125, 211, 252],
      coreMixRgb: [240, 249, 255],
      accentRgb: [251, 191, 36],
    },
  },
  {
    id: 'captain-shield',
    index: '02',
    name: 'Captain America Shield',
    heroGroupLabel: 'Tactical Leader',
    componentStyleLabel: 'Vibranium tactical bar · Shield rings',
    barKicker: 'Avengers Tactical',
    idlePlaceholder: 'Command Avengers team...',
    listeningPlaceholder: 'Receiving comms...',
    filterGroup: 'heroes',
    avengersEffect: 'shield',
    componentLayout: 'faceted-slab',
    useDisplayTranscript: false,
    defaultPrompt: 'Coordinate Avengers perimeter rally\npoints across Manhattan',
    agentModes: ['Tactical', 'Comms', 'Mission', 'Defense'],
    theme: {
      isLight: false,
      stageBg: '#070a12',
      cardIdleBg: '#10182a',
      cardVoiceBg: '#0d1423',
      cardIdleGradient:
        'linear-gradient(148deg, #172542 0%, #0f1728 58%, #211218 100%)',
      cardVoiceGradient:
        'linear-gradient(156deg, #14213b 0%, #0d1423 58%, #1d1016 100%)',
      inputWellBg: 'rgba(10, 16, 28, 0.56)',
      inputWellBorder: 'rgba(203, 213, 225, 0.2)',
      emblemColor: '#e2e8f0',
      cardBorder: 'rgba(203, 213, 225, 0.24)',
      cardHoverBorder: 'rgba(241, 245, 249, 0.4)',
      cardActiveBorder: 'rgba(220, 38, 38, 0.62)',
      bezelTint: 'rgba(203, 213, 225, 0.04)',
      ornamentColor: 'rgba(226, 232, 240, 0.52)',
      dividerColor: 'rgba(148, 163, 184, 0.18)',
      dockBg: 'rgba(10, 15, 26, 0.7)',
      buttonBg: '#1d2a44',
      buttonHoverBg: '#273859',
      buttonBorder: 'rgba(203, 213, 225, 0.24)',
      buttonText: '#f8fafc',
      buttonMutedText: '#cbd5e1',
      activeMicBg: '#881b21',
      activeMicBorder: 'rgba(248, 113, 113, 0.78)',
      activeMicGlow: '0 0 22px rgba(220, 38, 38, 0.45)',
      activeMicRing: 'rgba(248, 113, 113, 0.58)',
      inputText: '#f8fafc',
      placeholderText: '#8ea1bc',
      interimText: '#93c5fd',
      popoverBg: '#152038',
      popoverBorder: 'rgba(203, 213, 225, 0.24)',
      popoverItemHover: 'rgba(148, 163, 184, 0.12)',
      popoverItemActive: 'rgba(59, 130, 246, 0.24)',
      cardShadow: '0 24px 64px rgba(0, 0, 0, 0.82)',
    },
    palette: {
      listeningStops: [
        {t: 0.08, rgb: [185, 28, 28]},
        {t: 0.32, rgb: [226, 232, 240]},
        {t: 0.52, rgb: [37, 99, 235]},
        {t: 0.74, rgb: [226, 232, 240]},
        {t: 0.92, rgb: [220, 38, 38]},
      ],
      plumeStops: [
        {t: 0.0, rgb: [185, 28, 28]},
        {t: 0.5, rgb: [59, 130, 246]},
        {t: 0.85, rgb: [226, 232, 240]},
        {t: 1.0, rgb: [255, 255, 255]},
      ],
      voiceStops: [
        {t: 0.1, rgb: [220, 38, 38]},
        {t: 0.45, rgb: [59, 130, 246]},
        {t: 0.75, rgb: [226, 232, 240]},
        {t: 0.92, rgb: [220, 38, 38]},
      ],
      baseGlowRgb: [59, 130, 246],
      spireGlowRgb: [220, 38, 38],
      voiceGlowRgb: [148, 163, 184],
      coreMixRgb: [248, 250, 252],
      accentRgb: [239, 68, 68],
    },
  },
  {
    id: 'thor-mjolnir',
    index: '03',
    name: 'Thor Mjolnir & Lightning',
    heroGroupLabel: 'God of Thunder',
    componentStyleLabel: 'Forged Uru bar · Mjolnir & lightning',
    barKicker: 'God of Thunder',
    idlePlaceholder: 'Summon Mjolnir & thunder...',
    listeningPlaceholder: 'Channeling storm lightning...',
    filterGroup: 'heroes',
    avengersEffect: 'mjolnir',
    componentLayout: 'astral-pill',
    useDisplayTranscript: false,
    defaultPrompt: 'Summon Mjolnir and call down\nthe lightning of Asgard',
    agentModes: ['Thunder', 'Mjolnir', 'Bifrost', 'Asgard'],
    theme: {
      isLight: false,
      stageBg: '#060910',
      cardIdleBg: '#0e1624',
      cardVoiceBg: '#0a111d',
      cardIdleGradient:
        'linear-gradient(150deg, #1b283d 0%, #0f1726 52%, #1d111a 100%)',
      cardVoiceGradient:
        'linear-gradient(158deg, #172336 0%, #0c1321 54%, #180f18 100%)',
      inputWellBg: 'rgba(9, 17, 30, 0.62)',
      inputWellBorder: 'rgba(56, 189, 248, 0.34)',
      emblemColor: '#7dd3fc',
      cardBorder: 'rgba(125, 211, 252, 0.32)',
      cardHoverBorder: 'rgba(186, 230, 253, 0.56)',
      cardActiveBorder: 'rgba(56, 189, 248, 0.82)',
      bezelTint: 'rgba(56, 189, 248, 0.05)',
      ornamentColor: 'rgba(125, 211, 252, 0.68)',
      dividerColor: 'rgba(56, 189, 248, 0.22)',
      dockBg: 'rgba(10, 17, 30, 0.78)',
      buttonBg: '#18263d',
      buttonHoverBg: '#223554',
      buttonBorder: 'rgba(125, 211, 252, 0.34)',
      buttonText: '#f0f9ff',
      buttonMutedText: '#bae6fd',
      activeMicBg: '#0c4a6e',
      activeMicBorder: 'rgba(224, 242, 254, 0.88)',
      activeMicGlow: '0 0 28px rgba(56, 189, 248, 0.62)',
      activeMicRing: 'rgba(125, 211, 252, 0.72)',
      inputText: '#f0f9ff',
      placeholderText: '#8da9c9',
      interimText: '#7dd3fc',
      popoverBg: '#121e33',
      popoverBorder: 'rgba(125, 211, 252, 0.32)',
      popoverItemHover: 'rgba(56, 189, 248, 0.14)',
      popoverItemActive: 'rgba(56, 189, 248, 0.24)',
      cardShadow: '0 26px 70px rgba(2, 8, 22, 0.86)',
    },
    palette: {
      listeningStops: [
        {t: 0.08, rgb: [37, 99, 235]},
        {t: 0.3, rgb: [56, 189, 248]},
        {t: 0.52, rgb: [224, 242, 254]},
        {t: 0.74, rgb: [56, 189, 248]},
        {t: 0.92, rgb: [30, 64, 175]},
      ],
      plumeStops: [
        {t: 0.0, rgb: [37, 99, 235]},
        {t: 0.45, rgb: [56, 189, 248]},
        {t: 0.82, rgb: [186, 230, 253]},
        {t: 1.0, rgb: [255, 255, 255]},
      ],
      voiceStops: [
        {t: 0.1, rgb: [37, 99, 235]},
        {t: 0.45, rgb: [56, 189, 248]},
        {t: 0.75, rgb: [186, 230, 253]},
        {t: 0.92, rgb: [240, 249, 255]},
      ],
      baseGlowRgb: [56, 189, 248],
      spireGlowRgb: [224, 242, 254],
      voiceGlowRgb: [125, 211, 252],
      coreMixRgb: [248, 252, 255],
      accentRgb: [125, 211, 252],
    },
  },
  {
    id: 'doctor-strange',
    index: '04',
    name: 'Doctor Strange Mandala',
    heroGroupLabel: 'Mystic Arts',
    componentStyleLabel: 'Sanctum bronze shelf · Eldritch shield',
    barKicker: 'Sanctum Ward',
    idlePlaceholder: 'Consult the Sanctum...',
    listeningPlaceholder: 'Opening mystic channel...',
    filterGroup: 'cosmic',
    avengersEffect: 'eldritch',
    componentLayout: 'botanical-dock',
    useDisplayTranscript: false,
    defaultPrompt: 'Scan the Sanctum Sanctorum wards\nfor dimensional rifts',
    agentModes: ['Sanctum', 'Portals', 'Astral', 'Relics'],
    theme: {
      isLight: false,
      stageBg: '#0c0806',
      cardIdleBg: '#1c130d',
      cardVoiceBg: '#160f0a',
      cardIdleGradient:
        'linear-gradient(150deg, #2b1a10 0%, #19100b 56%, #24130b 100%)',
      cardVoiceGradient:
        'linear-gradient(158deg, #25160d 0%, #150e09 56%, #1f110a 100%)',
      inputWellBg: 'rgba(18, 11, 7, 0.56)',
      inputWellBorder: 'rgba(251, 146, 60, 0.24)',
      emblemColor: '#fdba74',
      cardBorder: 'rgba(251, 146, 60, 0.28)',
      cardHoverBorder: 'rgba(253, 224, 71, 0.44)',
      cardActiveBorder: 'rgba(249, 115, 22, 0.65)',
      bezelTint: 'rgba(251, 146, 60, 0.042)',
      ornamentColor: 'rgba(251, 191, 36, 0.5)',
      dividerColor: 'rgba(251, 146, 60, 0.2)',
      dockBg: 'rgba(18, 11, 7, 0.78)',
      buttonBg: '#312016',
      buttonHoverBg: '#412a1d',
      buttonBorder: 'rgba(251, 191, 36, 0.26)',
      buttonText: '#fff3e2',
      buttonMutedText: '#e6c3a1',
      activeMicBg: '#732d0c',
      activeMicBorder: 'rgba(253, 224, 71, 0.8)',
      activeMicGlow: '0 0 24px rgba(249, 115, 22, 0.48)',
      activeMicRing: 'rgba(251, 146, 60, 0.6)',
      inputText: '#fdf1e3',
      placeholderText: '#a38770',
      interimText: '#fdba74',
      popoverBg: '#251810',
      popoverBorder: 'rgba(251, 146, 60, 0.26)',
      popoverItemHover: 'rgba(249, 115, 22, 0.14)',
      popoverItemActive: 'rgba(249, 115, 22, 0.22)',
      cardShadow: '0 24px 64px rgba(0, 0, 0, 0.82)',
    },
    palette: {
      listeningStops: [
        {t: 0.08, rgb: [194, 65, 12]},
        {t: 0.32, rgb: [249, 115, 22]},
        {t: 0.52, rgb: [251, 191, 36]},
        {t: 0.74, rgb: [249, 115, 22]},
        {t: 0.92, rgb: [234, 88, 12]},
      ],
      plumeStops: [
        {t: 0.0, rgb: [234, 88, 12]},
        {t: 0.48, rgb: [251, 146, 60]},
        {t: 0.82, rgb: [253, 224, 71]},
        {t: 1.0, rgb: [255, 251, 235]},
      ],
      voiceStops: [
        {t: 0.1, rgb: [234, 88, 12]},
        {t: 0.45, rgb: [251, 191, 36]},
        {t: 0.75, rgb: [249, 115, 22]},
        {t: 0.92, rgb: [254, 240, 138]},
      ],
      baseGlowRgb: [249, 115, 22],
      spireGlowRgb: [253, 224, 71],
      voiceGlowRgb: [251, 146, 60],
      coreMixRgb: [255, 250, 230],
      accentRgb: [253, 224, 71],
    },
  },
  {
    id: 'black-panther-wakanda',
    index: '05',
    name: 'Black Panther Wakanda Lab',
    heroGroupLabel: 'Wakanda Design Group',
    componentStyleLabel: 'Wakanda alabaster bar · Kimoyo weave',
    barKicker: 'Kimoyo Link',
    idlePlaceholder: "Speak to Shuri's Lab...",
    listeningPlaceholder: 'Vibranium sensor active...',
    filterGroup: 'tech',
    avengersEffect: 'wakanda',
    componentLayout: 'parchment-folio',
    useDisplayTranscript: false,
    defaultPrompt: 'Calibrate the Vibranium kinetic\nweave absorption threshold',
    agentModes: ['Kimoyo', 'Lab', 'Vibranium', 'Stealth'],
    theme: {
      isLight: true,
      stageBg: '#e4e1ed',
      cardIdleBg: '#f6f5fa',
      cardVoiceBg: '#ffffff',
      cardIdleGradient:
        'linear-gradient(148deg, #ffffff 0%, #f4f1fb 58%, #e9e3f7 100%)',
      cardVoiceGradient:
        'linear-gradient(155deg, #ffffff 0%, #f7f4fc 60%, #ede7f8 100%)',
      inputWellBg: 'rgba(255, 255, 255, 0.74)',
      inputWellBorder: 'rgba(109, 40, 217, 0.2)',
      emblemColor: '#6d28d9',
      cardBorder: 'rgba(109, 40, 217, 0.24)',
      cardHoverBorder: 'rgba(124, 58, 237, 0.4)',
      cardActiveBorder: 'rgba(124, 58, 237, 0.62)',
      bezelTint: 'rgba(109, 40, 217, 0.04)',
      ornamentColor: 'rgba(109, 40, 217, 0.34)',
      dividerColor: 'rgba(109, 40, 217, 0.16)',
      dockBg: 'rgba(232, 228, 244, 0.65)',
      buttonBg: '#eae5f6',
      buttonHoverBg: '#dfd7f2',
      buttonBorder: 'rgba(109, 40, 217, 0.22)',
      buttonText: '#1e1633',
      buttonMutedText: '#4c3f6e',
      activeMicBg: '#6d28d9',
      activeMicBorder: 'rgba(109, 40, 217, 0.8)',
      activeMicGlow: '0 0 20px rgba(124, 58, 237, 0.42)',
      activeMicRing: 'rgba(124, 58, 237, 0.5)',
      inputText: '#18122b',
      placeholderText: '#6f628e',
      interimText: '#6d28d9',
      popoverBg: '#ffffff',
      popoverBorder: 'rgba(109, 40, 217, 0.22)',
      popoverItemHover: 'rgba(109, 40, 217, 0.07)',
      popoverItemActive: 'rgba(109, 40, 217, 0.14)',
      cardShadow: '0 22px 52px rgba(28, 18, 56, 0.15)',
    },
    palette: {
      listeningStops: [
        {t: 0.1, rgb: [76, 29, 149]},
        {t: 0.34, rgb: [124, 58, 237]},
        {t: 0.55, rgb: [167, 139, 250]},
        {t: 0.76, rgb: [109, 40, 217]},
        {t: 0.92, rgb: [71, 85, 105]},
      ],
      plumeStops: [
        {t: 0.0, rgb: [91, 33, 182]},
        {t: 0.45, rgb: [124, 58, 237]},
        {t: 0.8, rgb: [167, 139, 250]},
        {t: 1.0, rgb: [196, 181, 253]},
      ],
      voiceStops: [
        {t: 0.1, rgb: [91, 33, 182]},
        {t: 0.45, rgb: [124, 58, 237]},
        {t: 0.74, rgb: [139, 92, 246]},
        {t: 0.92, rgb: [76, 29, 149]},
      ],
      baseGlowRgb: [124, 58, 237],
      spireGlowRgb: [167, 139, 250],
      voiceGlowRgb: [109, 40, 217],
      coreMixRgb: [76, 29, 149],
      accentRgb: [124, 58, 237],
    },
  },
  {
    id: 'infinity-stones',
    index: '06',
    name: 'Infinity Stones Arc',
    heroGroupLabel: 'Cosmic Artifacts',
    componentStyleLabel: 'Gilded cosmic monolith · Six-stone bar',
    barKicker: 'Infinity Conduit',
    idlePlaceholder: 'Command the six stones...',
    listeningPlaceholder: 'Channeling cosmic energy...',
    filterGroup: 'cosmic',
    avengersEffect: 'infinity',
    componentLayout: 'patronus-orb',
    useDisplayTranscript: false,
    defaultPrompt: 'Map energy signatures across all\nsix cosmic sectors',
    agentModes: ['Space', 'Time', 'Mind', 'Reality'],
    theme: {
      isLight: false,
      stageBg: '#08070d',
      cardIdleBg: '#13101e',
      cardVoiceBg: '#0f0c18',
      cardIdleGradient:
        'linear-gradient(152deg, #201a32 0%, #120f1d 55%, #20190f 100%)',
      cardVoiceGradient:
        'linear-gradient(158deg, #1b162b 0%, #0f0c18 56%, #1c150c 100%)',
      inputWellBg: 'rgba(13, 11, 22, 0.56)',
      inputWellBorder: 'rgba(234, 179, 8, 0.24)',
      emblemColor: '#fde047',
      cardBorder: 'rgba(234, 179, 8, 0.28)',
      cardHoverBorder: 'rgba(253, 224, 71, 0.44)',
      cardActiveBorder: 'rgba(250, 204, 21, 0.66)',
      bezelTint: 'rgba(234, 179, 8, 0.042)',
      ornamentColor: 'rgba(234, 179, 8, 0.46)',
      dividerColor: 'rgba(234, 179, 8, 0.2)',
      dockBg: 'rgba(18, 15, 28, 0.84)',
      buttonBg: '#262038',
      buttonHoverBg: '#332b4a',
      buttonBorder: 'rgba(234, 179, 8, 0.28)',
      buttonText: '#fcf7ea',
      buttonMutedText: '#dfd4ad',
      activeMicBg: '#523c12',
      activeMicBorder: 'rgba(253, 224, 71, 0.82)',
      activeMicGlow: '0 0 26px rgba(234, 179, 8, 0.48)',
      activeMicRing: 'rgba(250, 204, 21, 0.6)',
      inputText: '#faf5e9',
      placeholderText: '#9187a6',
      interimText: '#fde047',
      popoverBg: '#1a1628',
      popoverBorder: 'rgba(234, 179, 8, 0.26)',
      popoverItemHover: 'rgba(234, 179, 8, 0.12)',
      popoverItemActive: 'rgba(234, 179, 8, 0.2)',
      cardShadow: '0 26px 72px rgba(4, 3, 12, 0.86)',
    },
    palette: {
      listeningStops: [
        {t: 0.08, rgb: [59, 130, 246]},
        {t: 0.28, rgb: [239, 68, 68]},
        {t: 0.5, rgb: [250, 204, 21]},
        {t: 0.72, rgb: [34, 197, 94]},
        {t: 0.92, rgb: [168, 85, 247]},
      ],
      plumeStops: [
        {t: 0.0, rgb: [168, 85, 247]},
        {t: 0.48, rgb: [234, 179, 8]},
        {t: 0.82, rgb: [253, 224, 71]},
        {t: 1.0, rgb: [255, 255, 255]},
      ],
      voiceStops: [
        {t: 0.1, rgb: [59, 130, 246]},
        {t: 0.45, rgb: [250, 204, 21]},
        {t: 0.75, rgb: [168, 85, 247]},
        {t: 0.92, rgb: [34, 197, 94]},
      ],
      baseGlowRgb: [234, 179, 8],
      spireGlowRgb: [168, 85, 247],
      voiceGlowRgb: [250, 204, 21],
      coreMixRgb: [255, 252, 235],
      accentRgb: [253, 224, 71],
    },
  },
];
