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
  processLocally?: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
}

interface BrowserSpeechRecognitionCtor {
  new (): BrowserSpeechRecognition;
  available?: (options: { langs: string[]; processLocally?: boolean }) => Promise<string>;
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

type LocalizedErrorKey =
  | 'unsupported_no_key'
  | 'unsupported_browser'
  | 'unsupported_offline'
  | 'permission_denied'
  | 'audio_capture'
  | 'no_speech'
  | 'cloud_no_key'
  | 'cloud_busy'
  | 'cloud_switched_browser'
  | 'cloud_unreachable'
  | 'record_failed'
  | 'start_record_failed'
  | 'browser_network_offline'
  | 'browser_network_online'
  | 'language_unavailable_offline'
  | 'aborted'
  | 'unknown_stt'
  | 'start_stt_failed';

const VOICE_ERROR_MESSAGES: Record<LanguageCode, Record<LocalizedErrorKey, string>> = {
  en: {
    unsupported_no_key:
      'Gemini API key not set for cloud voice transcription, and browser speech input is unavailable. Please type or tap a command/emergency below.',
    unsupported_browser:
      'Voice input is not supported in this browser. Please type what happened or tap a quick command or emergency card below.',
    unsupported_offline:
      'Offline voice microphone is not supported in this browser. Type your emergency or command below, or tap any offline category card.',
    permission_denied:
      'Microphone permission was denied or no microphone was found. Allow microphone access, or type/tap your emergency or command below.',
    audio_capture:
      'No working microphone was detected or another app is using it. Please check your mic, or type/tap a command below.',
    no_speech:
      'No speech was detected. Tap the microphone again and speak clearly, or type/tap a command below.',
    cloud_no_key:
      'Gemini API key not set for cloud voice transcription. Please type or tap an emergency category below.',
    cloud_busy:
      'Voice transcription service is temporarily busy. Tap the microphone again, or type/tap below.',
    cloud_switched_browser:
      'Cloud voice service was busy — switched to device browser voice. Tap the microphone again to speak, or type/tap below.',
    cloud_unreachable:
      'Voice transcription could not reach the server. Check your connection, or type/tap your emergency or command below.',
    record_failed:
      'Could not record audio from the microphone. Please type or tap a command or emergency below.',
    start_record_failed:
      'Could not start voice recording. Please type or tap a command or emergency below.',
    browser_network_offline:
      'You are offline and this device’s browser speech engine requires an internet connection. Type your command or emergency below, or use the quick command buttons — all triage & commands work 100% offline.',
    browser_network_online:
      'Browser speech recognition could not reach its speech service. Please retry or type/tap your emergency or command below.',
    language_unavailable_offline:
      'Offline speech recognition pack for this language is not installed on this device. Please type or tap a command or emergency below.',
    aborted: 'Listening stopped.',
    unknown_stt:
      'Speech recognition encountered an issue. Please type or tap a command or emergency below.',
    start_stt_failed:
      'Could not start speech recognition. Please type or tap a command or emergency below.',
  },
  kn: {
    unsupported_no_key:
      'ಕ್ಲೌಡ್ ಧ್ವನಿ ಲಿಪ್ಯಂತರಕ್ಕೆ Gemini API ಕೀ ಸೆಟ್ ಆಗಿಲ್ಲ ಮತ್ತು ಬ್ರೌಸರ್ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಆದೇಶ/ತುರ್ತು ಕಾರ್ಡ್ ಒತ್ತಿರಿ.',
    unsupported_browser:
      'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಏನಾಯಿತು ಎಂದು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಕೆಳಗಿನ ತ್ವರಿತ ಆದೇಶ/ಕಾರ್ಡ್ ಒತ್ತಿರಿ.',
    unsupported_offline:
      'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಆಫ್‌ಲೈನ್ ಮೈಕ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ. ಕೆಳಗೆ ನಿಮ್ಮ ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಅಥವಾ ಆದೇಶವನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಆಫ್‌ಲೈನ್ ಕಾರ್ಡ್ ಒತ್ತಿರಿ.',
    permission_denied:
      'ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ ಅಥವಾ ಮೈಕ್ರೊಫೋನ್ ಕಂಡುಬಂದಿಲ್ಲ. ಅನುಮತಿ ನೀಡಿ, ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ / ಬಟನ್ ಒತ್ತಿರಿ.',
    audio_capture:
      'ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಮೈಕ್ರೊಫೋನ್ ಕಂಡುಬಂದಿಲ್ಲ ಅಥವಾ ಬೇರೆ ಆ್ಯಪ್ ಬಳಸುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ತ್ವರಿತ ಬಟನ್ ಒತ್ತಿರಿ.',
    no_speech:
      'ಯಾವುದೇ ಮಾತು ಕೇಳಿಸಲಿಲ್ಲ. ಮೈಕ್ರೊಫೋನ್ ಮತ್ತೆ ಒತ್ತಿ ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ, ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
    cloud_no_key:
      'ಕ್ಲೌಡ್ ಧ್ವನಿಗೆ Gemini API ಕೀ ಸೆಟ್ ಆಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ತುರ್ತು ವರ್ಗವನ್ನು ಒತ್ತಿರಿ.',
    cloud_busy:
      'ಧ್ವನಿ ಸೇವೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ಕಾರ್ಯನಿರತವಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
    cloud_switched_browser:
      'ಕ್ಲೌಡ್ ಧ್ವನಿ ಸೇವೆ ಕಾರ್ಯನಿರತವಾಗಿತ್ತು — ಸಾಧನದ ಬ್ರೌಸರ್ ಧ್ವನಿಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ. ಮಾತನಾಡಲು ಮೈಕ್ ಮತ್ತೆ ಒತ್ತಿರಿ, ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
    cloud_unreachable:
      'ಧ್ವನಿ ಸೇವೆಯನ್ನು ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ತುರ್ತು/ಆದೇಶ ಬಟನ್ ಒತ್ತಿರಿ.',
    record_failed:
      'ಮೈಕ್ರೊಫೋನ್‌ನಿಂದ ಧ್ವನಿ ರೆಕಾರ್ಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಬಟನ್ ಒತ್ತಿರಿ.',
    start_record_failed:
      'ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್ ಆರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಬಟನ್ ಒತ್ತಿರಿ.',
    browser_network_offline:
      'ನೀವು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿದ್ದೀರಿ ಮತ್ತು ಈ ಸಾಧನದ ಬ್ರೌಸರ್ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಗೆ ಇಂಟರ್ನೆಟ್ ಬೇಕಾಗುತ್ತದೆ. ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ತ್ವರಿತ ಆದೇಶ ಬಟನ್ ಒತ್ತಿರಿ — ಎಲ್ಲಾ ಆದೇಶಗಳು ಮತ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ 100% ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತವೆ.',
    browser_network_online:
      'ಬ್ರೌಸರ್ ಧ್ವನಿ ಸೇವೆಯನ್ನು ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
    language_unavailable_offline:
      'ಈ ಭಾಷೆಯ ಆಫ್‌ಲೈನ್ ಧ್ವನಿ ಪ್ಯಾಕ್ ಈ ಸಾಧನದಲ್ಲಿ ಸ್ಥಾಪಿತವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ತ್ವರಿತ ಬಟನ್ ಒತ್ತಿರಿ.',
    aborted: 'ಆಲಿಸುವಿಕೆ ನಿಲ್ಲಿಸಲಾಗಿದೆ.',
    unknown_stt:
      'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯಲ್ಲಿ ಸಮಸ್ಯೆ ಉಂಟಾಗಿದೆ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ತ್ವರಿತ ಬಟನ್ ಒತ್ತಿರಿ.',
    start_stt_failed:
      'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಆರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಬಟನ್ ಒತ್ತಿರಿ.',
  },
  hi: {
    unsupported_no_key:
      'क्लाउड वॉइस ट्रांसक्रिप्शन के लिए Gemini API कुंजी सेट नहीं है और ब्राउज़र वॉइस इनपुट उपलब्ध नहीं है। कृपया नीचे टाइप करें या श्रेणी चुनें।',
    unsupported_browser:
      'इस ब्राउज़र में वॉइस इनपुट समर्थित नहीं है। कृपया नीचे टाइप करें या त्वरित कमांड/आपातकालीन कार्ड दबाएँ।',
    unsupported_offline:
      'इस ब्राउज़र में ऑफ़लाइन माइक्रोफ़ोन उपलब्ध नहीं है। नीचे अपना कमांड या स्थिति टाइप करें, या ऑफ़लाइन कार्ड चुनें।',
    permission_denied:
      'माइक्रोफ़ोन की अनुमति अस्वीकार की गई या माइक्रोफ़ोन नहीं मिला। अनुमति दें, या नीचे टाइप करें / बटन दबाएँ।',
    audio_capture:
      'कोई कार्यशील माइक्रोफ़ोन नहीं मिला या कोई अन्य ऐप उसका उपयोग कर रहा है। कृपया नीचे टाइप करें या त्वरित बटन दबाएँ।',
    no_speech:
      'कोई आवाज़ सुनाई नहीं दी। माइक फिर दबाकर साफ़ बोलें, या नीचे टाइप करें / कमांड चुनें।',
    cloud_no_key:
      'क्लाउड वॉइस के लिए Gemini API कुंजी सेट नहीं है। कृपया नीचे टाइप करें या आपातकालीन श्रेणी चुनें।',
    cloud_busy:
      'वॉइस सेवा अस्थायी रूप से व्यस्त है। माइक फिर दबाएँ या नीचे टाइप करें।',
    cloud_switched_browser:
      'क्लाउड वॉइस सेवा व्यस्त थी — अब डिवाइस ब्राउज़र वॉइस चालू है। बोलने के लिए माइक फिर दबाएँ, या नीचे टाइप करें।',
    cloud_unreachable:
      'वॉइस सेवा सर्वर से जुड़ नहीं सकी। कृपया नीचे टाइप करें या त्वरित कमांड/श्रेणी दबाएँ।',
    record_failed:
      'माइक्रोफ़ोन से ऑडियो रिकॉर्ड नहीं हो सका। कृपया नीचे टाइप करें या बटन दबाएँ।',
    start_record_failed:
      'वॉइस रिकॉर्डिंग शुरू नहीं हो सकी। कृपया नीचे टाइप करें या बटन दबाएँ।',
    browser_network_offline:
      'आप ऑफ़लाइन हैं और इस डिवाइस के ब्राउज़र का स्पीच इंजन इंटरनेट मांगता है। कृपया नीचे टाइप करें या त्वरित कमांड बटन दबाएँ — सभी कमांड और प्राथमिक चिकित्सा 100% ऑफ़लाइन काम करते हैं।',
    browser_network_online:
      'ब्राउज़र स्पीच सेवा से संपर्क नहीं हो सका। कृपया पुनः प्रयास करें या नीचे टाइप करें।',
    language_unavailable_offline:
      'इस भाषा का ऑफ़लाइन स्पीच पैक इस डिवाइस पर इंस्टॉल नहीं है। कृपया नीचे टाइप करें या त्वरित बटन दबाएँ।',
    aborted: 'सुनना बंद कर दिया गया।',
    unknown_stt:
      'वॉइस पहचान में समस्या आई। कृपया नीचे टाइप करें या त्वरित बटन दबाएँ।',
    start_stt_failed:
      'वॉइस पहचान शुरू नहीं हो सकी। कृपया नीचे टाइप करें या बटन दबाएँ।',
  },
};

function msg(language: LanguageCode, key: LocalizedErrorKey): string {
  return VOICE_ERROR_MESSAGES[language]?.[key] || VOICE_ERROR_MESSAGES.en[key];
}

function getSpeechRecognitionCtor(): BrowserSpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: BrowserSpeechRecognitionCtor;
    webkitSpeechRecognition?: BrowserSpeechRecognitionCtor;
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
  private cloudTranscribeCooldownUntil = 0;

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
    const cloudAvailable =
      Date.now() >= this.cloudTranscribeCooldownUntil &&
      (options?.geminiConfigured === true || (!hasNativeStt && options?.geminiConfigured !== false));

