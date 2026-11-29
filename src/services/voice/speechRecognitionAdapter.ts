import { SUPPORTED_LANGUAGES } from '../../data/languages';
import type { LanguageCode } from '../../types/emergency';

export interface SpeechRecognitionCallbacks {
  onInterimResult: (text: string) => void;
  onFinalResult: (text: string, detectedLanguage?: LanguageCode) => void;
  onError: (errorCode: SpeechRecognitionErrorCode, message: string) => void;
  onStatusChange: (
    status: 'idle' | 'requesting_permission' | 'listening' | 'transcribing' | 'error',
  ) => void;
}

export type SpeechRecognitionErrorCode =
  | 'unsupported'
  | 'permission_denied'
  | 'no_speech'
  | 'network_unavailable'
  | 'aborted'
  | 'unknown';

export interface StartSpeechOptions {
  autoDetectLanguage?: boolean;
  isOnline?: boolean;
  geminiConfigured?: boolean;
}

export interface SpeechRecognitionAdapter {
  isSupported: () => boolean;
  isMultilingualRecorderSupported: () => boolean;
  start: (
    language: LanguageCode,
    callbacks: SpeechRecognitionCallbacks,
    options?: StartSpeechOptions,
  ) => Promise<void>;
  stop: () => void;
}

interface BrowserSpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
}

interface SpeechRecognitionResultEvent {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string; confidence: number };
    };
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
  message?: string;
}

function getSpeechRecognitionCtor(): (new () => BrowserSpeechRecognition) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRecognition;
    webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function pickRecorderMimeType(): string {
  if (typeof MediaRecorder === 'undefined') return 'audio/webm';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  for (const m of candidates) {
    if (MediaRecorder.isTypeSupported?.(m)) return m;
  }
  return 'audio/webm';
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Failed to read audio recording.'));
    reader.readAsDataURL(blob);
  });
}

export class HybridSpeechRecognitionAdapter implements SpeechRecognitionAdapter {
  private recognition: BrowserSpeechRecognition | null = null;
  private isListening = false;
  private mediaRecorder: MediaRecorder | null = null;
  private mediaStream: MediaStream | null = null;
  private silenceTimer: number | null = null;
  private maxDurationTimer: number | null = null;
  private audioCtx: AudioContext | null = null;
  private silenceRafId: number | null = null;
  private abortedManually = false;

  isSupported(): boolean {
    return this.isMultilingualRecorderSupported() || getSpeechRecognitionCtor() !== null;
  }

