import {useCallback, useEffect, useRef, useState} from 'react';

export interface AudioBands {
  level: number;
  low: number;
  mid: number;
  high: number;
}

interface SpeechRecognitionResultItem {
  transcript: string;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  0: SpeechRecognitionResultItem;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResult>;
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: {error: string}) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

const DEMO_PHRASES = [
  'Set a timer for ten minutes and remind',
  'Play calm ambient focus audio for thirty minutes',
  'Remind me to review the design notes at four',
  'Draft a quick reminder for tomorrow morning',
];

export type ListeningMode = 'off' | 'ambient' | 'recognize';

export interface VoiceRecognitionController {
  listeningMode: ListeningMode;
  isListening: boolean;
  finalText: string;
  interimText: string;
  usingLiveSpeech: boolean;
  audioBandsRef: React.MutableRefObject<AudioBands>;
  startAmbientListen: (onSpeechDetected?: () => void) => void;
  startRecognition: () => void;
  stopListening: () => void;
  setFinalText: (text: string) => void;
  clearTranscript: () => void;
}

const DEFAULT_EXPANDED_TEXT = 'Set a timer for ten minutes and\nremind';

export function useVoiceRecognition(): VoiceRecognitionController {
  const [listeningMode, setListeningMode] = useState<ListeningMode>('off');
  const [finalText, setFinalText] = useState(DEFAULT_EXPANDED_TEXT);
  const [interimText, setInterimText] = useState('');
  const [usingLiveSpeech, setUsingLiveSpeech] = useState(false);

  const audioBandsRef = useRef<AudioBands>({
    level: 0,
    low: 0,
    mid: 0,
    high: 0,
  });

  const phraseIndexRef = useRef(0);
  const speechReceivedRef = useRef(false);
  const onSpeechDetectedRef = useRef<(() => void) | null>(null);

  const stopListening = useCallback(() => {
    setListeningMode('off');
    setInterimText('');
    setUsingLiveSpeech(false);
    onSpeechDetectedRef.current = null;
  }, []);

  const startAmbientListen = useCallback((onSpeechDetected?: () => void) => {
    onSpeechDetectedRef.current = onSpeechDetected ?? null;
    setInterimText('');
    setListeningMode('ambient');
  }, []);

  const startRecognition = useCallback(() => {
    onSpeechDetectedRef.current = null;
    setFinalText('');
    setInterimText('');
    setListeningMode('recognize');
  }, []);

  const clearTranscript = useCallback(() => {
    setListeningMode('off');
    setFinalText('');
    setInterimText('');
    setUsingLiveSpeech(false);
    onSpeechDetectedRef.current = null;
  }, []);

  useEffect(() => {
    if (listeningMode === 'off') {
      let decayRaf = 0;
      const decay = () => {
        const b = audioBandsRef.current;
        b.level *= 0.88;
        b.low *= 0.88;
        b.mid *= 0.88;
        b.high *= 0.88;
        if (b.level > 0.004) {
          decayRaf = requestAnimationFrame(decay);
        } else {
          b.level = 0;
          b.low = 0;
          b.mid = 0;
          b.high = 0;
        }
      };
      decayRaf = requestAnimationFrame(decay);
      return () => cancelAnimationFrame(decayRaf);
    }

    let cancelled = false;
    let rafId = 0;
    let demoTimerId: number | null = null;
    let fallbackCheckId: number | null = null;
    let stream: MediaStream | null = null;
    let audioCtx: AudioContext | null = null;
    let analyser: AnalyserNode | null = null;
    let dataArray: Uint8Array<ArrayBuffer> | null = null;
    let recognition: SpeechRecognitionLike | null = null;

    speechReceivedRef.current = false;

    const startSyntheticAudio = () => {
      const t0 = performance.now();
      const scale = listeningMode === 'ambient' ? 0.94 : 1.04;
      const tick = (now: number) => {
        if (cancelled) return;
        const t = (now - t0) * 0.001;
        // Realistic speech-depth cadence: soft breathing pauses punctuated by deeper vocal swells
        const syllableBurst = Math.pow(0.5 + 0.5 * Math.sin(t * 2.4 + Math.sin(t * 0.9)), 1.6);
        const speechGate = 0.2 + 0.8 * syllableBurst;
        const lowTarget =
          (0.28 + 0.42 * Math.sin(t * 4.4 + 0.3) * 0.5 + 0.32 * syllableBurst) * speechGate * scale;
        const midTarget =
          (0.32 + 0.36 * Math.sin(t * 6.8 + 1.4) * 0.5 + 0.34 * syllableBurst) * speechGate * scale;
        const highTarget =
          (0.2 + 0.28 * Math.sin(t * 10.2 + 2.2) * 0.5 + 0.24 * syllableBurst) * speechGate * scale;
        const levelTarget = Math.min(
          1,
          Math.max(0.12, (lowTarget * 1.15 + midTarget * 1.2 + highTarget * 0.8) / 2.6),
        );

        const b = audioBandsRef.current;
        b.low += (Math.max(0.08, lowTarget) - b.low) * 0.18;
        b.mid += (Math.max(0.1, midTarget) - b.mid) * 0.18;
        b.high += (Math.max(0.06, highTarget) - b.high) * 0.2;
        b.level += (levelTarget - b.level) * 0.18;

        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    const startAnimatedDemoTranscription = () => {
      if (cancelled || demoTimerId !== null || listeningMode !== 'recognize') return;
      const phrase = DEMO_PHRASES[phraseIndexRef.current % DEMO_PHRASES.length];
      phraseIndexRef.current += 1;
      const words = phrase.split(' ');
      let index = 0;

      const stepWord = () => {
        if (cancelled || speechReceivedRef.current) return;
        if (index < words.length) {
          const committed = words.slice(0, index).join(' ');
          const activeWord = words[index];
          setFinalText(committed);
          setInterimText(activeWord);
          index += 1;
          demoTimerId = window.setTimeout(stepWord, 225 + (index % 3) * 60);
        } else {
          setFinalText(phrase);
          setInterimText('');
          demoTimerId = window.setTimeout(() => {
            if (!cancelled) {
              setListeningMode('off');
            }
          }, 850);
        }
      };

      demoTimerId = window.setTimeout(stepWord, 220);
    };

    const initAudio = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        startSyntheticAudio();
        return;
      }

      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: {echoCancellation: true, noiseSuppression: true},
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        const AudioContextCtor =
          window.AudioContext ||
          (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
        audioCtx = new AudioContextCtor();
        const source = audioCtx.createMediaStreamSource(stream);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.74;
        source.connect(analyser);
        dataArray = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));

        const tick = () => {
          if (cancelled || !analyser || !dataArray) return;
          analyser.getByteFrequencyData(dataArray);

          const avgRange = (start: number, end: number) => {
            let sum = 0;
            const safeEnd = Math.min(end, dataArray!.length);
            for (let i = start; i < safeEnd; i++) sum += dataArray![i];
            return sum / Math.max(1, safeEnd - start) / 255;
          };

          const lowRaw = Math.min(1, Math.pow(avgRange(1, 10) * 1.9, 0.85));
          const midRaw = Math.min(1, Math.pow(avgRange(10, 28) * 2.3, 0.82));
          const highRaw = Math.min(1, Math.pow(avgRange(28, 56) * 2.7, 0.82));
          const levelRaw = Math.min(1, Math.max(0.12, lowRaw * 0.35 + midRaw * 0.45 + highRaw * 0.2));

          const b = audioBandsRef.current;
          b.low += (Math.max(0.08, lowRaw) - b.low) * 0.24;
          b.mid += (Math.max(0.1, midRaw) - b.mid) * 0.24;
          b.high += (Math.max(0.06, highRaw) - b.high) * 0.24;
          b.level += (levelRaw - b.level) * 0.24;

          rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
      } catch {
        if (!cancelled) {
          startSyntheticAudio();
        }
      }
    };

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (SpeechRec) {
      try {
        recognition = new SpeechRec();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        let committedAccum = '';

        recognition.onresult = (event) => {
          if (cancelled) return;
          const firstDetection = !speechReceivedRef.current;
          speechReceivedRef.current = true;
          if (demoTimerId !== null) {
            clearTimeout(demoTimerId);
            demoTimerId = null;
          }
          setUsingLiveSpeech(true);

          let interimAccum = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const res = event.results[i];
            const chunk = res[0]?.transcript ?? '';
            if (res.isFinal) {
              committedAccum = `${committedAccum} ${chunk}`.trim();
            } else {
              interimAccum += chunk;
            }
          }
          setFinalText(committedAccum);
          setInterimText(interimAccum.trim());

          if (firstDetection && onSpeechDetectedRef.current) {
            const cb = onSpeechDetectedRef.current;
            onSpeechDetectedRef.current = null;
            cb();
          }
        };

        recognition.onerror = () => {
          if (!cancelled && !speechReceivedRef.current) {
            setUsingLiveSpeech(false);
            if (listeningMode === 'recognize') {
              startAnimatedDemoTranscription();
            }
          }
        };

        recognition.onend = () => {
          if (!cancelled && speechReceivedRef.current) {
            setInterimText('');
            setListeningMode('off');
          }
        };

        recognition.start();
        setUsingLiveSpeech(true);

        if (listeningMode === 'recognize') {
          fallbackCheckId = window.setTimeout(() => {
            if (!cancelled && !speechReceivedRef.current) {
              startAnimatedDemoTranscription();
            }
          }, 1800);
        }
      } catch {
        setUsingLiveSpeech(false);
        if (listeningMode === 'recognize') {
          startAnimatedDemoTranscription();
        }
      }
    } else {
      setUsingLiveSpeech(false);
      if (listeningMode === 'recognize') {
        startAnimatedDemoTranscription();
      }
    }

    initAudio();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (demoTimerId !== null) clearTimeout(demoTimerId);
      if (fallbackCheckId !== null) clearTimeout(fallbackCheckId);
      if (recognition) {
        try {
          recognition.abort();
        } catch {
          // Ignore already-stopped recognition errors
        }
      }
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      if (audioCtx) {
        audioCtx.close().catch(() => {});
      }
    };
  }, [listeningMode]);

  return {
    listeningMode,
    isListening: listeningMode !== 'off',
    finalText,
    interimText,
    usingLiveSpeech,
    audioBandsRef,
    startAmbientListen,
    startRecognition,
    stopListening,
    setFinalText,
    clearTranscript,
  };
}