    // When online, Gemini key is confirmed available, cloud hasn't cooled down, and MediaRecorder is supported,
    // prefer multilingual Gemini transcription when auto-detecting language OR when native SpeechRecognition is absent.
    const preferMultilingualAiMic =
      online && cloudAvailable && hasRecorder && (options?.autoDetectLanguage !== false || !hasNativeStt);

    if (preferMultilingualAiMic) {
      await this.startMultilingualRecorder(language, callbacks);
      return;
    }

    if (hasNativeStt) {
      await this.startBrowserSpeechRecognition(language, callbacks, online, canUseCloudVoice);
      return;
    }

    callbacks.onStatusChange('error');
    callbacks.onError(
      'unsupported',
      !online
        ? msg(language, 'unsupported_offline')
        : online && options?.geminiConfigured === false
          ? msg(language, 'unsupported_no_key')
          : msg(language, 'unsupported_browser'),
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
    } catch (err) {
      const name = err instanceof Error ? err.name : '';
      const isCaptureErr = name === 'NotFoundError' || name === 'NotReadableError';
      callbacks.onStatusChange('error');
      callbacks.onError(
        'permission_denied',
        msg(preferredLanguage, isCaptureErr ? 'audio_capture' : 'permission_denied'),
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
          callbacks.onError('no_speech', msg(preferredLanguage, 'no_speech'));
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
            const hasNativeStt = getSpeechRecognitionCtor() !== null;
            if (res.status === 503 && errJson.code === 'GEMINI_NOT_CONFIGURED') {
              this.cloudTranscribeCooldownUntil = Number.MAX_SAFE_INTEGER;
              callbacks.onStatusChange('error');
              callbacks.onError(
                'network_unavailable',
                msg(preferredLanguage, hasNativeStt ? 'cloud_switched_browser' : 'cloud_no_key'),
              );
            } else {
              this.cloudTranscribeCooldownUntil = Date.now() + 180_000;
              callbacks.onStatusChange('error');
              callbacks.onError(
                'network_unavailable',
                msg(preferredLanguage, hasNativeStt ? 'cloud_switched_browser' : 'cloud_busy'),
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
            callbacks.onError('no_speech', msg(preferredLanguage, 'no_speech'));
            return;
          }

          callbacks.onStatusChange('idle');
          callbacks.onFinalResult(transcript, data.detectedLanguage);
        } catch {
          const hasNativeStt = getSpeechRecognitionCtor() !== null;
          this.cloudTranscribeCooldownUntil = Date.now() + 180_000;
          callbacks.onStatusChange('error');
          callbacks.onError(
            'network_unavailable',
            msg(preferredLanguage, hasNativeStt ? 'cloud_switched_browser' : 'cloud_unreachable'),
          );
        }
      };

      recorder.onerror = () => {
        this.cleanupRecorderResources();
        callbacks.onStatusChange('error');
        callbacks.onError('unknown', msg(preferredLanguage, 'record_failed'));
      };

      recorder.start(250);
    } catch {
      this.cleanupRecorderResources();
      callbacks.onStatusChange('error');
      callbacks.onError('unknown', msg(preferredLanguage, 'start_record_failed'));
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
    isOnline: boolean,
    canUseCloudVoice = false,
    langOverride?: string,
  ): Promise<void> {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;

    callbacks.onStatusChange('requesting_permission');

    const sttLang = langOverride || SUPPORTED_LANGUAGES[language].speechRecognitionLang;

    // Enable Chrome 139+ on-device speech recognition when offline and an on-device pack is installed.
    let useLocalProcess = false;
    if (!isOnline && typeof Ctor.available === 'function') {
      try {
        const availability = await Ctor.available({ langs: [sttLang], processLocally: true });
        if (availability === 'available') {
          useLocalProcess = true;
        }
      } catch {
        // Ignore if browser throws for unsupported local capability check
      }
    }

    try {
      const rec = new Ctor();
      this.recognition = rec;
      rec.lang = sttLang;
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      if (useLocalProcess) {
        rec.processLocally = true;
      }

      let latestFinal = '';
      let latestInterim = '';
      let lastEmittedFinal = '';
      let hasError = false;
      let retryingFallback = false;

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
        latestInterim = interim.trim();
        if (latestInterim) {
          callbacks.onInterimResult(latestInterim);
        }
        const cleanedFinal = latestFinal.trim();
        if (cleanedFinal && cleanedFinal !== lastEmittedFinal) {
          lastEmittedFinal = cleanedFinal;
          callbacks.onFinalResult(cleanedFinal, language);
        }
      };

      rec.onerror = (event: SpeechRecognitionErrorEventLike) => {
        this.isListening = false;
        const code = event.error;

        // If regional tag (e.g. kn-IN) is rejected by browser, retry once with base tag (kn)
        if (code === 'language-not-supported' && sttLang !== language && !langOverride) {
          retryingFallback = true;
          this.recognition = null;
          void this.startBrowserSpeechRecognition(
            language,
            callbacks,
            isOnline,
            canUseCloudVoice,
            language,
          );
          return;
        }

        // If browser STT cannot reach its service or rejects language while cloud voice is available, fall back seamlessly
        if (
          (code === 'network' || code === 'language-not-supported' || code === 'service-not-allowed') &&
          isOnline &&
          canUseCloudVoice &&
          this.isMultilingualRecorderSupported()
        ) {
          retryingFallback = true;
          this.recognition = null;
          void this.startMultilingualRecorder(language, callbacks);
          return;
        }

        hasError = true;
        callbacks.onStatusChange('error');
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          callbacks.onError('permission_denied', msg(language, 'permission_denied'));
        } else if (code === 'audio-capture') {
          callbacks.onError('permission_denied', msg(language, 'audio_capture'));
        } else if (code === 'no-speech') {
          callbacks.onError('no_speech', msg(language, 'no_speech'));
        } else if (code === 'network') {
          const stillOffline =
            !isOnline || (typeof navigator !== 'undefined' && navigator.onLine === false);
          callbacks.onError(
            'network_unavailable',
            msg(language, stillOffline ? 'browser_network_offline' : 'browser_network_online'),
          );
        } else if (code === 'language-not-supported') {
          callbacks.onError(
            'unsupported',
            msg(language, isOnline ? 'unknown_stt' : 'language_unavailable_offline'),
          );
        } else if (code === 'aborted') {
          callbacks.onError('aborted', msg(language, 'aborted'));
        } else {
          callbacks.onError('unknown', msg(language, 'unknown_stt'));
        }
      };

      rec.onend = () => {
        this.isListening = false;
        if (retryingFallback) return;

        // Flush any interim Kannada/Hindi/English speech if the engine ended or user tapped Stop before isFinal fired
        if (!this.abortedManually && !hasError && !lastEmittedFinal) {
          const fallbackText = (latestFinal || latestInterim).trim();
          if (fallbackText) {
            lastEmittedFinal = fallbackText;
            callbacks.onFinalResult(fallbackText, language);
          }
        }
        callbacks.onStatusChange('idle');
      };

      rec.start();
    } catch {
      this.isListening = false;
      callbacks.onStatusChange('error');
      callbacks.onError('unknown', msg(language, 'start_stt_failed'));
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

    const wasListening = this.isListening;
    this.cleanupRecorderResources();

    if (this.recognition) {
      try {
        if (wasListening) {
          this.abortedManually = false;
          this.recognition.stop();
        } else {
          this.abortedManually = true;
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