  isMultilingualRecorderSupported(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof MediaRecorder !== 'undefined' &&
      Boolean(navigator.mediaDevices?.getUserMedia)
    );
  }

  async start(
    language: LanguageCode,
    callbacks: SpeechRecognitionCallbacks,
    options?: StartSpeechOptions,
  ): Promise<void> {
    this.abortInternal();
    this.abortedManually = false;

    const online =
      options?.isOnline ?? (typeof navigator !== 'undefined' ? navigator.onLine : true);
    const hasNativeStt = getSpeechRecognitionCtor() !== null;
    const hasRecorder = this.isMultilingualRecorderSupported();
    const canUseCloudVoice = options?.geminiConfigured !== false;

    // When online, Gemini key is available, and MediaRecorder is supported, prefer multilingual Gemini transcription
    // when auto-detecting language OR when browser SpeechRecognition is unavailable (e.g. Firefox/Safari/non-Chrome).
    const preferMultilingualAiMic =
      online && canUseCloudVoice && hasRecorder && (options?.autoDetectLanguage !== false || !hasNativeStt);

    if (preferMultilingualAiMic) {
      await this.startMultilingualRecorder(language, callbacks);
      return;
    }

    if (hasNativeStt) {
      await this.startBrowserSpeechRecognition(language, callbacks);
      return;
    }

    callbacks.onStatusChange('error');
    callbacks.onError(
      'unsupported',
      online && !canUseCloudVoice
        ? 'Gemini API key not set for cloud voice transcription, and browser speech input is unavailable. Please type or tap an emergency category below.'
        : 'Voice input is not supported in this browser. Please type what happened or tap an emergency scenario card below.',
    );
  }

  private async startMultilingualRecorder(
    preferredLanguage: LanguageCode,
    callbacks: SpeechRecognitionCallbacks,
  ): Promise<void> {
    callbacks.onStatusChange('requesting_permission');

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      callbacks.onStatusChange('error');
      callbacks.onError(
        'permission_denied',
        'Microphone permission was denied or no microphone was found. Please allow microphone access or type/tap your emergency below.',
      );
      return;
    }

    this.mediaStream = stream;
    const mimeType = pickRecorderMimeType();
    const chunks: Blob[] = [];

    try {
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      this.mediaRecorder = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunks.push(ev.data);
        }
      };

      recorder.onstart = () => {
        this.isListening = true;
        callbacks.onStatusChange('listening');
        this.startSilenceWatcher(stream, () => {
          if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
            this.mediaRecorder.stop();
          }
        });
        this.maxDurationTimer = window.setTimeout(() => {
          if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
            this.mediaRecorder.stop();
          }
        }, 14000);
      };

      recorder.onstop = async () => {
        this.cleanupRecorderResources();
        if (this.abortedManually) {
          callbacks.onStatusChange('idle');
          return;
        }

        const recordedBlob = new Blob(chunks, { type: recorder.mimeType || mimeType || 'audio/webm' });
        if (recordedBlob.size < 1000) {
          callbacks.onStatusChange('error');
          callbacks.onError(
            'no_speech',
            'No speech was detected. Please tap the microphone again and speak clearly near your phone.',
          );
          return;
        }

        callbacks.onStatusChange('transcribing');
        try {
          const audioBase64 = await blobToBase64(recordedBlob);
          const res = await fetch('/api/voice/transcribe', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Requested-With': 'PranaVoice',
            },
            body: JSON.stringify({
              audioBase64,
              mimeType: recordedBlob.type || 'audio/webm',
              preferredLanguage,
            }),
            signal: AbortSignal.timeout(22000),
          });

          if (!res.ok) {
            const errJson = (await res.json().catch(() => ({}))) as {
              error?: string;
              code?: string;
            };
            callbacks.onStatusChange('error');
            if (res.status === 503 && errJson.code === 'GEMINI_NOT_CONFIGURED') {
              callbacks.onError(
                'network_unavailable',
                'Gemini API key not set for cloud voice transcription. Please type or tap an emergency category below.',
              );
            } else {
              callbacks.onError(
                'network_unavailable',
                'Voice transcription service is temporarily busy. Please tap the microphone again, or type or tap an emergency category below.',
              );
            }
            return;
          }

          const data = (await res.json()) as {
            transcript?: string;
            detectedLanguage?: LanguageCode;
          };

          const transcript = (data.transcript || '').trim();
          if (!transcript) {
            callbacks.onStatusChange('error');
            callbacks.onError(
              'no_speech',
              'Could not hear clear words. Please speak closer to the microphone or type below.',
            );
            return;
          }

          callbacks.onStatusChange('idle');
          callbacks.onFinalResult(transcript, data.detectedLanguage);
        } catch {
          callbacks.onStatusChange('error');
          callbacks.onError(
            'network_unavailable',
            'Voice transcription could not reach the server. Please type or tap an emergency category below.',
          );
        }
      };

      recorder.onerror = () => {
        this.cleanupRecorderResources();
        callbacks.onStatusChange('error');
        callbacks.onError(
          'unknown',
          'Could not record audio from the microphone. Please type or tap an emergency below.',
        );
      };

      recorder.start(250);
    } catch {
      this.cleanupRecorderResources();
      callbacks.onStatusChange('error');
      callbacks.onError(
        'unknown',
        'Could not start voice recording. Please type or tap an emergency below.',
      );
    }
  }

  private startSilenceWatcher(stream: MediaStream, onSilenceComplete: () => void): void {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      this.audioCtx = ctx;
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);

      const data = new Uint8Array(analyser.fftSize);
      const startedAt = Date.now();
      let heardSpeech = false;
      let lastSpeechAt = Date.now();

      const check = () => {
        if (!this.mediaRecorder || this.mediaRecorder.state !== 'recording') return;
        analyser.getByteTimeDomainData(data);
        let sumSq = 0;
        for (let i = 0; i < data.length; i += 1) {
          const v = (data[i] - 128) / 128;
          sumSq += v * v;
        }
        const rms = Math.sqrt(sumSq / data.length);
        const now = Date.now();

        if (rms > 0.015) {
          heardSpeech = true;
          lastSpeechAt = now;
        }

        if (heardSpeech && now - startedAt > 1100 && now - lastSpeechAt > 1800) {
          onSilenceComplete();
          return;
        }

        this.silenceRafId = window.requestAnimationFrame(check);
      };

      this.silenceRafId = window.requestAnimationFrame(check);
    } catch {
      // Silence detection is optional; user can tap Stop or wait for max duration
    }
  }

  private async startBrowserSpeechRecognition(
    language: LanguageCode,
    callbacks: SpeechRecognitionCallbacks,
  ): Promise<void> {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;

    callbacks.onStatusChange('requesting_permission');

    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      } catch {
        callbacks.onStatusChange('error');
        callbacks.onError(
          'permission_denied',
          'Microphone permission was denied or no microphone was found. Please allow microphone access or type/tap your emergency below.',
        );
        return;
      }
    }

    try {
      const rec = new Ctor();
      this.recognition = rec;
      rec.lang = SUPPORTED_LANGUAGES[language].speechRecognitionLang;
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;

      let latestFinal = '';
      let lastEmittedFinal = '';

      rec.onstart = () => {
        this.isListening = true;
        callbacks.onStatusChange('listening');
      };

      rec.onresult = (event: SpeechRecognitionResultEvent) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const res = event.results[i];
          const text = res[0]?.transcript || '';
          if (res.isFinal) {
            latestFinal += (latestFinal ? ' ' : '') + text.trim();
          } else {
            interim += text;
          }
        }
        if (interim.trim()) {
          callbacks.onInterimResult(interim.trim());
        }
        const cleanedFinal = latestFinal.trim();
        if (cleanedFinal && cleanedFinal !== lastEmittedFinal) {
          lastEmittedFinal = cleanedFinal;
          callbacks.onFinalResult(cleanedFinal);
        }
      };

      rec.onerror = (event: SpeechRecognitionErrorEventLike) => {
        this.isListening = false;
        callbacks.onStatusChange('error');
        const code = event.error;
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          callbacks.onError(
            'permission_denied',
            'Microphone permission was denied. Please enable microphone access or use the visual buttons below.',
          );
        } else if (code === 'no-speech') {
          callbacks.onError(
            'no_speech',
            'No speech was detected. Please tap the microphone again and speak clearly near your phone.',
          );
        } else if (code === 'network') {
          callbacks.onError(
            'network_unavailable',
            'Browser speech recognition needs an internet connection on this device. Please type or tap an emergency category below.',
          );
        } else if (code === 'aborted') {
          callbacks.onError('aborted', 'Listening stopped.');
        } else {
          callbacks.onError(
            'unknown',
            'Speech recognition encountered an issue. Please type or tap an emergency below.',
          );
        }
      };

      rec.onend = () => {
        this.isListening = false;
        callbacks.onStatusChange('idle');
      };

      rec.start();
    } catch {
      this.isListening = false;
      callbacks.onStatusChange('error');
      callbacks.onError(
        'unknown',
        'Could not start speech recognition. Please type or tap an emergency category below.',
      );
    }
  }

  private cleanupRecorderResources(): void {
    this.isListening = false;
    if (this.silenceTimer !== null) {
      window.clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
    if (this.maxDurationTimer !== null) {
      window.clearTimeout(this.maxDurationTimer);
      this.maxDurationTimer = null;
    }
    if (this.silenceRafId !== null) {
      window.cancelAnimationFrame(this.silenceRafId);
      this.silenceRafId = null;
    }
    if (this.audioCtx) {
      this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((t) => t.stop());
      this.mediaStream = null;
    }
    this.mediaRecorder = null;
  }

  private abortInternal(): void {
    this.abortedManually = true;
    if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
      try {
        this.mediaRecorder.stop();
      } catch {
        // Ignore cleanup errors
      }
    }
    this.cleanupRecorderResources();

    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch {
        // Ignore cleanup errors
      }
      this.recognition = null;
      this.isListening = false;
    }
  }

  stop(): void {
    // If MediaRecorder is currently recording, stopping it triggers onstop -> transcribe & analyze
    if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
      try {
        this.mediaRecorder.stop();
        return;
      } catch {
        // Fall through to full cleanup
      }
    }

    this.abortedManually = true;
    this.cleanupRecorderResources();

    if (this.recognition) {
      try {
        if (this.isListening) {
          this.recognition.stop();
        } else {
          this.recognition.abort();
        }
      } catch {
        // Ignore cleanup errors
      }
      this.recognition = null;
      this.isListening = false;
    }
  }
}

export const speechRecognitionAdapter: SpeechRecognitionAdapter =
  new HybridSpeechRecognitionAdapter();
