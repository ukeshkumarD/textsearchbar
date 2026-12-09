export type RGB = [number, number, number];

export type MagicEffect = 'clocktower' | 'snitch' | 'timeturner' | 'orrery' | 'ink' | 'patronus';

export type ComponentLayout =
  | 'crest-frame'
  | 'faceted-slab'
  | 'astral-pill'
  | 'botanical-dock'
  | 'parchment-folio'
  | 'patronus-orb';

export type WizardingFilter = 'all' | 'landmarks' | 'artifacts' | 'spells';

export interface ColorStop {
  t: number;
  rgb: RGB;
}

export interface VariationTheme {
  isLight: boolean;
  stageBg: string;
  cardIdleBg: string;
  cardVoiceBg: string;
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
  houseOrOrigin: string;
  componentStyleLabel: string;
  filterGroup: Exclude<WizardingFilter, 'all'>;
  magicEffect: MagicEffect;
  componentLayout: ComponentLayout;
  useSerifTranscript: boolean;
  defaultPrompt: string;
  agentModes: string[];
  theme: VariationTheme;
  palette: VariationPalette;
}

export const HARRY_POTTER_VARIATIONS: VariationConfig[] = [
  {
    id: 'hogwarts-clock-tower',
    index: '01',
    name: 'Hogwarts Clock Tower',
    houseOrOrigin: 'Hogwarts Landmark',
    componentStyleLabel: 'Brass crest frame · Pendulum & gears',
    filterGroup: 'landmarks',
    magicEffect: 'clocktower',
    componentLayout: 'crest-frame',
    useSerifTranscript: true,
    defaultPrompt: 'Chime the Clock Tower pendulum\nat the stroke of midnight',
    agentModes: ['Clockwork', 'Curfew', 'Great Hall', 'Bell Tower'],
    theme: {
      isLight: false,
      stageBg: '#0b0907',
      cardIdleBg: '#19130f',
      cardVoiceBg: '#140f0b',
      cardBorder: 'rgba(218, 175, 92, 0.24)',
      cardHoverBorder: 'rgba(240, 200, 118, 0.4)',
      cardActiveBorder: 'rgba(245, 185, 78, 0.58)',
      bezelTint: 'rgba(232, 185, 92, 0.038)',
      ornamentColor: 'rgba(225, 180, 96, 0.46)',
      dividerColor: 'rgba(225, 180, 96, 0.16)',
      dockBg: 'rgba(18, 13, 9, 0.62)',
      buttonBg: '#2b2017',
      buttonHoverBg: '#382a1e',
      buttonBorder: 'rgba(225, 180, 96, 0.22)',
      buttonText: '#f7ebd4',
      buttonMutedText: '#dcc59e',
      activeMicBg: '#5c3c16',
      activeMicBorder: 'rgba(245, 198, 102, 0.72)',
      activeMicGlow: '0 0 24px rgba(217, 155, 58, 0.4)',
      activeMicRing: 'rgba(245, 198, 102, 0.52)',
      inputText: '#f7eedc',
      placeholderText: '#8c7a66',
      interimText: '#f5cb78',
      popoverBg: '#221912',
      popoverBorder: 'rgba(225, 180, 96, 0.22)',
      popoverItemHover: 'rgba(225, 180, 96, 0.1)',
      popoverItemActive: 'rgba(225, 180, 96, 0.18)',
      cardShadow: '0 26px 68px rgba(0, 0, 0, 0.8)',
    },
    palette: {
      listeningStops: [
        {t: 0.08, rgb: [146, 94, 34]},
        {t: 0.32, rgb: [198, 146, 62]},
        {t: 0.52, rgb: [242, 196, 104]},
        {t: 0.74, rgb: [214, 158, 70]},
        {t: 0.92, rgb: [138, 86, 32]},
      ],
      plumeStops: [
        {t: 0.0, rgb: [168, 112, 42]},
        {t: 0.45, rgb: [225, 174, 80]},
        {t: 0.82, rgb: [249, 221, 148]},
        {t: 1.0, rgb: [255, 248, 224]},
      ],
      voiceStops: [
        {t: 0.1, rgb: [180, 124, 48]},
        {t: 0.45, rgb: [235, 185, 88]},
        {t: 0.75, rgb: [250, 218, 138]},
        {t: 0.92, rgb: [168, 108, 42]},
      ],
      baseGlowRgb: [214, 154, 58],
      spireGlowRgb: [246, 206, 118],
      voiceGlowRgb: [224, 168, 72],
      coreMixRgb: [255, 246, 220],
      accentRgb: [252, 224, 148],
    },
  },
  {
    id: 'golden-snitch',
    index: '02',
    name: 'Golden Snitch',
    houseOrOrigin: 'Quidditch Artifact',
    componentStyleLabel: 'Angular emerald slab · Fluttering Snitch',
    filterGroup: 'artifacts',
    magicEffect: 'snitch',
    componentLayout: 'faceted-slab',
    useSerifTranscript: false,
    defaultPrompt: 'Track the Golden Snitch flight\nacross the Quidditch pitch',
    agentModes: ['Seeker', 'Quidditch', 'Broomstick', 'Match'],
    theme: {
      isLight: false,
      stageBg: '#060c09',
      cardIdleBg: '#0e1914',
      cardVoiceBg: '#0b1410',
      cardBorder: 'rgba(234, 179, 8, 0.2)',
      cardHoverBorder: 'rgba(250, 204, 21, 0.36)',
      cardActiveBorder: 'rgba(245, 190, 62, 0.56)',
      bezelTint: 'rgba(234, 179, 8, 0.032)',
      ornamentColor: 'rgba(234, 190, 96, 0.42)',
      dividerColor: 'rgba(52, 211, 153, 0.14)',
      dockBg: 'rgba(8, 16, 13, 0.68)',
      buttonBg: '#172921',
      buttonHoverBg: '#20372d',
      buttonBorder: 'rgba(234, 190, 96, 0.2)',
      buttonText: '#f4f0e1',
      buttonMutedText: '#c5d1c6',
      activeMicBg: '#4c3a12',
      activeMicBorder: 'rgba(250, 204, 21, 0.68)',
      activeMicGlow: '0 0 22px rgba(234, 179, 8, 0.38)',
      activeMicRing: 'rgba(250, 204, 21, 0.52)',
      inputText: '#eff5f0',
      placeholderText: '#688276',
      interimText: '#fde047',
      popoverBg: '#12211b',
      popoverBorder: 'rgba(234, 190, 96, 0.2)',
      popoverItemHover: 'rgba(234, 190, 96, 0.1)',
      popoverItemActive: 'rgba(234, 190, 96, 0.18)',
      cardShadow: '0 24px 64px rgba(0, 0, 0, 0.8)',
    },
    palette: {
      listeningStops: [
        {t: 0.08, rgb: [16, 185, 129]},
        {t: 0.32, rgb: [217, 165, 42]},
        {t: 0.52, rgb: [253, 224, 71]},
        {t: 0.74, rgb: [234, 179, 8]},
        {t: 0.92, rgb: [52, 211, 153]},
      ],
      plumeStops: [
        {t: 0.0, rgb: [180, 126, 24]},
        {t: 0.5, rgb: [245, 198, 68]},
        {t: 0.85, rgb: [254, 240, 138]},
        {t: 1.0, rgb: [255, 252, 232]},
      ],
      voiceStops: [
        {t: 0.1, rgb: [52, 211, 153]},
        {t: 0.45, rgb: [250, 204, 21]},
        {t: 0.72, rgb: [254, 240, 138]},
        {t: 0.92, rgb: [16, 185, 129]},
      ],
      baseGlowRgb: [234, 179, 8],
      spireGlowRgb: [254, 240, 138],
      voiceGlowRgb: [245, 194, 58],
      coreMixRgb: [255, 251, 230],
      accentRgb: [226, 232, 240],
    },
  },
  {
    id: 'astronomy-tower',
    index: '03',
    name: 'Astronomy Tower',
    houseOrOrigin: 'Hogwarts Landmark',
    componentStyleLabel: 'Observatory capsule · Planetary orrery',
    filterGroup: 'landmarks',
    magicEffect: 'orrery',
    componentLayout: 'astral-pill',
    useSerifTranscript: true,
    defaultPrompt: 'Chart the lunar eclipse above\nthe Astronomy Tower tonight',
    agentModes: ['Astronomy', 'Orrery', 'Star Charts', 'Runes'],
    theme: {
      isLight: false,
      stageBg: '#060912',
      cardIdleBg: '#101729',
      cardVoiceBg: '#0c1322',
      cardBorder: 'rgba(147, 197, 253, 0.18)',
      cardHoverBorder: 'rgba(217, 155, 82, 0.36)',
      cardActiveBorder: 'rgba(96, 165, 250, 0.56)',
      bezelTint: 'rgba(147, 197, 253, 0.03)',
      ornamentColor: 'rgba(217, 155, 82, 0.42)',
      dividerColor: 'rgba(147, 197, 253, 0.14)',
      dockBg: 'rgba(12, 19, 34, 0.65)',
      buttonBg: '#1b2640',
      buttonHoverBg: '#253354',
      buttonBorder: 'rgba(217, 155, 82, 0.24)',
      buttonText: '#eaf1ff',
      buttonMutedText: '#b8c8e8',
      activeMicBg: '#1e3a8a',
      activeMicBorder: 'rgba(217, 155, 82, 0.72)',
      activeMicGlow: '0 0 24px rgba(59, 130, 246, 0.44)',
      activeMicRing: 'rgba(96, 165, 250, 0.58)',
      inputText: '#ecf2ff',
      placeholderText: '#6f82a8',
      interimText: '#93c5fd',
      popoverBg: '#152038',
      popoverBorder: 'rgba(217, 155, 82, 0.24)',
      popoverItemHover: 'rgba(147, 197, 253, 0.1)',
      popoverItemActive: 'rgba(147, 197, 253, 0.18)',
      cardShadow: '0 26px 68px rgba(2, 6, 20, 0.82)',
    },
    palette: {
      listeningStops: [
        {t: 0.08, rgb: [30, 64, 175]},
        {t: 0.3, rgb: [59, 130, 246]},
        {t: 0.52, rgb: [147, 197, 253]},
        {t: 0.76, rgb: [217, 155, 82]},
        {t: 0.92, rgb: [99, 102, 241]},
      ],
      plumeStops: [
        {t: 0.0, rgb: [59, 130, 246]},
        {t: 0.45, rgb: [147, 197, 253]},
        {t: 0.8, rgb: [234, 179, 106]},
        {t: 1.0, rgb: [255, 251, 235]},
      ],
      voiceStops: [
        {t: 0.1, rgb: [37, 99, 235]},
        {t: 0.45, rgb: [96, 165, 250]},
        {t: 0.74, rgb: [217, 155, 82]},
        {t: 0.92, rgb: [129, 140, 248]},
      ],
      baseGlowRgb: [59, 130, 246],
      spireGlowRgb: [217, 155, 82],
      voiceGlowRgb: [96, 165, 250],
      coreMixRgb: [240, 247, 255],
      accentRgb: [244, 198, 128],
    },
  },
  {
    id: 'time-turner',
    index: '04',
    name: 'Time-Turner',
    houseOrOrigin: 'Ministry Artifact',
    componentStyleLabel: 'Split brass shelf · Hourglass gimbals',
    filterGroup: 'artifacts',
    magicEffect: 'timeturner',
    componentLayout: 'botanical-dock',
    useSerifTranscript: true,
    defaultPrompt: 'Turn the hourglass back three\nhours before the bell tolls',
    agentModes: ['Three Turns', 'Chronicle', 'Schedule', 'Archive'],
    theme: {
      isLight: false,
      stageBg: '#0c0907',
      cardIdleBg: '#1a1510',
      cardVoiceBg: '#15110c',
      cardBorder: 'rgba(234, 179, 8, 0.2)',
      cardHoverBorder: 'rgba(250, 204, 21, 0.36)',
      cardActiveBorder: 'rgba(234, 179, 8, 0.56)',
      bezelTint: 'rgba(234, 179, 8, 0.032)',
      ornamentColor: 'rgba(234, 179, 8, 0.36)',
      dividerColor: 'rgba(234, 179, 8, 0.15)',
      dockBg: 'rgba(14, 11, 7, 0.72)',
      buttonBg: '#2b2318',
      buttonHoverBg: '#392e1f',
      buttonBorder: 'rgba(234, 179, 8, 0.18)',
      buttonText: '#f7efd8',
      buttonMutedText: '#d4c49c',
      activeMicBg: '#594212',
      activeMicBorder: 'rgba(250, 204, 21, 0.72)',
      activeMicGlow: '0 0 22px rgba(234, 179, 8, 0.38)',
      activeMicRing: 'rgba(250, 204, 21, 0.55)',
      inputText: '#f6f0df',
      placeholderText: '#857860',
      interimText: '#fde047',
      popoverBg: '#221c13',
      popoverBorder: 'rgba(234, 179, 8, 0.2)',
      popoverItemHover: 'rgba(234, 179, 8, 0.1)',
      popoverItemActive: 'rgba(234, 179, 8, 0.18)',
      cardShadow: '0 24px 64px rgba(0, 0, 0, 0.78)',
    },
    palette: {
      listeningStops: [
        {t: 0.08, rgb: [161, 98, 7]},
        {t: 0.3, rgb: [217, 155, 38]},
        {t: 0.52, rgb: [253, 224, 71]},
        {t: 0.74, rgb: [234, 179, 8]},
        {t: 0.92, rgb: [180, 116, 28]},
      ],
      plumeStops: [
        {t: 0.0, rgb: [161, 98, 7]},
        {t: 0.45, rgb: [234, 179, 8]},
        {t: 0.8, rgb: [253, 224, 71]},
        {t: 1.0, rgb: [254, 252, 232]},
      ],
      voiceStops: [
        {t: 0.1, rgb: [180, 116, 28]},
        {t: 0.45, rgb: [250, 204, 21]},
        {t: 0.75, rgb: [245, 158, 11]},
        {t: 0.92, rgb: [253, 224, 71]},
      ],
      baseGlowRgb: [234, 179, 8],
      spireGlowRgb: [253, 224, 71],
      voiceGlowRgb: [217, 155, 38],
      coreMixRgb: [254, 252, 232],
      accentRgb: [253, 230, 138],
    },
  },
  {
    id: 'marauders-parchment',
    index: '05',
    name: "Marauder's Map",
    houseOrOrigin: 'Hogwarts Artifact',
    componentStyleLabel: 'Ink folio & wax seal · Compass & footsteps',
    filterGroup: 'artifacts',
    magicEffect: 'ink',
    componentLayout: 'parchment-folio',
    useSerifTranscript: true,
    defaultPrompt: 'I solemnly swear that I am\nup to no good',
    agentModes: ['Map', 'Passages', 'Hogsmeade', 'Mischief'],
    theme: {
      isLight: true,
      stageBg: '#dfd3bc',
      cardIdleBg: '#f5ecda',
      cardVoiceBg: '#faf4e6',
      cardBorder: 'rgba(69, 44, 24, 0.24)',
      cardHoverBorder: 'rgba(124, 45, 18, 0.36)',
      cardActiveBorder: 'rgba(153, 27, 27, 0.5)',
      bezelTint: 'rgba(69, 44, 24, 0.04)',
      ornamentColor: 'rgba(92, 58, 33, 0.34)',
      dividerColor: 'rgba(92, 58, 33, 0.18)',
      dockBg: 'rgba(232, 220, 196, 0.6)',
      buttonBg: '#e8dcc3',
      buttonHoverBg: '#ded0b2',
      buttonBorder: 'rgba(69, 44, 24, 0.2)',
      buttonText: '#2b1d12',
      buttonMutedText: '#573d28',
      activeMicBg: '#8b1e24',
      activeMicBorder: 'rgba(127, 29, 29, 0.72)',
      activeMicGlow: '0 0 18px rgba(153, 27, 27, 0.34)',
      activeMicRing: 'rgba(153, 27, 27, 0.45)',
      inputText: '#261910',
      placeholderText: '#7c654d',
      interimText: '#991b1b',
      popoverBg: '#faf3e3',
      popoverBorder: 'rgba(69, 44, 24, 0.22)',
      popoverItemHover: 'rgba(69, 44, 24, 0.07)',
      popoverItemActive: 'rgba(153, 27, 27, 0.12)',
      cardShadow: '0 22px 52px rgba(42, 28, 14, 0.18)',
    },
    palette: {
      listeningStops: [
        {t: 0.1, rgb: [68, 43, 26]},
        {t: 0.34, rgb: [120, 68, 34]},
        {t: 0.55, rgb: [153, 27, 27]},
        {t: 0.76, rgb: [108, 63, 32]},
        {t: 0.92, rgb: [54, 34, 20]},
      ],
      plumeStops: [
        {t: 0.0, rgb: [68, 43, 26]},
        {t: 0.45, rgb: [146, 64, 14]},
        {t: 0.8, rgb: [153, 27, 27]},
        {t: 1.0, rgb: [180, 83, 9]},
      ],
      voiceStops: [
        {t: 0.1, rgb: [54, 34, 20]},
        {t: 0.45, rgb: [120, 53, 15]},
        {t: 0.72, rgb: [153, 27, 27]},
        {t: 0.92, rgb: [68, 43, 26]},
      ],
      baseGlowRgb: [146, 64, 14],
      spireGlowRgb: [153, 27, 27],
      voiceGlowRgb: [120, 53, 15],
      coreMixRgb: [46, 28, 16],
      accentRgb: [153, 27, 27],
    },
  },
  {
    id: 'expecto-patronum',
    index: '06',
    name: 'Expecto Patronum',
    houseOrOrigin: 'Defensive Charm',
    componentStyleLabel: 'Centered silver monolith · Stag aura',
    filterGroup: 'spells',
    magicEffect: 'patronus',
    componentLayout: 'patronus-orb',
    useSerifTranscript: true,
    defaultPrompt: 'Expecto Patronum — summon the\nsilver stag through the mist',
    agentModes: ['Patronus', 'Lumos', 'Protego', 'Pensieve'],
    theme: {
      isLight: false,
      stageBg: '#060a12',
      cardIdleBg: '#0e1624',
      cardVoiceBg: '#0b121e',
      cardBorder: 'rgba(186, 230, 253, 0.2)',
      cardHoverBorder: 'rgba(224, 242, 254, 0.38)',
      cardActiveBorder: 'rgba(186, 230, 253, 0.65)',
      bezelTint: 'rgba(224, 242, 254, 0.045)',
      ornamentColor: 'rgba(186, 230, 253, 0.35)',
      dividerColor: 'rgba(186, 230, 253, 0.14)',
      dockBg: 'rgba(14, 24, 38, 0.78)',
      buttonBg: '#1b293e',
      buttonHoverBg: '#253854',
      buttonBorder: 'rgba(186, 230, 253, 0.2)',
      buttonText: '#f0f9ff',
      buttonMutedText: '#bae6fd',
      activeMicBg: '#1e3a5f',
      activeMicBorder: 'rgba(224, 242, 254, 0.8)',
      activeMicGlow: '0 0 28px rgba(186, 230, 253, 0.5)',
      activeMicRing: 'rgba(224, 242, 254, 0.65)',
      inputText: '#f0f9ff',
      placeholderText: '#728ca8',
      interimText: '#bae6fd',
      popoverBg: '#132033',
      popoverBorder: 'rgba(186, 230, 253, 0.22)',
      popoverItemHover: 'rgba(186, 230, 253, 0.1)',
      popoverItemActive: 'rgba(186, 230, 253, 0.18)',
      cardShadow: '0 26px 72px rgba(2, 8, 22, 0.84)',
    },
    palette: {
      listeningStops: [
        {t: 0.08, rgb: [99, 102, 241]},
        {t: 0.3, rgb: [56, 189, 248]},
        {t: 0.52, rgb: [224, 242, 254]},
        {t: 0.74, rgb: [186, 230, 253]},
        {t: 0.92, rgb: [129, 140, 248]},
      ],
      plumeStops: [
        {t: 0.0, rgb: [56, 189, 248]},
        {t: 0.45, rgb: [186, 230, 253]},
        {t: 0.8, rgb: [240, 249, 255]},
        {t: 1.0, rgb: [255, 255, 255]},
      ],
      voiceStops: [
        {t: 0.1, rgb: [96, 165, 250]},
        {t: 0.45, rgb: [186, 230, 253]},
        {t: 0.72, rgb: [248, 250, 252]},
        {t: 0.92, rgb: [129, 140, 248]},
      ],
      baseGlowRgb: [125, 211, 252],
      spireGlowRgb: [224, 242, 254],
      voiceGlowRgb: [186, 230, 253],
      coreMixRgb: [255, 255, 255],
      accentRgb: [224, 242, 254],
    },
  },
];
