import React, {useMemo, useState} from 'react';
import {Mic, MicOff} from 'lucide-react';
import {AVENGERS_VARIATIONS, AvengersFilter} from './data/variations';
import {CardStage} from './components/MorphingVoiceCard';
import {GalleryTile} from './components/GalleryTile';
import {FocusLightbox} from './components/FocusLightbox';
import {useVoiceRecognition} from './hooks/useVoiceRecognition';

const FILTER_OPTIONS: Array<{id: AvengersFilter; label: string}> = [
  {id: 'all', label: 'All'},
  {id: 'tech', label: 'Tech'},
  {id: 'heroes', label: 'Heroes'},
  {id: 'cosmic', label: 'Cosmic'},
];

const INITIAL_STAGES: Record<string, CardStage> = {
  'iron-man-arc': 'listening',
  'captain-shield': 'listening',
  'thor-mjolnir': 'voice',
  'doctor-strange': 'listening',
  'black-panther-wakanda': 'voice',
  'infinity-stones': 'listening',
};

export default function App() {
  const voice = useVoiceRecognition();
  const [filter, setFilter] = useState<AvengersFilter>('all');
  const [stages, setStages] = useState<Record<string, CardStage>>(INITIAL_STAGES);
  const [voiceOwnerId, setVoiceOwnerId] = useState<string>(AVENGERS_VARIATIONS[0].id);
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const visibleVariations = useMemo(() => {
    if (filter === 'all') return AVENGERS_VARIATIONS;
    return AVENGERS_VARIATIONS.filter((v) => v.filterGroup === filter);
  }, [filter]);

  const focusedVariation = useMemo(
    () => AVENGERS_VARIATIONS.find((v) => v.id === focusedId) ?? null,
    [focusedId],
  );

  const isLiveMicActive = voice.listeningMode !== 'off';

  const handleStageChange = (id: string, nextStage: CardStage) => {
    setStages((prev) => ({...prev, [id]: nextStage}));
  };

  const handleSyncAllStages = (nextStage: CardStage) => {
    if (nextStage === 'idle') {
      voice.stopListening();
    }
    setStages((prev) => {
      const next: Record<string, CardStage> = {...prev};
      for (const item of AVENGERS_VARIATIONS) {
        next[item.id] = nextStage;
      }
      return next;
    });
  };

  const handleToggleLiveMic = () => {
    if (isLiveMicActive) {
      voice.stopListening();
      return;
    }

    const activeId = focusedId ?? visibleVariations[0]?.id ?? AVENGERS_VARIATIONS[0].id;
    setVoiceOwnerId(activeId);

    setStages((prev) => {
      const next: Record<string, CardStage> = {...prev};
      for (const item of visibleVariations) {
        if (next[item.id] === 'idle') {
          next[item.id] = 'listening';
        }
      }
      return next;
    });

    voice.startAmbientListen(() => {
      setStages((prev) => ({...prev, [activeId]: 'voice'}));
    });
  };

  const handleStepFocus = (direction: -1 | 1) => {
    if (!focusedId) return;
    const pool = visibleVariations.length > 0 ? visibleVariations : AVENGERS_VARIATIONS;
    const idx = pool.findIndex((item) => item.id === focusedId);
    if (idx === -1) {
      setFocusedId(pool[0].id);
      return;
    }
    const nextIdx = (idx + direction + pool.length) % pool.length;
    setFocusedId(pool[nextIdx].id);
    setVoiceOwnerId(pool[nextIdx].id);
  };

  const allSameStage = useMemo<CardStage | null>(() => {
    if (visibleVariations.length === 0) return null;
    const first = stages[visibleVariations[0].id] ?? 'listening';
    return visibleVariations.every((v) => (stages[v.id] ?? 'listening') === first) ? first : null;
  }, [visibleVariations, stages]);

  return (
    <div className="min-h-screen w-full bg-[#07080b] text-[#eef2f7] flex flex-col">
      {/* 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-white/[0.07] bg-[#07080b]/88 backdrop-blur-md">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-8">
          <div className="font-display text-[18px] font-medium tracking-[0.03em] text-[#f3f6fa] whitespace-nowrap shrink-0">
            Avengers Voice Gallery
          </div>

          <nav
            aria-label="Filter variations by category"
            className="hidden md:flex items-center gap-7 text-[13.5px]"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 cursor-pointer transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:underline ${
                    active ? 'text-[#f8fafc] font-medium' : 'text-[#808a9b] hover:text-[#cbd5e1]'
                  }`}
                >
                  {opt.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[22px] h-[1.5px] bg-[#38bdf8]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleToggleLiveMic}
            className={`inline-flex items-center gap-2 h-9 px-4 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 ${
              isLiveMicActive
                ? 'bg-[#12364d] text-[#e0f2fe] border border-sky-400/45 hover:bg-[#16425e]'
                : 'bg-[#eef2f7] text-[#090b10] hover:bg-white'
            }`}
          >
            {isLiveMicActive ? (
              <>
                <MicOff className="w-3.5 h-3.5" />
                <span>Stop Live Mic</span>
              </>
            ) : (
              <>
                <Mic className="w-3.5 h-3.5" />
                <span>Start Live Mic</span>
              </>
            )}
          </button>
        </div>

        {/* Compact horizontal filter row for mobile viewports */}
        <nav
          aria-label="Filter variations by category"
          className="flex md:hidden items-center gap-5 px-5 pb-3 overflow-x-auto text-[13px]"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-[#f8fafc] font-medium' : 'text-[#808a9b]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Gallery Content */}
      <main className="flex-1 w-full max-w-[1320px] mx-auto px-5 sm:px-8 pt-9 pb-16 sm:pt-11 sm:pb-20">
        {/* Editorial Header Row */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="max-w-[660px]">
            <h1 className="font-display text-[32px] sm:text-[38px] font-medium tracking-[0.02em] text-[#f3f6fa] leading-[1.12] text-balance">
              Avengers Voice Studies
            </h1>
            <p className="text-[14.5px] sm:text-[15px] text-[#8a94a6] mt-2 leading-relaxed">
              Six distinct Avengers voice components featuring the Arc Reactor, Vibranium Shield,
              Mjolnir &amp; Bifrost, Eldritch Mandala, Wakanda Lab, and the Six Infinity Stones.
            </p>
          </div>

          <div className="flex items-center gap-2.5 text-[13px] shrink-0">
            <span className="text-[#697283]">Sync all</span>
            <button
              type="button"
              onClick={() => handleSyncAllStages('idle')}
              className={`cursor-pointer transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:underline ${
                allSameStage === 'idle'
                  ? 'text-[#f3f6fa] font-medium'
                  : 'text-[#7f899b] hover:text-[#cbd5e1]'
              }`}
            >
              Ask
            </button>
            <span aria-hidden="true" className="text-[#333a47]">
              /
            </span>
            <button
              type="button"
              onClick={() => handleSyncAllStages('listening')}
              className={`cursor-pointer transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:underline ${
                allSameStage === 'listening'
                  ? 'text-[#f3f6fa] font-medium'
                  : 'text-[#7f899b] hover:text-[#cbd5e1]'
              }`}
            >
              Listen
            </button>
            <span aria-hidden="true" className="text-[#333a47]">
              /
            </span>
            <button
              type="button"
              onClick={() => handleSyncAllStages('voice')}
              className={`cursor-pointer transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:underline ${
                allSameStage === 'voice'
                  ? 'text-[#f3f6fa] font-medium'
                  : 'text-[#7f899b] hover:text-[#cbd5e1]'
              }`}
            >
              Voice
            </button>
          </div>
        </section>

        {/* Responsive 2-Column Avengers Gallery Grid */}
        <section
          aria-label="Avengers voice component variations"
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {visibleVariations.map((variation) => (
            <GalleryTile
              key={variation.id}
              variation={variation}
              stage={stages[variation.id] ?? 'listening'}
              onStageChange={(nextStage) => handleStageChange(variation.id, nextStage)}
              voice={voice}
              isVoiceOwner={voiceOwnerId === variation.id}
              onClaimVoice={() => setVoiceOwnerId(variation.id)}
              onFocus={() => {
                setFocusedId(variation.id);
                setVoiceOwnerId(variation.id);
              }}
              spanFull={visibleVariations.length === 1}
            />
          ))}
        </section>
      </main>

      {/* Fullscreen Inspection Modal */}
      <FocusLightbox
        variation={focusedVariation}
        stage={focusedVariation ? (stages[focusedVariation.id] ?? 'listening') : 'listening'}
        onStageChange={(nextStage) => {
          if (focusedVariation) handleStageChange(focusedVariation.id, nextStage);
        }}
        voice={voice}
        onClaimVoice={() => {
          if (focusedVariation) setVoiceOwnerId(focusedVariation.id);
        }}
        onClose={() => setFocusedId(null)}
        onPrev={() => handleStepFocus(-1)}
        onNext={() => handleStepFocus(1)}
        totalCount={AVENGERS_VARIATIONS.length}
      />
    </div>
  );
}
