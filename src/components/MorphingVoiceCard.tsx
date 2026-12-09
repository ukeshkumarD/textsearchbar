import React, {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {AvengersParticleWave, HoverState} from './AvengersParticleWave';
import {
  ArcReactorEmblem,
  ChevronDownIcon,
  CloseIcon,
  InfinityCrestEmblem,
  ListeningMicIcon,
  MjolnirEmblem,
  PantherCrestEmblem,
  PlusIcon,
  SanctumSealEmblem,
  ShieldStarEmblem,
  TopMicIcon,
  WaveformIcon,
} from './Icons';
import {VoiceRecognitionController} from '../hooks/useVoiceRecognition';
import {AvengersEffect, ComponentLayout, VariationConfig} from '../data/variations';

export type CardStage = 'idle' | 'listening' | 'voice';

const SMOOTH_MORPH = {duration: 0.72, ease: [0.22, 1, 0.36, 1] as const};
const SMOOTH_WAVE = {duration: 0.68, ease: [0.22, 1, 0.36, 1] as const};
const SMOOTH_CONTROL = {duration: 0.42, ease: [0.22, 1, 0.36, 1] as const};
const SMOOTH_TEXT = {duration: 0.38, ease: [0.22, 1, 0.36, 1] as const};

interface MorphingVoiceCardProps {
  variation: VariationConfig;
  stage: CardStage;
  onStageChange: (stage: CardStage) => void;
  voice: VoiceRecognitionController;
  isVoiceOwner: boolean;
  onClaimVoice: () => void;
  size?: 'full' | 'tile';
}

interface LayoutMetrics {
  width: number;
  height: number;
  radius: number;
  controlSize: number;
  buttonRadiusClass: string;
  modeRadiusClass: string;
  inputWellRadiusClass: string;
}

function getLayoutMetrics(
  layout: ComponentLayout,
  stage: CardStage,
  isTile: boolean,
): LayoutMetrics {
  const isIdle = stage === 'idle';
  const isExpanded = stage === 'voice';

  switch (layout) {
    case 'crest-frame':
      return {
        width: isExpanded ? (isTile ? 406 : 470) : isTile ? 528 : 692,
        height: isExpanded ? (isTile ? 310 : 336) : isTile ? 192 : 210,
        radius: isExpanded ? 32 : 24,
        controlSize: isExpanded ? 42 : isTile ? 46 : 52,
        buttonRadiusClass: 'rounded-[13px]',
        modeRadiusClass: 'rounded-[12px]',
        inputWellRadiusClass: 'rounded-[14px]',
      };
    case 'faceted-slab':
      return {
        width: isExpanded ? (isTile ? 416 : 480) : isTile ? 536 : 704,
        height: isExpanded ? (isTile ? 298 : 324) : isIdle ? (isTile ? 108 : 118) : isTile ? 158 : 172,
        radius: isExpanded ? 18 : 12,
        controlSize: isExpanded ? 40 : isTile ? 44 : 48,
        buttonRadiusClass: 'rounded-[10px]',
        modeRadiusClass: 'rounded-[9px]',
        inputWellRadiusClass: 'rounded-[10px]',
      };
    case 'astral-pill':
      return {
        width: isExpanded ? (isTile ? 404 : 466) : isTile ? 524 : 676,
        height: isExpanded ? (isTile ? 326 : 352) : isIdle ? (isTile ? 104 : 114) : isTile ? 172 : 188,
        radius: isExpanded ? 22 : 16,
        controlSize: isExpanded ? 42 : isTile ? 44 : 48,
        buttonRadiusClass: 'rounded-[11px]',
        modeRadiusClass: 'rounded-[11px]',
        inputWellRadiusClass: 'rounded-[12px]',
      };
    case 'botanical-dock':
      return {
        width: isExpanded ? (isTile ? 412 : 476) : isTile ? 524 : 688,
        height: isExpanded ? (isTile ? 304 : 332) : isTile ? 194 : 212,
        radius: isExpanded ? 32 : 26,
        controlSize: isExpanded ? 40 : isTile ? 46 : 52,
        buttonRadiusClass: 'rounded-[15px]',
        modeRadiusClass: 'rounded-[14px]',
        inputWellRadiusClass: 'rounded-[15px]',
      };
    case 'parchment-folio':
      return {
        width: isExpanded ? (isTile ? 422 : 484) : isTile ? 528 : 684,
        height: isExpanded ? (isTile ? 302 : 328) : isTile ? 190 : 208,
        radius: isExpanded ? 14 : 10,
        controlSize: isExpanded ? 42 : isTile ? 46 : 50,
        buttonRadiusClass: 'rounded-[8px]',
        modeRadiusClass: 'rounded-[8px]',
        inputWellRadiusClass: 'rounded-[9px]',
      };
    case 'patronus-orb':
      return {
        width: isExpanded ? (isTile ? 398 : 464) : isTile ? 512 : 664,
        height: isExpanded ? (isTile ? 314 : 342) : isTile ? 194 : 212,
        radius: isExpanded ? 52 : 36,
        controlSize: isExpanded ? 42 : isTile ? 44 : 50,
        buttonRadiusClass: 'rounded-full',
        modeRadiusClass: 'rounded-full',
        inputWellRadiusClass: 'rounded-full',
      };
  }
}

function renderHeroEmblem(effect: AvengersEffect, className = 'w-[18px] h-[18px]') {
  switch (effect) {
    case 'arcreactor':
      return <ArcReactorEmblem className={className} />;
    case 'shield':
      return <ShieldStarEmblem className={className} />;
    case 'mjolnir':
      return <MjolnirEmblem className={className} />;
    case 'eldritch':
      return <SanctumSealEmblem className={className} />;
    case 'wakanda':
      return <PantherCrestEmblem className={className} />;
    case 'infinity':
      return <InfinityCrestEmblem className={className} />;
  }
}

export const MorphingVoiceCard: React.FC<MorphingVoiceCardProps> = ({
  variation,
  stage,
  onStageChange,
  voice,
  isVoiceOwner,
  onClaimVoice,
  size = 'full',
}) => {
  const {
    theme,
    palette,
    avengersEffect,
    componentLayout,
    useDisplayTranscript,
    barKicker,
    idlePlaceholder,
    listeningPlaceholder,
    agentModes,
    defaultPrompt,
  } = variation;

  const [mode, setMode] = useState<string>(agentModes[0] ?? 'Diagnostics');
  const [agentMenuOpen, setAgentMenuOpen] = useState(false);
  const [plusMenuOpen, setPlusMenuOpen] = useState(false);
  const [localInput, setLocalInput] = useState('');
  const [localTranscript, setLocalTranscript] = useState(defaultPrompt);
  const [boosted, setBoosted] = useState(false);
  const [hovered, setHovered] = useState(false);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const agentMenuRef = useRef<HTMLDivElement | null>(null);
  const plusMenuRef = useRef<HTMLDivElement | null>(null);
  const hoverRef = useRef<HoverState>({x: 0.5, active: 0});

  const isIdle = stage === 'idle';
  const isListeningBar = stage === 'listening';
  const isExpanded = stage === 'voice';
  const isTile = size === 'tile';

  const metrics = getLayoutMetrics(componentLayout, stage, isTile);
  const isSingleRowCompact =
    !isExpanded && (componentLayout === 'faceted-slab' || componentLayout === 'astral-pill');
  const isBotanicalDock = componentLayout === 'botanical-dock';
  const isPatronusCenterDock = componentLayout === 'patronus-orb';
  const isAstralSymmetricVoice = componentLayout === 'astral-pill' && isExpanded;

  useEffect(() => {
    setMode(variation.agentModes[0] ?? 'Diagnostics');
    setLocalTranscript(variation.defaultPrompt);
    setLocalInput('');
    setAgentMenuOpen(false);
    setPlusMenuOpen(false);
  }, [variation.id, variation.agentModes, variation.defaultPrompt]);

  useEffect(() => {
    if (!agentMenuOpen && !plusMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (agentMenuOpen && agentMenuRef.current && !agentMenuRef.current.contains(target)) {
        setAgentMenuOpen(false);
      }
      if (plusMenuOpen && plusMenuRef.current && !plusMenuRef.current.contains(target)) {
        setPlusMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [agentMenuOpen, plusMenuOpen]);

  useEffect(() => {
    setAgentMenuOpen(false);
    setPlusMenuOpen(false);
  }, [stage]);

  useEffect(() => {
    if (isVoiceOwner && voice.finalText) {
      setLocalTranscript(voice.finalText);
    }
  }, [isVoiceOwner, voice.finalText]);

  const handleWaveformStart = () => {
    onClaimVoice();
    onStageChange('listening');
    voice.startAmbientListen(() => {
      onStageChange('voice');
    });
  };

  const handleMicPress = () => {
    onClaimVoice();
    if (isListeningBar) {
      onStageChange('voice');
      voice.startRecognition();
    } else if (isExpanded) {
      if (isVoiceOwner && voice.listeningMode === 'recognize') {
        voice.stopListening();
      } else {
        voice.startRecognition();
      }
    }
  };

  const handleClosePress = () => {
    if (isVoiceOwner) {
      voice.stopListening();
    }
    onStageChange('idle');
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setHovered(true);
    const relX = (e.clientX - rect.left) / rect.width;
    hoverRef.current = {
      x: Math.min(0.88, Math.max(0.12, relX)),
      active: 1,
    };
  };

  const handlePointerLeave = () => {
    setHovered(false);
    hoverRef.current = {
      ...hoverRef.current,
      active: 0,
    };
  };

  const isActivelyRecognizing = isVoiceOwner && voice.listeningMode === 'recognize';
  const activeFinalText = isVoiceOwner ? voice.finalText : localTranscript;
  const activeInterimText = isVoiceOwner ? voice.interimText : '';

  const finalWords = activeFinalText
    ? activeFinalText.replace(/\n/g, ' ').split(' ').filter(Boolean)
    : [];
  const interimWords = activeInterimText ? activeInterimText.split(' ').filter(Boolean) : [];

  const rimShadow = isExpanded
    ? isActivelyRecognizing
      ? `inset 0 0 0 1px ${theme.cardActiveBorder}, inset 7px 0 0 ${theme.bezelTint}, inset -7px 0 0 ${theme.bezelTint}`
      : hovered
        ? `inset 0 0 0 1px ${theme.cardHoverBorder}, inset 7px 0 0 ${theme.bezelTint}, inset -7px 0 0 ${theme.bezelTint}`
        : `inset 0 0 0 1px ${theme.cardBorder}, inset 7px 0 0 ${theme.bezelTint}, inset -7px 0 0 ${theme.bezelTint}`
    : hovered
      ? `inset 0 0 0 1px ${theme.cardHoverBorder}`
      : `inset 0 0 0 1px ${theme.cardBorder}`;

  const renderPlusButton = () => (
    <motion.div
      key="plus-control"
      ref={plusMenuRef}
      initial={{opacity: 0, scale: 0.94}}
      animate={{opacity: 1, scale: 1}}
      exit={{opacity: 0, scale: 0.94}}
      transition={SMOOTH_CONTROL}
      className="relative"
    >
      <button
        type="button"
        onClick={() => setPlusMenuOpen((prev) => !prev)}
        aria-expanded={plusMenuOpen}
        aria-haspopup="menu"
        aria-label="More options"
        style={{
          width: metrics.controlSize,
          height: metrics.controlSize,
          backgroundColor: theme.buttonBg,
          borderColor: theme.buttonBorder,
          color: theme.buttonText,
        }}
        className={`${metrics.buttonRadiusClass} border flex items-center justify-center transition-transform duration-150 hover:brightness-110 active:scale-[0.95] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60`}
      >
        <PlusIcon
          className={`w-[19px] h-[19px] transition-transform duration-150 ${
            plusMenuOpen ? 'rotate-45' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {plusMenuOpen && (
          <motion.div
            role="menu"
            initial={{opacity: 0, y: 6, scale: 0.97}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 4, scale: 0.97}}
            transition={{duration: 0.18, ease: [0.22, 1, 0.36, 1]}}
            style={{
              backgroundColor: theme.popoverBg,
              borderColor: theme.popoverBorder,
              color: theme.inputText,
            }}
            className="absolute left-0 bottom-[58px] z-40 min-w-[192px] rounded-2xl border p-1.5 shadow-[0_16px_38px_rgba(0,0,0,0.45)]"
          >
            {isIdle ? (
              <button
                type="button"
                role="menuitem"
                onClick={handleWaveformStart}
                className="w-full text-left px-3 py-2 rounded-xl text-[13px] transition-colors hover:opacity-100 opacity-85 cursor-pointer whitespace-nowrap"
              >
                Start listening wave
              </button>
            ) : (
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setBoosted((prev) => !prev);
                  setPlusMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-[13px] transition-colors hover:opacity-100 opacity-85 cursor-pointer whitespace-nowrap"
              >
                {boosted ? 'Normal voice depth' : 'Boost voice depth'}
              </button>
            )}
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setPlusMenuOpen(false);
                onClaimVoice();
                onStageChange('voice');
                voice.startRecognition();
              }}
              className="w-full text-left px-3 py-2 rounded-xl text-[13px] transition-colors hover:opacity-100 opacity-85 cursor-pointer whitespace-nowrap"
            >
              Run voice recognition
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  const renderModeDropdown = () => (
    <motion.div
      key="agent-control"
      ref={agentMenuRef}
      initial={{opacity: 0, scale: 0.94, x: -4}}
      animate={{opacity: 1, scale: 1, x: 0}}
      exit={{opacity: 0, scale: 0.94, x: -4}}
      transition={SMOOTH_CONTROL}
      className="relative"
    >
      <button
        type="button"
        onClick={() => setAgentMenuOpen((prev) => !prev)}
        aria-expanded={agentMenuOpen}
        aria-haspopup="listbox"
        style={{
          backgroundColor: theme.buttonBg,
          borderColor: theme.buttonBorder,
          color: theme.buttonText,
        }}
        className={`h-[40px] px-[15px] ${metrics.modeRadiusClass} border text-[13.5px] font-normal tracking-[-0.005em] inline-flex items-center gap-[7px] transition-transform duration-150 hover:brightness-110 active:scale-[0.97] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60`}
      >
        <span>{mode}</span>
        <ChevronDownIcon
          className={`w-[13px] h-[13px] opacity-75 transition-transform duration-150 ${
            agentMenuOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {agentMenuOpen && (
          <motion.div
            role="listbox"
            aria-label="Select command mode"
            initial={{opacity: 0, y: 6, scale: 0.97}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 4, scale: 0.97}}
            transition={{duration: 0.18, ease: [0.22, 1, 0.36, 1]}}
            style={{
              backgroundColor: theme.popoverBg,
              borderColor: theme.popoverBorder,
              color: theme.inputText,
            }}
            className="absolute left-0 bottom-[48px] z-40 min-w-[144px] rounded-2xl border p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
          >
            {agentModes.map((option) => (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={mode === option}
                onClick={() => {
                  setMode(option);
                  setAgentMenuOpen(false);
                }}
                style={{
                  backgroundColor: mode === option ? theme.popoverItemActive : 'transparent',
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-[13px] transition-colors cursor-pointer whitespace-nowrap ${
                  mode === option ? 'font-medium opacity-100' : 'opacity-75 hover:opacity-100'
                }`}
              >
                {option}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  const renderLeftControl = () => (
    <div className="relative flex items-center shrink-0">
      <AnimatePresence mode="wait" initial={false}>
        {!isExpanded ? renderPlusButton() : renderModeDropdown()}
      </AnimatePresence>
    </div>
  );

  const renderMicButton = (overrideSize?: number, forceCircular = false) => {
    const btnSize = overrideSize ?? metrics.controlSize;
    const isKineticOrb = componentLayout === 'parchment-folio';
    const radiusClass = forceCircular || isKineticOrb ? 'rounded-full' : metrics.buttonRadiusClass;

    return (
      <div className="relative">
        {isActivelyRecognizing && (
          <motion.span
            aria-hidden="true"
            initial={{opacity: 0.55, scale: 1}}
            animate={{opacity: 0, scale: 1.52}}
            transition={{duration: 1.35, repeat: Infinity, ease: 'easeOut'}}
            style={{borderColor: theme.activeMicRing}}
            className={`pointer-events-none absolute inset-0 ${radiusClass} border`}
          />
        )}
        <motion.button
          type="button"
          onClick={handleMicPress}
          aria-pressed={isActivelyRecognizing}
          aria-label={
            isActivelyRecognizing ? 'Stop voice recognition' : 'Start voice recognition'
          }
          initial={{scale: 0.92}}
          animate={{
            scale: 1,
            width: btnSize,
            height: btnSize,
          }}
          transition={SMOOTH_CONTROL}
          style={{
            backgroundColor: isActivelyRecognizing
              ? theme.activeMicBg
              : isKineticOrb
                ? '#6d28d9'
                : theme.buttonBg,
            borderColor: isActivelyRecognizing
              ? theme.activeMicBorder
              : isKineticOrb
                ? 'rgba(109, 40, 217, 0.58)'
                : theme.buttonBorder,
            color:
              isActivelyRecognizing || isKineticOrb
                ? '#f8fafc'
                : isExpanded
                  ? theme.buttonText
                  : theme.buttonMutedText,
            boxShadow: isActivelyRecognizing
              ? theme.activeMicGlow
              : isKineticOrb
                ? 'inset 0 0 0 2px rgba(233, 213, 255, 0.22), 0 4px 14px rgba(109, 40, 217, 0.32)'
                : 'none',
          }}
          className={`relative ${radiusClass} flex items-center justify-center border transition-colors duration-200 hover:brightness-110 active:scale-[0.95] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60`}
        >
          {isExpanded ? (
            <TopMicIcon className="w-[17px] h-[17px]" />
          ) : (
            <ListeningMicIcon className="w-[20px] h-[20px]" />
          )}
        </motion.button>
      </div>
    );
  };

  const renderCloseButton = () => (
    <motion.button
      type="button"
      onClick={handleClosePress}
      aria-label="Close voice mode"
      initial={{scale: 0.92}}
      animate={{
        scale: 1,
        width: metrics.controlSize,
        height: metrics.controlSize,
      }}
      transition={SMOOTH_CONTROL}
      style={{
        backgroundColor: theme.buttonBg,
        borderColor: theme.buttonBorder,
        color: theme.buttonText,
      }}
      className={`${metrics.buttonRadiusClass} flex items-center justify-center border transition-colors duration-150 hover:brightness-110 active:scale-[0.95] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60`}
    >
      <CloseIcon className={isExpanded ? 'w-[15px] h-[15px]' : 'w-[16px] h-[16px]'} />
    </motion.button>
  );

  const renderWaveformTrigger = () => {
    const isKineticOrb = componentLayout === 'parchment-folio';
    return (
      <motion.button
        key="waveform-trigger"
        type="button"
        onClick={handleWaveformStart}
        aria-label="Activate voice listening"
        initial={{opacity: 0, scale: 0.94}}
        animate={{opacity: 1, scale: 1}}
        exit={{opacity: 0, scale: 0.94}}
        whileTap={{scale: 0.96}}
        transition={SMOOTH_CONTROL}
        style={{
          width: metrics.controlSize,
          height: metrics.controlSize,
          backgroundColor: isKineticOrb ? '#6d28d9' : theme.buttonBg,
          borderColor: isKineticOrb ? 'rgba(109, 40, 217, 0.58)' : theme.buttonBorder,
          color: isKineticOrb ? '#f8fafc' : theme.buttonText,
          boxShadow: isKineticOrb
            ? 'inset 0 0 0 2px rgba(233, 213, 255, 0.22), 0 4px 14px rgba(109, 40, 217, 0.3)'
            : 'none',
        }}
        className={`${isKineticOrb ? 'rounded-full' : metrics.buttonRadiusClass} border flex items-center justify-center transition-transform duration-150 hover:brightness-110 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60`}
      >
        <WaveformIcon className="w-[21px] h-[21px]" />
      </motion.button>
    );
  };

  const renderRightControls = () => (
    <div className="flex items-center justify-end shrink-0">
      <AnimatePresence mode="popLayout" initial={false}>
        {isIdle ? (
          renderWaveformTrigger()
        ) : (
          <motion.div
            key="mic-close-pair"
            initial={{opacity: 0, x: 10}}
            animate={{opacity: 1, x: 0}}
            exit={{opacity: 0, x: 8}}
            transition={SMOOTH_CONTROL}
            className={`flex items-center shrink-0 transition-[gap] duration-200 ${
              isExpanded ? 'gap-[10px]' : isSingleRowCompact ? 'gap-[10px]' : 'gap-[14px]'
            }`}
          >
            {renderMicButton()}
            {renderCloseButton()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const renderAvengersInputField = (placeholder: string, centered: boolean, fieldKey: string) => (
    <motion.div
      key={fieldKey}
      initial={{opacity: 0, y: 4}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0, y: -4}}
      transition={SMOOTH_TEXT}
      style={{
        backgroundColor: theme.inputWellBg,
        borderColor: theme.inputWellBorder,
      }}
      className={`w-full border backdrop-blur-sm flex items-center gap-3 transition-colors duration-300 ${
        metrics.inputWellRadiusClass
      } ${
        isSingleRowCompact
          ? 'px-3.5 py-2'
          : centered
            ? 'px-4 py-2.5 justify-center'
            : 'px-4 py-2.5'
      }`}
    >
      <span
        style={{color: theme.emblemColor}}
        className="shrink-0 flex items-center justify-center opacity-90"
      >
        {renderHeroEmblem(avengersEffect, isSingleRowCompact ? 'w-[18px] h-[18px]' : 'w-[20px] h-[20px]')}
      </span>

      <input
        type="text"
        value={localInput}
        onChange={(e) => setLocalInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && localInput.trim()) {
            setLocalTranscript(localInput.trim());
            onStageChange('voice');
          }
        }}
        placeholder={placeholder}
        aria-label={`${variation.name} text bar`}
        style={{
          color: theme.inputText,
          ['--placeholder-color' as string]: theme.placeholderText,
        }}
        className={`w-full min-w-0 bg-transparent leading-[1.3] tracking-[-0.01em] font-normal outline-none placeholder:text-[var(--placeholder-color)] ${
          centered ? 'text-center' : 'text-left'
        } ${
          isSingleRowCompact
            ? 'text-[15px] sm:text-[16px]'
            : isTile
              ? 'text-[16.5px] sm:text-[18px]'
              : 'text-[18.5px] sm:text-[20px]'
        }`}
      />

      {!isSingleRowCompact && !centered && (
        <span
          style={{color: theme.emblemColor}}
          className="hidden sm:inline-block font-display text-[11px] tracking-[0.08em] opacity-65 whitespace-nowrap shrink-0"
        >
          {barKicker}
        </span>
      )}
    </motion.div>
  );

  const renderPromptRegion = (centered = false) => {
    const alignCenter = isExpanded || centered;
    return (
      <div
        className={`w-full flex flex-col ${
          alignCenter
            ? 'items-center justify-center text-center'
            : 'items-stretch justify-center text-left'
        } ${isExpanded ? 'min-h-[82px]' : 'min-h-[42px]'}`}
      >
        {isExpanded && (
          <div className="inline-flex items-center justify-center gap-2 mb-2.5 opacity-85">
            <span style={{color: theme.emblemColor}} className="flex items-center">
              {renderHeroEmblem(avengersEffect, 'w-[16px] h-[16px]')}
            </span>
            <span
              style={{color: theme.emblemColor}}
              className="font-display text-[12px] tracking-[0.09em] whitespace-nowrap"
            >
              {barKicker}
            </span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {isIdle ? (
            renderAvengersInputField(idlePlaceholder, centered, 'idle-input')
          ) : isListeningBar ? (
            renderAvengersInputField(listeningPlaceholder, centered, 'listening-input')
          ) : isActivelyRecognizing ? (
            <motion.div
              key="voice-streaming"
              initial={{opacity: 0, y: 6}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -4}}
              transition={SMOOTH_TEXT}
              aria-live="polite"
              className={`w-full max-w-[360px] text-center leading-[1.42] px-2 ${
                useDisplayTranscript ? 'font-display tracking-[0.015em]' : 'tracking-[-0.01em]'
              } ${isTile ? 'text-[15.5px] sm:text-[17px]' : 'text-[17px] sm:text-[19px]'}`}
            >
              {finalWords.length === 0 && interimWords.length === 0 ? (
                <motion.span
                  initial={{opacity: 0.45}}
                  animate={{opacity: [0.45, 0.9, 0.45]}}
                  transition={{duration: 1.8, repeat: Infinity, ease: 'easeInOut'}}
                  style={{color: theme.placeholderText}}
                >
                  {listeningPlaceholder}
                </motion.span>
              ) : (
                <p className="flex flex-wrap items-center justify-center gap-x-[5px] gap-y-0.5 text-balance">
                  {finalWords.map((word, idx) => (
                    <motion.span
                      key={`vf-${idx}-${word}`}
                      initial={{opacity: 0, y: 5, filter: 'blur(4px)'}}
                      animate={{opacity: 1, y: 0, filter: 'blur(0px)'}}
                      transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
                      style={{color: theme.inputText}}
                    >
                      {word}
                    </motion.span>
                  ))}
                  {interimWords.map((word, idx) => (
                    <motion.span
                      key={`vi-${idx}-${word}`}
                      initial={{opacity: 0, y: 4, filter: 'blur(3px)'}}
                      animate={{opacity: 0.72, y: 0, filter: 'blur(0px)'}}
                      transition={{duration: 0.22, ease: [0.22, 1, 0.36, 1]}}
                      style={{color: theme.interimText}}
                    >
                      {word}
                    </motion.span>
                  ))}
                </p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="voice-editable"
              initial={{opacity: 0, y: 6}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -4}}
              transition={SMOOTH_TEXT}
              className="w-full flex justify-center"
            >
              <textarea
                value={localTranscript || defaultPrompt}
                onChange={(e) => setLocalTranscript(e.target.value)}
                rows={2}
                aria-label={`${variation.name} transcript`}
                style={{color: theme.inputText}}
                className={`w-full max-w-[360px] resize-none overflow-hidden bg-transparent text-center leading-[1.42] outline-none focus-visible:ring-1 focus-visible:ring-sky-400/30 rounded-xl px-2 py-1 ${
                  useDisplayTranscript ? 'font-display tracking-[0.015em]' : 'tracking-[-0.01em]'
                } ${isTile ? 'text-[15.5px] sm:text-[17px]' : 'text-[17px] sm:text-[19px]'}`}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  // Hero-specific armor, shield, rune, weave, and cosmic inlays across the entire text bar
  const renderArchitecturalOrnaments = () => {
    if (componentLayout === 'crest-frame') {
      // Iron Man: Stark gold HUD corner brackets + top cyan armor scanline
      const cornerStyle = {borderColor: theme.ornamentColor};
      return (
        <>
          <div
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(90deg, transparent 15%, rgba(56,189,248,0.55) 50%, transparent 85%)',
            }}
            className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] z-30"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-[9px] z-30">
            <span
              style={cornerStyle}
              className="absolute top-0 left-0 w-4 h-4 border-t-[1.5px] border-l-[1.5px] rounded-tl-[6px]"
            />
            <span
              style={cornerStyle}
              className="absolute top-0 right-0 w-4 h-4 border-t-[1.5px] border-r-[1.5px] rounded-tr-[6px]"
            />
            <span
              style={cornerStyle}
              className="absolute bottom-0 left-0 w-4 h-4 border-b-[1.5px] border-l-[1.5px] rounded-bl-[6px]"
            />
            <span
              style={cornerStyle}
              className="absolute bottom-0 right-0 w-4 h-4 border-b-[1.5px] border-r-[1.5px] rounded-br-[6px]"
            />
          </div>
        </>
      );
    }

    if (componentLayout === 'faceted-slab') {
      // Captain America: Iconic Crimson -> Silver -> Cobalt Vibranium top bar trim
      return (
        <div
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(90deg, transparent 4%, #dc2626 24%, #e2e8f0 50%, #2563eb 76%, transparent 96%)',
          }}
          className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] z-30 opacity-90"
        />
      );
    }

    if (componentLayout === 'astral-pill') {
      // Thor: Forged Asgardian electric storm rail, steel armor seam & Norse corner chevrons
      const runeColor = theme.ornamentColor;
      return (
        <>
          <div
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(90deg, transparent 6%, rgba(56,189,248,0.4) 26%, rgba(224,242,254,0.92) 50%, rgba(56,189,248,0.4) 74%, transparent 94%)',
              boxShadow: '0 0 14px rgba(56, 189, 248, 0.65)',
            }}
            className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] z-30"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-[8px] z-30">
            <span
              style={{borderColor: runeColor}}
              className="absolute top-0 left-0 w-3.5 h-3.5 border-t-[2px] border-l-[2px] rounded-tl-[4px] opacity-75"
            />
            <span
              style={{borderColor: runeColor}}
              className="absolute top-0 right-0 w-3.5 h-3.5 border-t-[2px] border-r-[2px] rounded-tr-[4px] opacity-75"
            />
            <span
              style={{borderColor: runeColor}}
              className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-[2px] border-l-[2px] rounded-bl-[4px] opacity-55"
            />
            <span
              style={{borderColor: runeColor}}
              className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-[2px] border-r-[2px] rounded-br-[4px] opacity-55"
            />
          </div>
        </>
      );
    }

    if (componentLayout === 'botanical-dock') {
      // Doctor Strange: Sanctum top golden mystic arc accent
      return (
        <div
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(90deg, transparent 10%, rgba(251,146,60,0.6) 38%, rgba(253,224,71,0.75) 50%, rgba(251,146,60,0.6) 62%, transparent 90%)',
          }}
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] z-30"
        />
      );
    }

    if (componentLayout === 'parchment-folio') {
      // Black Panther Wakanda Lab: Double geometric border + subtle Wakandan vibranium lattice pattern
      return (
        <>
          <div
            aria-hidden="true"
            style={{
              backgroundImage:
                'repeating-linear-gradient(60deg, rgba(109,40,217,0.032) 0px, rgba(109,40,217,0.032) 1px, transparent 1px, transparent 14px), repeating-linear-gradient(-60deg, rgba(109,40,217,0.032) 0px, rgba(109,40,217,0.032) 1px, transparent 1px, transparent 14px)',
              borderRadius: metrics.radius,
            }}
            className="pointer-events-none absolute inset-0 z-10"
          />
          <div
            aria-hidden="true"
            style={{
              borderColor: theme.ornamentColor,
              borderRadius: Math.max(4, metrics.radius - 5),
            }}
            className="pointer-events-none absolute inset-[7px] border z-30"
          />
        </>
      );
    }

    if (componentLayout === 'patronus-orb') {
      // Infinity Stones: Six miniature spectral stone bars inset at the crown of the monolith
      const stoneColors = ['#a855f7', '#3b82f6', '#ef4444', '#f97316', '#22c55e', '#facc15'];
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[10px] left-1/2 -translate-x-1/2 flex items-center gap-2 z-30"
        >
          {stoneColors.map((hex) => (
            <span
              key={hex}
              style={{
                backgroundColor: hex,
                boxShadow: `0 0 8px ${hex}`,
              }}
              className="w-3 h-[2.5px] rounded-full opacity-85"
            />
          ))}
        </div>
      );
    }

    return null;
  };

  // Render layout-specific interior structure
  const renderInteriorLayout = () => {
    // 1. Captain America & Thor compact single-row command bar in Idle/Listening
    if (isSingleRowCompact) {
      return (
        <div
          className={`relative z-20 flex items-center justify-between gap-3 w-full h-full px-4 sm:px-5 ${
            isListeningBar ? (componentLayout === 'astral-pill' ? 'pb-14 pt-2' : 'pb-7 pt-2') : ''
          }`}
        >
          {renderLeftControl()}
          <div className="flex-1 min-w-0">{renderPromptRegion(false)}</div>
          {renderRightControls()}
        </div>
      );
    }

    // 2. Thor expanded voice mode: Forged Asgardian storm triad elevated clearly above Mjolnir & lightning
    if (isAstralSymmetricVoice) {
      return (
        <div className="relative z-20 flex flex-col justify-between w-full h-full px-6 pt-8 pb-[96px]">
          {renderPromptRegion(true)}
          <div className="grid grid-cols-3 items-center gap-2">
            <div className="flex justify-start">{renderModeDropdown()}</div>
            <div className="flex justify-center">{renderMicButton(50, true)}</div>
            <div className="flex justify-end">{renderCloseButton()}</div>
          </div>
        </div>
      );
    }

    // 3. Doctor Strange: Split two-zone Sanctum bar with recessed lower golden control shelf
    if (isBotanicalDock) {
      return (
        <div className="relative z-20 flex flex-col justify-between w-full h-full">
          <div
            className={`flex-1 flex flex-col justify-center ${
              isExpanded ? 'px-6 pt-7 pb-3' : 'px-5 pt-4 pb-2.5'
            }`}
          >
            {renderPromptRegion(isExpanded)}
          </div>
          <div
            style={{
              borderColor: theme.dividerColor,
              backgroundColor: theme.dockBg,
              borderBottomLeftRadius: metrics.radius,
              borderBottomRightRadius: metrics.radius,
            }}
            className={`border-t backdrop-blur-sm flex items-center justify-between gap-4 ${
              isExpanded ? 'px-5 py-3 mb-12 mx-4 rounded-2xl border' : 'px-5 py-3'
            }`}
          >
            {renderLeftControl()}
            {renderRightControls()}
          </div>
        </div>
      );
    }

    // 4. Infinity Stones: Centered floating cosmic control dock hovering above the six stones
    if (isPatronusCenterDock) {
      return (
        <motion.div
          initial={false}
          animate={{
            paddingLeft: isExpanded ? 28 : 24,
            paddingRight: isExpanded ? 28 : 24,
            paddingTop: isExpanded ? (isTile ? 34 : 42) : isTile ? 26 : 30,
            paddingBottom: isExpanded ? (isTile ? 66 : 74) : isTile ? 20 : 24,
          }}
          transition={SMOOTH_MORPH}
          className="relative z-20 flex flex-col items-center justify-between w-full h-full"
        >
          {renderPromptRegion(true)}

          <div
            style={{
              backgroundColor: theme.dockBg,
              borderColor: theme.dividerColor,
            }}
            className="inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-full border backdrop-blur-md shadow-[0_10px_28px_rgba(2,8,22,0.5)]"
          >
            {renderLeftControl()}
            <span
              aria-hidden="true"
              style={{backgroundColor: theme.dividerColor}}
              className="w-px h-5"
            />
            {renderRightControls()}
          </div>
        </motion.div>
      );
    }

    // 5. Iron Man HUD & Black Panther Wakanda Lab: Framed two-row architectural bar
    return (
      <motion.div
        initial={false}
        animate={{
          paddingLeft: isExpanded ? (isTile ? 26 : 34) : isTile ? 22 : 28,
          paddingRight: isExpanded ? (isTile ? 26 : 34) : isTile ? 22 : 28,
          paddingTop: isExpanded ? (isTile ? 32 : 40) : isTile ? 20 : 24,
          paddingBottom: isExpanded ? (isTile ? 66 : 74) : isTile ? 18 : 22,
        }}
        transition={SMOOTH_MORPH}
        className="relative z-20 flex flex-col justify-between w-full h-full"
      >
        {renderPromptRegion(isExpanded)}
        <div className="flex items-center justify-between gap-4">
          {renderLeftControl()}
          {renderRightControls()}
        </div>
      </motion.div>
    );
  };

  return (
    <motion.section
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={`${variation.name} voice component`}
      initial={false}
      animate={{
        width: metrics.width,
        height: metrics.height,
        borderRadius: metrics.radius,
        backgroundColor: isExpanded ? theme.cardVoiceBg : theme.cardIdleBg,
        y: hovered ? -1.5 : 0,
      }}
      transition={SMOOTH_MORPH}
      style={{
        boxShadow: theme.cardShadow,
        backgroundImage: isExpanded ? theme.cardVoiceGradient : theme.cardIdleGradient,
      }}
      className="relative max-w-full select-none"
    >
      {/* Subtle Rim / Bezel */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{borderRadius: metrics.radius}}
        transition={SMOOTH_MORPH}
        style={{boxShadow: rimShadow}}
        className="pointer-events-none absolute inset-0 z-30 transition-shadow duration-500"
      />

      {/* Per-Hero Architectural Armor & Emblem Ornaments */}
      {renderArchitecturalOrnaments()}

      {/* Distinct Avengers Text Bar & Control Layout */}
      {renderInteriorLayout()}

      {/* Full-Height Clipped Voice-Depth Avengers Canvas Layer (Zero Horizontal Crop) */}
      <motion.div
        initial={false}
        animate={{borderRadius: metrics.radius}}
        transition={SMOOTH_MORPH}
        className="pointer-events-none absolute inset-0 overflow-hidden z-10"
      >
        <AnimatePresence initial={false}>
          {isListeningBar && (
            <motion.div
              key="listening-avengers"
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: 12}}
              transition={SMOOTH_WAVE}
              className="absolute inset-0"
            >
              <AvengersParticleWave
                variant="listening-bar"
                avengersEffect={avengersEffect}
                audioBandsRef={voice.audioBandsRef}
                hoverRef={hoverRef}
                palette={palette}
                isLightSurface={theme.isLight}
                isVoiceActive={true}
                boosted={boosted}
              />
            </motion.div>
          )}

          {isExpanded && (
            <motion.div
              key="voice-avengers"
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: 12}}
              transition={SMOOTH_WAVE}
              className="absolute inset-0"
            >
              <AvengersParticleWave
                variant="top-card"
                avengersEffect={avengersEffect}
                audioBandsRef={voice.audioBandsRef}
                hoverRef={hoverRef}
                palette={palette}
                isLightSurface={theme.isLight}
                isVoiceActive={true}
                boosted={boosted || isActivelyRecognizing}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
};
