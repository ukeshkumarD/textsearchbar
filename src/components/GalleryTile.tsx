import React from 'react';
import {Maximize2} from 'lucide-react';
import {VariationConfig} from '../data/variations';
import {VoiceRecognitionController} from '../hooks/useVoiceRecognition';
import {CardStage, MorphingVoiceCard} from './MorphingVoiceCard';

interface GalleryTileProps {
  variation: VariationConfig;
  stage: CardStage;
  onStageChange: (stage: CardStage) => void;
  voice: VoiceRecognitionController;
  isVoiceOwner: boolean;
  onClaimVoice: () => void;
  onFocus: () => void;
  spanFull?: boolean;
}

const STAGE_OPTIONS: Array<{id: CardStage; label: string}> = [
  {id: 'idle', label: 'Ask'},
  {id: 'listening', label: 'Listen'},
  {id: 'voice', label: 'Voice'},
];

export const GalleryTile: React.FC<GalleryTileProps> = ({
  variation,
  stage,
  onStageChange,
  voice,
  isVoiceOwner,
  onClaimVoice,
  onFocus,
  spanFull = false,
}) => {
  const {theme, palette} = variation;
  const [r, g, b] = palette.baseGlowRgb;

  const handleQuickStage = (nextStage: CardStage) => {
    if (nextStage === 'idle') {
      if (isVoiceOwner) voice.stopListening();
      onStageChange('idle');
    } else if (nextStage === 'listening') {
      onStageChange('listening');
    } else {
      onStageChange('voice');
    }
  };

  return (
    <article
      className={`group flex flex-col rounded-[28px] border border-white/[0.08] bg-[#0c0c0f] overflow-hidden transition-colors duration-300 hover:border-amber-200/[0.16] ${
        spanFull ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Atmospheric wizarding stage */}
      <div
        style={{
          backgroundColor: theme.stageBg,
          backgroundImage: theme.isLight
            ? `radial-gradient(62% 55% at 50% 100%, rgba(${r}, ${g}, ${b}, 0.14), transparent 76%)`
            : `radial-gradient(62% 55% at 50% 100%, rgba(${r}, ${g}, ${b}, 0.1), transparent 74%)`,
        }}
        className={`relative w-full flex items-center justify-center px-5 py-8 sm:px-8 sm:py-10 ${
          spanFull ? 'min-h-[404px] sm:min-h-[436px]' : 'min-h-[364px] sm:min-h-[390px]'
        }`}
      >
        <MorphingVoiceCard
          variation={variation}
          stage={stage}
          onStageChange={onStageChange}
          voice={voice}
          isVoiceOwner={isVoiceOwner}
          onClaimVoice={onClaimVoice}
          size={spanFull ? 'full' : 'tile'}
        />
      </div>

      {/* Clean unboxed editorial caption bar */}
      <footer className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-4 sm:px-6 border-t border-white/[0.06] bg-[#0b0d12]">
        <div className="min-w-0">
          <h2 className="font-display text-[17px] font-medium tracking-[0.02em] text-[#f1f5f9] leading-snug">
            <span className="font-sans text-[13.5px] text-[#6d7687] tabular-nums mr-2">
              {variation.index}.
            </span>
            {variation.name}
          </h2>
          <p className="text-[13px] text-[#848e9f] leading-snug mt-0.5">
            {variation.heroGroupLabel}{' '}
            <span aria-hidden="true" className="mx-1 text-[#434b59]">
              ·
            </span>{' '}
            {variation.componentStyleLabel}
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <nav
            aria-label={`${variation.name} stage controls`}
            className="flex items-center gap-2 text-[12.5px]"
          >
            {STAGE_OPTIONS.map((opt, idx) => (
              <React.Fragment key={opt.id}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#3a3731]">
                    /
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => handleQuickStage(opt.id)}
                  className={`cursor-pointer transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:underline ${
                    stage === opt.id
                      ? 'text-[#f5efe2] font-medium'
                      : 'text-[#7b756b] hover:text-[#c7bfb2]'
                  }`}
                >
                  {opt.label}
                </button>
              </React.Fragment>
            ))}
          </nav>

          <span aria-hidden="true" className="h-3.5 w-px bg-white/[0.09]" />

          <button
            type="button"
            onClick={onFocus}
            aria-label={`Inspect ${variation.name} full screen`}
            className="inline-flex items-center gap-1.5 text-[12.5px] text-[#9c9487] hover:text-[#f5efe2] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:underline"
          >
            <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Focus</span>
          </button>
        </div>
      </footer>
    </article>
  );
};
