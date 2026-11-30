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
  onUnavailable?: (warningMessage: string) => void;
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
  prefetchTexts?: (
    texts: string[],
    language: LanguageCode,
    geminiConfigured?: boolean,
  ) => Promise<void>;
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
  const nameRe =
    language === 'kn'
      ? /\bkannada\b/i
      : language === 'hi'
        ? /\bhindi\b/i
        : /\benglish\b/i;

  const normalizeTag = (tag: string) => tag.replace(/_/g, '-').toLowerCase();

  const searchPool = (pool: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null => {
    for (const tag of candidates) {
      const exact = pool.find((v) => normalizeTag(v.lang) === normalizeTag(tag));
      if (exact) return exact;
    }
    const prefixMatch = pool.find((v) => {
      const norm = normalizeTag(v.lang);
      return norm === basePrefix || norm.startsWith(`${basePrefix}-`);
    });
    if (prefixMatch) return prefixMatch;
    if (language !== 'en') {
      return pool.find((v) => nameRe.test(v.name || '')) || null;
    }
    return null;
  };

  if (preferLocal) {
    const localVoices = voices.filter((v) => v.localService);
    const localMatch = searchPool(localVoices);
    if (localMatch) return localMatch;
  }

  return searchPool(voices);
}

const MAX_CACHE_ITEMS = 45;
const IDB_NAME = 'pranavoice_tts_db';
const IDB_STORE = 'audio_clips';
const MAX_IDB_CLIPS = 120;

function openTtsDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbGetClip(key: string): Promise<string | null> {
  const db = await openTtsDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => {
        const val = req.result as { dataUrl?: string } | undefined;
        resolve(val?.dataUrl || null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbPutClip(key: string, dataUrl: string): Promise<void> {
  const db = await openTtsDb();
  if (!db) return;
  try {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    const store = tx.objectStore(IDB_STORE);
    store.put({ key, dataUrl, updatedAt: Date.now() });
    const countReq = store.count();
    countReq.onsuccess = () => {
      if (countReq.result > MAX_IDB_CLIPS) {
        const cursorReq = store.openCursor();
        cursorReq.onsuccess = () => {
          const cursor = cursorReq.result;
          if (cursor) cursor.delete();
        };
      }
    };
  } catch {
    // Ignore storage quota / IndexedDB write failures
  }
}

export class HybridSpeechSynthesisAdapter implements SpeechSynthesisAdapter {
  private voicesLoaded = false;
  private activeAudio: HTMLAudioElement | null = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private activeAbort: AbortController | null = null;
  private keepAliveTimer: number | null = null;
  private startWatchdogTimer: number | null = null;
  private lastCancelAt = 0;
  private audioCache = new Map<string, string>();
  private inFlightPrefetch = new Set<string>();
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
    void idbPutClip(key, dataUrl);
  }

  private async cacheGet(key: string): Promise<string | null> {
    const mem = this.audioCache.get(key);
    if (mem) return mem;
    const persisted = await idbGetClip(key);
    if (persisted) {
      if (this.audioCache.size >= MAX_CACHE_ITEMS) {
        const oldestKey = this.audioCache.keys().next().value;
        if (oldestKey) this.audioCache.delete(oldestKey);
      }
      this.audioCache.set(key, persisted);
    }
    return persisted;
  }

  private waitForVoices(timeoutMs = 500): Promise<SpeechSynthesisVoice[]> {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return Promise.resolve([]);
    }
    const existing = window.speechSynthesis.getVoices();
    if (existing.length > 0 || this.voicesLoaded) {
      return Promise.resolve(existing);
    }
    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        window.speechSynthesis.removeEventListener?.('voiceschanged', onChanged);
        window.clearTimeout(timer);
        resolve(window.speechSynthesis.getVoices());
      };
      const onChanged = () => {
        this.voicesLoaded = true;
        finish();
      };
      const timer = window.setTimeout(finish, timeoutMs);
      window.speechSynthesis.addEventListener?.('voiceschanged', onChanged);
    });
  }

  private clearSpeechTimers(): void {
    if (this.keepAliveTimer !== null) {
      window.clearInterval(this.keepAliveTimer);
      this.keepAliveTimer = null;
    }
    if (this.startWatchdogTimer !== null) {
      window.clearTimeout(this.startWatchdogTimer);
      this.startWatchdogTimer = null;
    }
  }

  private async playNativeDeviceSpeech(
    text: string,
    language: LanguageCode,
    mySeq: number,
    options?: SpeakOptions,
  ): Promise<SpeakResult> {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return {
        started: false,
        voiceAvailable: false,
        mode: 'unavailable',
        warningMessage: SUPPORTED_LANGUAGES[language].ttsUnavailableWarning,
      };
    }

    const voices = await this.waitForVoices(500);
    if (mySeq !== this.speakSequence) {
      return { started: false, voiceAvailable: true, mode: 'unavailable' };
    }

    const online =
      options?.isOnline ?? (typeof navigator !== 'undefined' ? navigator.onLine : true);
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

    // Wait briefly if speechSynthesis.cancel() just ran so Chromium does not drop the new utterance.
    const elapsedSinceCancel = Date.now() - this.lastCancelAt;
    if (elapsedSinceCancel < 75) {
      await new Promise((r) => window.setTimeout(r, 75 - elapsedSinceCancel));
      if (mySeq !== this.speakSequence) {
        return { started: false, voiceAvailable: true, mode: 'unavailable' };
      }
    }

    if (window.speechSynthesis.paused) {
      try {
        window.speechSynthesis.resume();
      } catch {
        // Ignore resume errors
      }
    }

    const utterance = new SpeechSynthesisUtterance(text);
    // Match utterance.lang to the actual matched voice's BCP-47 tag so OS engines don't reject en-IN for en-US voices.
    utterance.lang = matchedVoice?.lang || SUPPORTED_LANGUAGES[language].speechRecognitionLang;
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }
    utterance.rate = options?.rate ?? 0.92;
    utterance.pitch = 1;

    this.activeUtterance = utterance;
    this.clearSpeechTimers();

    let utteranceStarted = false;
    let utteranceFinished = false;

    const cleanup = () => {
      this.clearSpeechTimers();
      if (this.activeUtterance === utterance) {
        this.activeUtterance = null;
      }
    };

    utterance.onstart = () => {
      if (mySeq !== this.speakSequence || utteranceFinished) return;
      utteranceStarted = true;
      if (this.startWatchdogTimer !== null) {
        window.clearTimeout(this.startWatchdogTimer);
        this.startWatchdogTimer = null;
      }
      // Workaround for Chromium's 15-second pause bug on long utterances
      this.keepAliveTimer = window.setInterval(() => {
        if (
          typeof window !== 'undefined' &&
          'speechSynthesis' in window &&
          window.speechSynthesis.speaking &&
          !window.speechSynthesis.paused
        ) {
          window.speechSynthesis.resume();
        }
      }, 9000);
      options?.onStart?.();
    };

    utterance.onend = () => {
      if (utteranceFinished) return;
      utteranceFinished = true;
      cleanup();
      if (mySeq === this.speakSequence) {
        options?.onEnd?.();
      }
    };

    utterance.onerror = (ev: SpeechSynthesisErrorEvent) => {
      if (utteranceFinished) return;
      utteranceFinished = true;
      cleanup();
      const errType = ev?.error || '';
      if (
        mySeq === this.speakSequence &&
        errType !== 'canceled' &&
        errType !== 'interrupted'
      ) {
        options?.onUnavailable?.(SUPPORTED_LANGUAGES[language].ttsUnavailableWarning);
        options?.onError?.();
      }
    };

    // Watchdog: if a remote cloud voice (localService === false) hangs silently offline without firing onstart/onerror
    this.startWatchdogTimer = window.setTimeout(() => {
      if (
        !utteranceStarted &&
        !utteranceFinished &&
        mySeq === this.speakSequence &&
        !window.speechSynthesis.speaking
      ) {
        utteranceFinished = true;
        cleanup();
        try {
          window.speechSynthesis.cancel();
          this.lastCancelAt = Date.now();
        } catch {
          // Ignore cancel error
        }
        options?.onUnavailable?.(SUPPORTED_LANGUAGES[language].ttsUnavailableWarning);
        options?.onError?.();
      }
    }, 2000);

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

  async prefetchTexts(
    texts: string[],
    language: LanguageCode,
    _geminiConfigured?: boolean,
  ): Promise<void> {
    if (typeof window === 'undefined') return;
    const checkOnline = () => typeof navigator === 'undefined' || navigator.onLine !== false;
    if (!checkOnline()) return;

    for (const raw of texts) {
      if (!checkOnline()) return;
      const clean = raw.trim();
      if (!clean) continue;
      const cacheKey = `${language}:${clean}`;
      if (this.inFlightPrefetch.has(cacheKey)) continue;
      const existing = await this.cacheGet(cacheKey);
      if (existing) continue;

      this.inFlightPrefetch.add(cacheKey);
      try {
        const res = await fetch('/api/voice/tts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'PranaVoice',
          },
          body: JSON.stringify({ text: clean.slice(0, 1200), language }),
          signal: AbortSignal.timeout(12000),
        });
        if (res.ok) {
          const data = (await res.json()) as {
            audioBase64?: string;
            mimeType?: string;
          };
          if (data.audioBase64) {
            const mime = data.mimeType || 'audio/wav';
            this.cachePut(cacheKey, `data:${mime};base64,${data.audioBase64}`);
          }
        }
      } catch {
        // Prefetch is best-effort; ignore failures
      } finally {
        this.inFlightPrefetch.delete(cacheKey);
      }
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

    // 1. Play cached AI voice clip (memory or IndexedDB) immediately when available — works 100% offline too!
    const cached = await this.cacheGet(cacheKey);
    if (mySeq !== this.speakSequence) {
      return { started: false, voiceAvailable: true, mode: 'unavailable' };
    }
    if (cached) {
      const ok = await this.playAudioDataUrl(cached, rate, options);
      if (ok) {
        return { started: true, voiceAvailable: true, mode: 'ai_voice' };
      }
    }

    // 2. For Kannada and Hindi (or when browser lacks native voice), synthesize via server /api/voice/tts when online
    const hasNative = this.hasNativeVoiceForLanguage(language);
    const shouldUseCloudVoice =
      online && (language === 'kn' || language === 'hi' || !hasNative);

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
            ? AbortSignal.any([controller.signal, AbortSignal.timeout(12000)])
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
    return this.playNativeDeviceSpeech(clean, language, mySeq, options);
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
    this.clearSpeechTimers();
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
    if (this.activeUtterance) {
      this.activeUtterance.onstart = null;
      this.activeUtterance.onend = null;
      this.activeUtterance.onerror = null;
      this.activeUtterance = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (
        window.speechSynthesis.speaking ||
        window.speechSynthesis.pending ||
        window.speechSynthesis.paused
      ) {
        window.speechSynthesis.cancel();
        this.lastCancelAt = Date.now();
      }
    }
  }
}

export const speechSynthesisAdapter: SpeechSynthesisAdapter = new HybridSpeechSynthesisAdapter();
