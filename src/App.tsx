import React, {useMemo, useState} from 'react';
import {Mic, MicOff} from 'lucide-react';
import {HARRY_POTTER_VARIATIONS, WizardingFilter} from './data/variations';
import {CardStage} from './components/MorphingVoiceCard';
import {GalleryTile} from './components/GalleryTile';
import {FocusLightbox} from './components/FocusLightbox';
import {useVoiceRecognition} from './hooks/useVoiceRecognition';

const FILTER_OPTIONS: Array<{id: WizardingFilter; label: string}> = [
  {id: 'all', label: 'All'},
  {id: 'landmarks', label: 'Landmarks'},
  {id: 'artifacts', label: 'Artifacts'},
  {id: 'spells', label: 'Spells'},
];

const INITIAL_STAGES: Record<string, CardStage> = {
  'hogwarts-clock-tower': 'listening',
  'golden-snitch': 'listening',
  'astronomy-tower': 'voice',
  'time-turner': 'listening',
  'marauders-parchment': 'voice',
  'expecto-patronum': 'listening',
};

export default function App() {
  const voice = useVoiceRecognition();
  const [filter, setFilter] = useState<WizardingFilter>('all');
  const [stages, setStages] = useState<Record<string, CardStage>>(INITIAL_STAGES);
  const [voiceOwnerId, setVoiceOwnerId] = useState<string>(HARRY_POTTER_VARIATIONS[0].id);
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const visibleVariations = useMemo(() => {
    if (filter === 'all') return HARRY_POTTER_VARIATIONS;
    return HARRY_POTTER_VARIATIONS.filter((v) => v.filterGroup === filter);
  }, [filter]);

  const focusedVariation = useMemo(
    () => HARRY_POTTER_VARIATIONS.find((v) => v.id === focusedId) ?? null,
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
      for (const item of HARRY_POTTER_VARIATIONS) {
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

    const activeId = focusedId ?? visibleVariations[0]?.id ?? HARRY_POTTER_VARIATIONS[0].id;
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
    const pool = visibleVariations.length > 0 ? visibleVariations : HARRY_POTTER_VARIATIONS;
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
    <div className="min-h-screen w-full bg-[#070708] text-[#f0ece3] flex flex-col">
      {/* 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-white/[0.07] bg-[#070708]/88 backdrop-blur-md">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-8">
          <div className="font-display text-[16px] font-medium tracking-[0.02em] text-[#f5efe2] whitespace-nowrap shrink-0">
            Wizarding Voice Gallery
          </div>

          <nav
            aria-label="Filter variations by collection"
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
                    active ? 'text-[#f7f2e7] font-medium' : 'text-[#878075] hover:text-[#d5cdc0]'
                  }`}
                >
                  {opt.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[22px] h-[1.5px] bg-[#d8b468]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleToggleLiveMic}
            className={`inline-flex items-center gap-2 h-9 px-4 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 ${
              isLiveMicActive
                ? 'bg-[#3d2914] text-[#fef3c7] border border-amber-400/45 hover:bg-[#4e3419]'
                : 'bg-[#efe8d8] text-[#120f0b] hover:bg-[#faf5ea]'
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
          aria-label="Filter variations by collection"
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
                  active ? 'text-[#f7f2e7] font-medium' : 'text-[#878075]'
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
            <h1 className="font-display text-[28px] sm:text-[34px] font-medium tracking-[0.01em] text-[#f5efe2] leading-[1.15] text-balance">
              Harry Potter Voice Studies
            </h1>
            <p className="text-[14.5px] sm:text-[15px] text-[#928b7f] mt-2 leading-relaxed">
              Six bespoke Harry Potter voice components featuring the Hogwarts Clock Tower, Golden
              Snitch, Astronomy Orrery, Time-Turner, Marauder&apos;s Map, and Patronus aura.
            </p>
          </div>

          <div className="flex items-center gap-2.5 text-[13px] shrink-0">
            <span className="text-[#6f685e]">Sync all</span>
            <button
              type="button"
              onClick={() => handleSyncAllStages('idle')}
              className={`cursor-pointer transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:underline ${
                allSameStage === 'idle'
                  ? 'text-[#f5efe2] font-medium'
                  : 'text-[#847d72] hover:text-[#d5cdc0]'
              }`}
            >
              Ask
            </button>
            <span aria-hidden="true" className="text-[#3a3630]">
              /
            </span>
            <button
              type="button"
              onClick={() => handleSyncAllStages('listening')}
              className={`cursor-pointer transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:underline ${
                allSameStage === 'listening'
                  ? 'text-[#f5efe2] font-medium'
                  : 'text-[#847d72] hover:text-[#d5cdc0]'
              }`}
            >
              Listen
            </button>
            <span aria-hidden="true" className="text-[#3a3630]">
              /
            </span>
            <button
              type="button"
              onClick={() => handleSyncAllStages('voice')}
              className={`cursor-pointer transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:underline ${
                allSameStage === 'voice'
                  ? 'text-[#f5efe2] font-medium'
                  : 'text-[#847d72] hover:text-[#d5cdc0]'
              }`}
            >
              Voice
            </button>
          </div>
        </section>

        {/* Responsive 2-Column Wizarding Gallery Grid */}
        <section
          aria-label="Harry Potter voice component variations"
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
        totalCount={HARRY_POTTER_VARIATIONS.length}
      />
    </div>
  );
}
