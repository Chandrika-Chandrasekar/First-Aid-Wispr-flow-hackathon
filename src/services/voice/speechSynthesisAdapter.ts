import { SUPPORTED_LANGUAGES } from '../../data/languages';
import type { LanguageCode } from '../../types/emergency';

export interface SpeakResult {
  started: boolean;
  voiceAvailable: boolean;
  mode: 'ai_voice' | 'device_tts' | 'unavailable';
  warningMessage?: string;
}

export interface SpeakOptions {
  rate?: number;
  isOnline?: boolean;
  geminiConfigured?: boolean;
  onLoading?: (loading: boolean) => void;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export interface SpeechSynthesisAdapter {
  isSupported: () => boolean;
  hasNativeVoiceForLanguage: (language: LanguageCode) => boolean;
  hasVoiceForLanguage: (language: LanguageCode, isOnline?: boolean) => boolean;
  speak: (
    text: string,
    language: LanguageCode,
    options?: SpeakOptions,
  ) => Promise<SpeakResult>;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

function findMatchingVoice(
  voices: SpeechSynthesisVoice[],
  language: LanguageCode,
  preferLocal = false,
): SpeechSynthesisVoice | null {
  const candidates = SUPPORTED_LANGUAGES[language].speechSynthesisLangs;
  const basePrefix = language.toLowerCase();

  const searchPool = (pool: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null => {
    for (const tag of candidates) {
      const exact = pool.find((v) => v.lang.toLowerCase() === tag.toLowerCase());
      if (exact) return exact;
    }
    const prefixMatch = pool.find((v) => v.lang.toLowerCase().startsWith(basePrefix));
    return prefixMatch || null;
  };

  if (preferLocal) {
    const localVoices = voices.filter((v) => v.localService);
    const localMatch = searchPool(localVoices);
    if (localMatch) return localMatch;
  }

  return searchPool(voices);
}

const MAX_CACHE_ITEMS = 35;

export class HybridSpeechSynthesisAdapter implements SpeechSynthesisAdapter {
  private voicesLoaded = false;
  private activeAudio: HTMLAudioElement | null = null;
  private activeAbort: AbortController | null = null;
  private audioCache = new Map<string, string>();
  private speakSequence = 0;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const load = () => {
        window.speechSynthesis.getVoices();
        this.voicesLoaded = true;
      };
      load();
      window.speechSynthesis.addEventListener?.('voiceschanged', load);
    }
  }

  isSupported(): boolean {
    return (
      typeof window !== 'undefined' &&
      ('speechSynthesis' in window || typeof Audio !== 'undefined')
    );
  }

  hasNativeVoiceForLanguage(language: LanguageCode): boolean {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) {
      return this.voicesLoaded ? false : language === 'en';
    }
    return findMatchingVoice(voices, language, true) !== null;
  }

  hasVoiceForLanguage(language: LanguageCode, isOnline = true): boolean {
    if (isOnline) return true;
    return this.hasNativeVoiceForLanguage(language);
  }

  private cachePut(key: string, dataUrl: string): void {
    if (this.audioCache.has(key)) {
      this.audioCache.delete(key);
    } else if (this.audioCache.size >= MAX_CACHE_ITEMS) {
      const oldestKey = this.audioCache.keys().next().value;
      if (oldestKey) this.audioCache.delete(oldestKey);
    }
    this.audioCache.set(key, dataUrl);
  }

  private playNativeDeviceSpeech(
    text: string,
    language: LanguageCode,
    options?: SpeakOptions,
  ): SpeakResult {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return {
        started: false,
        voiceAvailable: false,
        mode: 'unavailable',
        warningMessage: SUPPORTED_LANGUAGES[language].ttsUnavailableWarning,
      };
    }

    const online =
      options?.isOnline ?? (typeof navigator !== 'undefined' ? navigator.onLine : true);
    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = findMatchingVoice(voices, language, !online);

    // STRICT NON-SUBSTITUTION RULE:
    // Never silently fall back to an English voice when Kannada or Hindi voice output is unavailable.
    if (!matchedVoice && language !== 'en') {
      return {
        started: false,
        voiceAvailable: false,
        mode: 'unavailable',
        warningMessage: SUPPORTED_LANGUAGES[language].ttsUnavailableWarning,
      };
    }

    if (voices.length > 0 && !matchedVoice) {
      return {
        started: false,
        voiceAvailable: false,
        mode: 'unavailable',
        warningMessage: SUPPORTED_LANGUAGES[language].ttsUnavailableWarning,
      };
    }

