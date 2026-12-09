import React, {useEffect} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {VariationConfig} from '../data/variations';
import {VoiceRecognitionController} from '../hooks/useVoiceRecognition';
import {CardStage, MorphingVoiceCard} from './MorphingVoiceCard';

interface FocusLightboxProps {
  variation: VariationConfig | null;
  stage: CardStage;
  onStageChange: (stage: CardStage) => void;
  voice: VoiceRecognitionController;
  onClaimVoice: () => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  totalCount: number;
}

export const FocusLightbox: React.FC<FocusLightboxProps> = ({
  variation,
  stage,
  onStageChange,
  voice,
  onClaimVoice,
  onClose,
  onPrev,
  onNext,
  totalCount,
}) => {
  useEffect(() => {
    if (!variation) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditingText =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (!isEditingText && e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      } else if (!isEditingText && e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [variation, onClose, onPrev, onNext]);

  const handleSelectStage = (nextStage: CardStage) => {
    onClaimVoice();
    if (nextStage === 'idle') {
      voice.stopListening();
      onStageChange('idle');
    } else if (nextStage === 'listening') {
      onStageChange('listening');
      voice.startAmbientListen(() => {
        onStageChange('voice');
      });
    } else {
      onStageChange('voice');
      voice.startRecognition();
    }
  };

  const isLight = variation?.theme.isLight ?? false;
  const [r, g, b] = variation?.palette.baseGlowRgb ?? [234, 179, 8];

  return (
    <AnimatePresence>
      {variation && (
        <motion.div
          key="focus-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${variation.name} fullscreen study`}
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
          style={{
            backgroundColor: variation.theme.stageBg,
            backgroundImage: isLight
              ? `radial-gradient(55% 48% at 50% 95%, rgba(${r}, ${g}, ${b}, 0.16), transparent 76%)`
              : `radial-gradient(55% 48% at 50% 95%, rgba(${r}, ${g}, ${b}, 0.12), transparent 74%)`,
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between px-5 py-5 sm:px-8 sm:py-7 overflow-y-auto"
        >
          {/* Top bar */}
          <header className="w-full max-w-[1200px] mx-auto flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p
                className={`font-display text-[15px] sm:text-[16px] font-medium tracking-[0.015em] ${
                  isLight ? 'text-[#261910]' : 'text-[#f3efe6]'
                }`}
              >
                <span
                  className={`font-sans tabular-nums mr-2 text-[13px] ${
                    isLight ? 'text-[#785e47]' : 'text-[#877f73]'
                  }`}
                >
                  {variation.index} / {String(totalCount).padStart(2, '0')}
                </span>
                {variation.name}
              </p>
              <p
                className={`text-[13px] mt-0.5 ${
                  isLight ? 'text-[#5c4734]' : 'text-[#90887b]'
                }`}
              >
                {variation.houseOrOrigin}{' '}
                <span aria-hidden="true" className="mx-1 opacity-50">
                  ·
                </span>{' '}
                {variation.componentStyleLabel}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous variation"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 ${
                  isLight
                    ? 'border-[#3b2817]/15 bg-[#faf4e6]/80 text-[#2b1d12] hover:bg-[#faf4e6]'
                    : 'border-white/10 bg-white/[0.04] text-[#ece6da] hover:bg-white/[0.09]'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next variation"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 ${
                  isLight
                    ? 'border-[#3b2817]/15 bg-[#faf4e6]/80 text-[#2b1d12] hover:bg-[#faf4e6]'
                    : 'border-white/10 bg-white/[0.04] text-[#ece6da] hover:bg-white/[0.09]'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close fullscreen view"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 ${
                  isLight
                    ? 'border-[#3b2817]/15 bg-[#faf4e6]/80 text-[#2b1d12] hover:bg-[#faf4e6]'
                    : 'border-white/10 bg-white/[0.04] text-[#ece6da] hover:bg-white/[0.09]'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Centered full-scale component */}
          <motion.div
            key={variation.id}
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            className="flex-1 flex items-center justify-center py-8"
          >
            <MorphingVoiceCard
              variation={variation}
              stage={stage}
              onStageChange={onStageChange}
              voice={voice}
              isVoiceOwner={true}
              onClaimVoice={onClaimVoice}
              size="full"
            />
          </motion.div>

          {/* Bottom quiet unboxed stage switcher */}
          <footer className="w-full max-w-[1200px] mx-auto flex flex-col items-center gap-2.5 pb-1">
            <nav
              aria-label="Voice interface steps"
              className="flex items-center gap-3 text-[13.5px] tracking-[0.005em]"
            >
              <button
                type="button"
                onClick={() => handleSelectStage('idle')}
                className={`cursor-pointer transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:underline ${
                  stage === 'idle'
                    ? isLight
                      ? 'text-[#261910] font-medium'
                      : 'text-[#f5efe2] font-medium'
                    : isLight
                      ? 'text-[#785e47] hover:text-[#261910]'
                      : 'text-[#7d766b] hover:text-[#cfc7ba]'
                }`}
              >
                Ask me anything
              </button>
              <span aria-hidden="true" className={isLight ? 'text-[#bba98c]' : 'text-[#39352e]'}>
                /
              </span>
              <button
                type="button"
                onClick={() => handleSelectStage('listening')}
                className={`cursor-pointer transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:underline ${
                  stage === 'listening'
                    ? isLight
                      ? 'text-[#261910] font-medium'
                      : 'text-[#f5efe2] font-medium'
                    : isLight
                      ? 'text-[#785e47] hover:text-[#261910]'
                      : 'text-[#7d766b] hover:text-[#cfc7ba]'
                }`}
              >
                Listening
              </button>
              <span aria-hidden="true" className={isLight ? 'text-[#bba98c]' : 'text-[#39352e]'}>
                /
              </span>
              <button
                type="button"
                onClick={() => handleSelectStage('voice')}
                className={`cursor-pointer transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:underline ${
                  stage === 'voice'
                    ? isLight
                      ? 'text-[#261910] font-medium'
                      : 'text-[#f5efe2] font-medium'
                    : isLight
                      ? 'text-[#785e47] hover:text-[#261910]'
                      : 'text-[#7d766b] hover:text-[#cfc7ba]'
                }`}
              >
                Voice recognition
              </button>
            </nav>
            <p className={`text-[12px] ${isLight ? 'text-[#7a6650]' : 'text-[#615b52]'}`}>
              Arrow keys to browse · Esc to close
            </p>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