    // If offline and the only matched voice is a remote cloud voice (localService === false), warn cleanly for kn/hi
    // or avoid silent failure; for local voices or undetermined voices, speak directly.
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = SUPPORTED_LANGUAGES[language].speechRecognitionLang;
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }
    utterance.rate = options?.rate ?? 0.92;
    utterance.pitch = 1;

    utterance.onstart = () => options?.onStart?.();
    utterance.onend = () => options?.onEnd?.();
    utterance.onerror = () => options?.onError?.();

    window.speechSynthesis.speak(utterance);
    return { started: true, voiceAvailable: true, mode: 'device_tts' };
  }

  private async playAudioDataUrl(
    dataUrl: string,
    rate: number,
    options?: SpeakOptions,
  ): Promise<boolean> {
    if (typeof Audio === 'undefined') return false;
    const audio = new Audio(dataUrl);
    audio.playbackRate = rate;
    this.activeAudio = audio;

    audio.onplay = () => options?.onStart?.();
    audio.onended = () => {
      if (this.activeAudio === audio) {
        this.activeAudio = null;
      }
      options?.onEnd?.();
    };
    audio.onerror = () => {
      if (this.activeAudio === audio) {
        this.activeAudio = null;
      }
      options?.onError?.();
    };

    try {
      await audio.play();
      return true;
    } catch {
      if (this.activeAudio === audio) {
        this.activeAudio = null;
      }
      return false;
    }
  }

  async speak(
    text: string,
    language: LanguageCode,
    options?: SpeakOptions,
  ): Promise<SpeakResult> {
    const clean = text.trim();
    if (!clean) {
      return { started: false, voiceAvailable: true, mode: 'unavailable' };
    }

    this.stop();
    const mySeq = ++this.speakSequence;
    const online =
      options?.isOnline ?? (typeof navigator !== 'undefined' ? navigator.onLine : true);
    const rate = options?.rate ?? 0.92;
    const cacheKey = `${language}:${clean}`;

    // 1. Play cached AI voice clip immediately if available
    const cached = this.audioCache.get(cacheKey);
    if (cached) {
      const ok = await this.playAudioDataUrl(cached, rate, options);
      if (ok) {
        return { started: true, voiceAvailable: true, mode: 'ai_voice' };
      }
    }

    // 2. For Kannada and Hindi (or when browser lacks native voice), synthesize via server-side Gemini TTS when online & configured
    const hasNative = this.hasNativeVoiceForLanguage(language);
    const canUseCloudVoice = options?.geminiConfigured !== false;
    const shouldUseCloudVoice =
      online && canUseCloudVoice && (language === 'kn' || language === 'hi' || !hasNative);

    if (shouldUseCloudVoice) {
      const controller = new AbortController();
      this.activeAbort = controller;
      options?.onLoading?.(true);

      try {
        const res = await fetch('/api/voice/tts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'PranaVoice',
          },
          body: JSON.stringify({ text: clean.slice(0, 1200), language }),
          signal: AbortSignal.any
            ? AbortSignal.any([controller.signal, AbortSignal.timeout(15000)])
            : controller.signal,
        });

        options?.onLoading?.(false);

        if (mySeq !== this.speakSequence) {
          return { started: false, voiceAvailable: true, mode: 'unavailable' };
        }

        if (res.ok) {
          const data = (await res.json()) as {
            audioBase64?: string;
            mimeType?: string;
          };
          if (data.audioBase64) {
            const mime = data.mimeType || 'audio/wav';
            const dataUrl = `data:${mime};base64,${data.audioBase64}`;
            this.cachePut(cacheKey, dataUrl);
            const played = await this.playAudioDataUrl(dataUrl, rate, options);
            if (played) {
              return { started: true, voiceAvailable: true, mode: 'ai_voice' };
            }
          }
        }
      } catch {
        options?.onLoading?.(false);
        if (mySeq !== this.speakSequence) {
          return { started: false, voiceAvailable: true, mode: 'unavailable' };
        }
      } finally {
        if (this.activeAbort === controller) {
          this.activeAbort = null;
        }
      }
    }

    if (mySeq !== this.speakSequence) {
      return { started: false, voiceAvailable: true, mode: 'unavailable' };
    }

    // 3. Offline or cloud-unavailable fallback: strictly match native voice in the exact selected language
    return this.playNativeDeviceSpeech(clean, language, options);
  }

  pause(): void {
    if (this.activeAudio && !this.activeAudio.paused) {
      this.activeAudio.pause();
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
    }
  }

  resume(): void {
    if (this.activeAudio && this.activeAudio.paused) {
      this.activeAudio.play().catch(() => {});
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
    }
  }

  stop(): void {
    this.speakSequence += 1;
    if (this.activeAbort) {
      this.activeAbort.abort();
      this.activeAbort = null;
    }
    if (this.activeAudio) {
      try {
        this.activeAudio.pause();
        this.activeAudio.currentTime = 0;
        this.activeAudio.onplay = null;
        this.activeAudio.onended = null;
        this.activeAudio.onerror = null;
      } catch {
        // Ignore audio cleanup errors
      }
      this.activeAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
}

export const speechSynthesisAdapter: SpeechSynthesisAdapter = new HybridSpeechSynthesisAdapter();
