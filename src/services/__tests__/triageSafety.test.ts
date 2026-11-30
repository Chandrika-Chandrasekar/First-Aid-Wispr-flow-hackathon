import { describe, expect, it } from 'vitest';
import { INDIA_CITY_PRESETS } from '../../services/hospitalService';
import { getOfflineHospitalsForCoords } from '../../data/offlineHospitals';
import {
  classifyEmergencyOffline,
  detectScriptLanguage,
  normalizeAgeGroup,
} from '../offlineClassifier';
import { parseVoiceCommand } from '../voice/voiceCommandParser';

describe('PranaVoice Triage Safety & Negation Guards', () => {
  it('blocks negated bleeding ("I am not bleeding") from triggering severe_bleeding', () => {
    const res = classifyEmergencyOffline('I am not bleeding, just chest pain', 'en');
    expect(res.extractedContext.hasSevereBleeding).toBe('no');
    expect(res.protocolId).toBe('heart_attack');
  });

  it('routes negated-only input ("no bleeding") to unclear_emergency clarification', () => {
    const res = classifyEmergencyOffline('There is no bleeding at all', 'en');
    expect(res.extractedContext.hasSevereBleeding).toBe('no');
    expect(res.protocolId).toBe('unclear_emergency');
    expect(res.needsClarification).toBe(true);
  });

  it('preserves active bleeding when user says "won\'t stop bleeding"', () => {
    const res = classifyEmergencyOffline("Deep cut on arm and it won't stop bleeding", 'en');
    expect(res.protocolId).toBe('severe_bleeding');
    expect(res.extractedContext.hasSevereBleeding).toBe('yes');
  });

  it('prioritizes cardiac_arrest_cpr over road_accidents when victim is not breathing', () => {
    const res = classifyEmergencyOffline(
      'Bike accident, he fell down, unconscious and not breathing normally',
      'en',
    );
    expect(res.protocolId).toBe('cardiac_arrest_cpr');
    expect(res.extractedContext.isConscious).toBe('no');
    expect(res.extractedContext.isBreathingNormally).toBe('no');
    expect(res.secondaryProtocolIds).toContain('road_accidents');
  });

  it('routes unconscious person who IS breathing normally to unconscious_breathing', () => {
    const res = classifyEmergencyOffline(
      'My father fainted and is unconscious but breathing normally',
      'en',
    );
    expect(res.protocolId).toBe('unconscious_breathing');
    expect(res.extractedContext.isConscious).toBe('no');
    expect(res.extractedContext.isBreathingNormally).toBe('yes');
  });

  it('differentiates child/infant choking from adult choking', () => {
    const childRes = classifyEmergencyOffline('My 2 year old baby is choking on a coin', 'en');
    expect(childRes.protocolId).toBe('child_infant_choking');
    expect(childRes.extractedContext.patientAgeGroup).toBe('infant');

    const adultRes = classifyEmergencyOffline(
      'Adult man is choking on food and cannot speak',
      'en',
    );
    expect(adultRes.protocolId).toBe('adult_choking');
  });

  it('classifies all core emergency scenarios accurately', () => {
    const cases: Array<[string, string]> = [
      ['Hot boiling oil fell on hand and skin is burning', 'burns_scalds'],
      ['Having fits and uncontrollable body shaking', 'seizures'],
      ['Fell from stairs and severe neck and back pain, cannot move', 'spinal_injuries'],
      ['Broken leg bone after falling, cannot move arm', 'fractures'],
      ['Bitten by a snake on the leg', 'snakebite'],
      ['Drank pesticide poison bottle', 'poisoning'],
      ['Lips and face swelling and throat closing after eating peanuts', 'severe_allergic_reaction'],
      ['Severe asthma attack, gasping for air and wheezing', 'breathing_difficulties'],
      ['Sudden face drooping and one side arm weakness, slurred speech', 'stroke'],
    ];

    for (const [text, expected] of cases) {
      const res = classifyEmergencyOffline(text, 'en');
      expect(res.protocolId).toBe(expected);
    }
  });
});

describe('Multilingual Script, Kanglish & Hinglish Detection', () => {
  it('detects Kannada script and classifies Kannada emergencies', () => {
    expect(detectScriptLanguage('ರಕ್ತ ತುಂಬಾ ಬರುತ್ತಿದೆ ಸಹಾಯ ಮಾಡಿ', 'en')).toBe('kn');
    const res = classifyEmergencyOffline('ರಕ್ತ ತುಂಬಾ ಬರುತ್ತಿದೆ', 'en');
    expect(res.detectedLanguage).toBe('kn');
    expect(res.protocolId).toBe('severe_bleeding');
  });

  it('detects Romanized Kannada (Kanglish) emergencies', () => {
    expect(detectScriptLanguage('haavu kachide sahaya maadi', 'en')).toBe('kn');
    const res = classifyEmergencyOffline('benki tagulide kai suttu hogide', 'en');
    expect(res.detectedLanguage).toBe('kn');
    expect(res.protocolId).toBe('burns_scalds');
  });

  it('detects Hindi Devanagari and Hinglish emergencies', () => {
    expect(detectScriptLanguage('सांप ने काट लिया है', 'en')).toBe('hi');
    const snakeHi = classifyEmergencyOffline('सांप ने काट लिया है', 'en');
    expect(snakeHi.detectedLanguage).toBe('hi');
    expect(snakeHi.protocolId).toBe('snakebite');

    const bleedHinglish = classifyEmergencyOffline('khoon beh raha hai bahut zyada', 'en');
    expect(bleedHinglish.detectedLanguage).toBe('hi');
    expect(bleedHinglish.protocolId).toBe('severe_bleeding');
  });

  it('normalizes age group tokens across English, Kannada, and Hindi', () => {
    expect(normalizeAgeGroup('ಶಿಶು')).toBe('infant');
    expect(normalizeAgeGroup('बच्चा')).toBe('child');
    expect(normalizeAgeGroup('adult')).toBe('adult');
  });
});

describe('Hands-Free Voice Command Parser', () => {
  it('parses navigation, speed, ambulance, and language switches across EN/KN/HI', () => {
    expect(parseVoiceCommand('repeat that')).toBe('repeat');
    expect(parseVoiceCommand('ಮತ್ತೆ ಹೇಳಿ')).toBe('repeat');
    expect(parseVoiceCommand('फिर से बोलो')).toBe('repeat');
    expect(parseVoiceCommand('speak more slowly')).toBe('speak_slower');
    expect(parseVoiceCommand('next step')).toBe('next_step');
    expect(parseVoiceCommand('ಮುಂದಿನ ಹಂತ')).toBe('next_step');
    expect(parseVoiceCommand('previous step')).toBe('previous_step');
    expect(parseVoiceCommand('call 108')).toBe('call_ambulance');
    expect(parseVoiceCommand('find nearest hospital')).toBe('find_hospital');
    expect(parseVoiceCommand('speak in kannada')).toBe('switch_kn');
    expect(parseVoiceCommand('hindi mein')).toBe('switch_hi');
    expect(parseVoiceCommand('ಹೌದು')).toBe('answer_yes');
    expect(parseVoiceCommand('नहीं')).toBe('answer_no');
  });
});

describe('Offline Hospital Emergency Directory', () => {
  it('provides sorted offline emergency hospitals for all 6 Indian city presets', () => {
    for (const preset of INDIA_CITY_PRESETS) {
      const hospitals = getOfflineHospitalsForCoords(preset.lat, preset.lng, 'en', preset.id);
      expect(hospitals.length).toBeGreaterThanOrEqual(3);
      expect(hospitals[0].source).toBe('offline_directory');
      expect(hospitals[0].mapsUrl).toContain('google.com/maps');
      for (let i = 1; i < hospitals.length; i += 1) {
        expect(hospitals[i].distanceKm ?? 0).toBeGreaterThanOrEqual(
          hospitals[i - 1].distanceKm ?? 0,
        );
      }
    }
  });
});

describe('Non-Emergency & Off-Topic Query Handling', () => {
  it('identifies celebrity and entertainment words as non-emergency (e.g., thalapathy vijay)', () => {
    const res = classifyEmergencyOffline('thalapathy vijay', 'en');
    expect(res.isNonEmergency).toBe(true);
    expect(res.protocolId).toBe('unclear_emergency');
    expect(res.clarifyingQuestion).toContain('does not appear to be a medical emergency');
  });

  it('identifies Kannada and Hindi chit-chat / pop-culture as non-emergency', () => {
    const knRes = classifyEmergencyOffline('thalapathy vijay', 'kn');
    expect(knRes.isNonEmergency).toBe(true);
    expect(knRes.protocolId).toBe('unclear_emergency');

    const hiRes = classifyEmergencyOffline('thalapathy vijay', 'hi');
    expect(hiRes.isNonEmergency).toBe(true);
    expect(hiRes.protocolId).toBe('unclear_emergency');
  });

  it('correctly classifies emergency even if celebrity name is mentioned with actual medical emergency', () => {
    const res = classifyEmergencyOffline(
      'thalapathy vijay met with an accident and is bleeding heavily',
      'en',
    );
    expect(res.isNonEmergency).toBe(false);
    expect(res.protocolId).toBe('severe_bleeding');
  });
});

describe('Offline Speech Recognition & Localized Error Handling', () => {
  it('enables processLocally when offline on browsers supporting SpeechRecognition.available', async () => {
    const { HybridSpeechRecognitionAdapter } = await import(
      '../voice/speechRecognitionAdapter'
    );
    let createdInstance: { processLocally?: boolean; start: () => void } | null = null;
    class MockSpeechRecognition {
      lang = '';
      continuous = false;
      interimResults = false;
      maxAlternatives = 1;
      processLocally?: boolean;
      onresult = null;
      onerror: ((ev: { error: string }) => void) | null = null;
      onend = null;
      onstart: (() => void) | null = null;
      start() {
        createdInstance = this;
        this.onstart?.();
      }
      stop() {}
      abort() {}
      static async available() {
        return 'available';
      }
    }

    const originalWindow = (globalThis as unknown as { window?: unknown }).window;
    (globalThis as unknown as { window: unknown }).window = {
      SpeechRecognition: MockSpeechRecognition,
    };

    try {
      const adapter = new HybridSpeechRecognitionAdapter();
      const statuses: string[] = [];
      await adapter.start(
        'en',
        {
          onInterimResult: () => {},
          onFinalResult: () => {},
          onError: () => {},
          onStatusChange: (s) => statuses.push(s),
        },
        { isOnline: false, geminiConfigured: false },
      );

      expect(createdInstance).not.toBeNull();
      expect(createdInstance!.processLocally).toBe(true);
      expect(statuses).toContain('listening');
    } finally {
      if (originalWindow === undefined) {
        delete (globalThis as unknown as { window?: unknown }).window;
      } else {
        (globalThis as unknown as { window: unknown }).window = originalWindow;
      }
    }
  });

  it('emits localized Kannada offline guidance when browser STT throws network error offline', async () => {
    const { HybridSpeechRecognitionAdapter } = await import(
      '../voice/speechRecognitionAdapter'
    );
    class FailingOfflineSpeechRecognition {
      lang = '';
      continuous = false;
      interimResults = false;
      maxAlternatives = 1;
      onresult = null;
      onerror: ((ev: { error: string }) => void) | null = null;
      onend = null;
      onstart = null;
      start() {
        this.onerror?.({ error: 'network' });
      }
      stop() {}
      abort() {}
    }

    const originalWindow = (globalThis as unknown as { window?: unknown }).window;
    (globalThis as unknown as { window: unknown }).window = {
      webkitSpeechRecognition: FailingOfflineSpeechRecognition,
    };

    try {
      const adapter = new HybridSpeechRecognitionAdapter();
      let errorCode = '';
      let errorMsg = '';
      await adapter.start(
        'kn',
        {
          onInterimResult: () => {},
          onFinalResult: () => {},
          onError: (c, m) => {
            errorCode = c;
            errorMsg = m;
          },
          onStatusChange: () => {},
        },
        { isOnline: false, geminiConfigured: false },
      );

      expect(errorCode).toBe('network_unavailable');
      expect(errorMsg).toContain('ಆಫ್‌ಲೈನ್');
    } finally {
      if (originalWindow === undefined) {
        delete (globalThis as unknown as { window?: unknown }).window;
      } else {
        (globalThis as unknown as { window: unknown }).window = originalWindow;
      }
    }
  });

  it('switches to browser SpeechRecognition cooldown when cloud /api/voice/transcribe returns 502', async () => {
    const { HybridSpeechRecognitionAdapter } = await import(
      '../voice/speechRecognitionAdapter'
    );

    let recorderInstance: {
      state: string;
      mimeType: string;
      ondataavailable: ((ev: { data: Blob }) => void) | null;
      onstart: (() => void) | null;
      onstop: (() => Promise<void> | void) | null;
      start: () => void;
      stop: () => void;
    } | null = null;
    let nativeSttStarts = 0;
    let fetchCalls = 0;

    class MockMediaRecorder {
      state = 'inactive';
      mimeType = 'audio/webm';
      ondataavailable: ((ev: { data: Blob }) => void) | null = null;
      onstart: (() => void) | null = null;
      onstop: (() => Promise<void> | void) | null = null;
      onerror: (() => void) | null = null;
      constructor() {
        recorderInstance = this;
      }
      start() {
        this.state = 'recording';
        this.onstart?.();
        const audioBytes = new Uint8Array(1600);
        this.ondataavailable?.({ data: new Blob([audioBytes], { type: 'audio/webm' }) });
      }
      stop() {
        this.state = 'inactive';
        void this.onstop?.();
      }
      static isTypeSupported() {
        return true;
      }
    }

    class MockFileReader {
      result: string | ArrayBuffer | null = null;
      onloadend: (() => void) | null = null;
      onerror: (() => void) | null = null;
      readAsDataURL() {
        this.result = 'data:audio/webm;base64,AAAA';
        this.onloadend?.();
      }
    }

    class MockSpeechRecognition {
      lang = '';
      continuous = false;
      interimResults = false;
      maxAlternatives = 1;
      onresult = null;
      onerror = null;
      onend = null;
      onstart: (() => void) | null = null;
      start() {
        nativeSttStarts += 1;
        this.onstart?.();
      }
      stop() {}
      abort() {}
    }

    const originalWindow = (globalThis as unknown as { window?: unknown }).window;
    const originalMediaRecorder = (globalThis as unknown as { MediaRecorder?: unknown }).MediaRecorder;
    const originalFileReader = (globalThis as unknown as { FileReader?: unknown }).FileReader;
    const originalNavigator = (globalThis as unknown as { navigator?: unknown }).navigator;
    const originalFetch = globalThis.fetch;

    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: {
        onLine: true,
        mediaDevices: {
          getUserMedia: async () => ({
            getTracks: () => [{ stop: () => {} }],
          }),
        },
      },
    });
    (globalThis as unknown as { MediaRecorder: unknown }).MediaRecorder = MockMediaRecorder;
    (globalThis as unknown as { FileReader: unknown }).FileReader = MockFileReader;
    (globalThis as unknown as { window: unknown }).window = {
      SpeechRecognition: MockSpeechRecognition,
      setTimeout: globalThis.setTimeout.bind(globalThis),
      clearTimeout: globalThis.clearTimeout.bind(globalThis),
    };
    globalThis.fetch = (async () => {
      fetchCalls += 1;
      return new Response(
        JSON.stringify({
          error: 'Audio transcription service temporarily unavailable.',
          code: 'GEMINI_TRANSCRIBE_ERROR',
        }),
        { status: 502, headers: { 'Content-Type': 'application/json' } },
      );
    }) as typeof fetch;

    try {
      const adapter = new HybridSpeechRecognitionAdapter();
      let errorMsg = '';

      await adapter.start(
        'en',
        {
          onInterimResult: () => {},
          onFinalResult: () => {},
          onError: (_c, m) => {
            errorMsg = m;
          },
          onStatusChange: () => {},
        },
        { isOnline: true, geminiConfigured: true, autoDetectLanguage: true },
      );

      expect(recorderInstance).not.toBeNull();
      await recorderInstance!.onstop?.();

      expect(fetchCalls).toBe(1);
      expect(errorMsg).toContain('switched to device browser voice');

      await adapter.start(
        'en',
        {
          onInterimResult: () => {},
          onFinalResult: () => {},
          onError: () => {},
          onStatusChange: () => {},
        },
        { isOnline: true, geminiConfigured: true, autoDetectLanguage: true },
      );

      expect(fetchCalls).toBe(1);
      expect(nativeSttStarts).toBe(1);
    } finally {
      globalThis.fetch = originalFetch;
      if (originalNavigator === undefined) {
        delete (globalThis as unknown as { navigator?: unknown }).navigator;
      } else {
        Object.defineProperty(globalThis, 'navigator', {
          configurable: true,
          value: originalNavigator,
        });
      }
      if (originalMediaRecorder === undefined) {
        delete (globalThis as unknown as { MediaRecorder?: unknown }).MediaRecorder;
      } else {
        (globalThis as unknown as { MediaRecorder: unknown }).MediaRecorder = originalMediaRecorder;
      }
      if (originalFileReader === undefined) {
        delete (globalThis as unknown as { FileReader?: unknown }).FileReader;
      } else {
        (globalThis as unknown as { FileReader: unknown }).FileReader = originalFileReader;
      }
      if (originalWindow === undefined) {
        delete (globalThis as unknown as { window?: unknown }).window;
      } else {
        (globalThis as unknown as { window: unknown }).window = originalWindow;
      }
    }
  });
});

describe('Offline Speech Synthesis & Strict Non-Substitution', () => {
  it('picks localService voice over remote voice offline and avoids unnecessary cancel() when idle', async () => {
    const { HybridSpeechSynthesisAdapter } = await import(
      '../voice/speechSynthesisAdapter'
    );

    const remoteVoice = {
      name: 'Google India English',
      lang: 'en-IN',
      localService: false,
      default: false,
      voiceURI: 'Google',
    };
    const localVoice = {
      name: 'System Local English',
      lang: 'en-US',
      localService: true,
      default: true,
      voiceURI: 'System',
    };

    let cancelCalls = 0;
    const spokenUtterances: Array<{ lang?: string; voice?: unknown; onstart?: () => void; onend?: () => void }> = [];

    class MockUtterance {
      text: string;
      lang = '';
      voice: unknown = null;
      rate = 1;
      pitch = 1;
      onstart: (() => void) | null = null;
      onend: (() => void) | null = null;
      onerror: ((ev: unknown) => void) | null = null;
      constructor(text: string) {
        this.text = text;
      }
    }

    const originalWindow = (globalThis as unknown as { window?: unknown }).window;
    const originalUtterance = (globalThis as unknown as { SpeechSynthesisUtterance?: unknown })
      .SpeechSynthesisUtterance;

    (globalThis as unknown as { SpeechSynthesisUtterance: unknown }).SpeechSynthesisUtterance =
      MockUtterance;
    (globalThis as unknown as { window: unknown }).window = {
      setTimeout: globalThis.setTimeout.bind(globalThis),
      clearTimeout: globalThis.clearTimeout.bind(globalThis),
      setInterval: globalThis.setInterval.bind(globalThis),
      clearInterval: globalThis.clearInterval.bind(globalThis),
      speechSynthesis: {
        speaking: false,
        pending: false,
        paused: false,
        getVoices: () => [remoteVoice, localVoice],
        addEventListener: () => {},
        removeEventListener: () => {},
        cancel: () => {
          cancelCalls += 1;
        },
        resume: () => {},
        speak: (u: { lang?: string; voice?: unknown; onstart?: () => void; onend?: () => void }) => {
          spokenUtterances.push(u);
          u?.onstart?.();
          u?.onend?.();
        },
      },
    };

    try {
      const adapter = new HybridSpeechSynthesisAdapter();
      let ended = false;
      const res = await adapter.speak('Press firmly on the wound', 'en', {
        isOnline: false,
        geminiConfigured: false,
        onEnd: () => {
          ended = true;
        },
      });

      expect(res.started).toBe(true);
      expect(res.mode).toBe('device_tts');
      expect(cancelCalls).toBe(0);
      expect(spokenUtterances).toHaveLength(1);
      expect(spokenUtterances[0].voice).toBe(localVoice);
      expect(spokenUtterances[0].lang).toBe('en-US');
      expect(ended).toBe(true);
    } finally {
      if (originalWindow === undefined) {
        delete (globalThis as unknown as { window?: unknown }).window;
      } else {
        (globalThis as unknown as { window: unknown }).window = originalWindow;
      }
      if (originalUtterance === undefined) {
        delete (globalThis as unknown as { SpeechSynthesisUtterance?: unknown })
          .SpeechSynthesisUtterance;
      } else {
        (globalThis as unknown as { SpeechSynthesisUtterance: unknown }).SpeechSynthesisUtterance =
          originalUtterance;
      }
    }
  });

  it('never substitutes English voice when Kannada voice is unavailable offline', async () => {
    const { HybridSpeechSynthesisAdapter } = await import(
      '../voice/speechSynthesisAdapter'
    );

    const englishVoice = {
      name: 'System Local English',
      lang: 'en-US',
      localService: true,
      default: true,
      voiceURI: 'System',
    };

    let spoke = false;
    const originalWindow = (globalThis as unknown as { window?: unknown }).window;
    (globalThis as unknown as { window: unknown }).window = {
      setTimeout: globalThis.setTimeout.bind(globalThis),
      clearTimeout: globalThis.clearTimeout.bind(globalThis),
      setInterval: globalThis.setInterval.bind(globalThis),
      clearInterval: globalThis.clearInterval.bind(globalThis),
      speechSynthesis: {
        speaking: false,
        pending: false,
        paused: false,
        getVoices: () => [englishVoice],
        addEventListener: () => {},
        removeEventListener: () => {},
        cancel: () => {},
        resume: () => {},
        speak: () => {
          spoke = true;
        },
      },
    };

    try {
      const adapter = new HybridSpeechSynthesisAdapter();
      const res = await adapter.speak('ರಕ್ತಸ್ರಾವವನ್ನು ನಿಲ್ಲಿಸಿ', 'kn', {
        isOnline: false,
        geminiConfigured: false,
      });

      expect(spoke).toBe(false);
      expect(res.started).toBe(false);
      expect(res.voiceAvailable).toBe(false);
      expect(res.mode).toBe('unavailable');
      expect(res.warningMessage).toContain('ಕನ್ನಡ');
    } finally {
      if (originalWindow === undefined) {
        delete (globalThis as unknown as { window?: unknown }).window;
      } else {
        (globalThis as unknown as { window: unknown }).window = originalWindow;
      }
    }
  });

  it('plays Kannada server TTS online even when geminiConfigured is false', async () => {
    const { HybridSpeechSynthesisAdapter } = await import(
      '../voice/speechSynthesisAdapter'
    );

    const originalWindow = (globalThis as unknown as { window?: unknown }).window;
    const originalAudio = (globalThis as unknown as { Audio?: unknown }).Audio;
    const originalFetch = globalThis.fetch;

    const fetchedUrls: string[] = [];
    let playedSrc = '';

    class MockAudio {
      src: string;
      playbackRate = 1;
      paused = false;
      currentTime = 0;
      onplay: (() => void) | null = null;
      onended: (() => void) | null = null;
      onerror: (() => void) | null = null;
      constructor(src: string) {
        this.src = src;
      }
      async play() {
        playedSrc = this.src;
        this.onplay?.();
        this.onended?.();
      }
      pause() {
        this.paused = true;
      }
    }

    (globalThis as unknown as { Audio: unknown }).Audio = MockAudio;
    (globalThis as unknown as { window: unknown }).window = {
      setTimeout: globalThis.setTimeout.bind(globalThis),
      clearTimeout: globalThis.clearTimeout.bind(globalThis),
      setInterval: globalThis.setInterval.bind(globalThis),
      clearInterval: globalThis.clearInterval.bind(globalThis),
    };
    globalThis.fetch = (async (url: RequestInfo | URL) => {
      fetchedUrls.push(String(url));
      return new Response(
        JSON.stringify({
          audioBase64: 'SGVsbG8=',
          mimeType: 'audio/mpeg',
          language: 'kn',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }) as typeof fetch;

    try {
      const adapter = new HybridSpeechSynthesisAdapter();
      const res = await adapter.speak('ರಕ್ತಸ್ರಾವವನ್ನು ನಿಲ್ಲಿಸಿ', 'kn', {
        isOnline: true,
        geminiConfigured: false,
      });

      expect(fetchedUrls).toContain('/api/voice/tts');
      expect(res.started).toBe(true);
      expect(res.voiceAvailable).toBe(true);
      expect(res.mode).toBe('ai_voice');
      expect(playedSrc).toBe('data:audio/mpeg;base64,SGVsbG8=');
    } finally {
      globalThis.fetch = originalFetch;
      if (originalAudio === undefined) {
        delete (globalThis as unknown as { Audio?: unknown }).Audio;
      } else {
        (globalThis as unknown as { Audio: unknown }).Audio = originalAudio;
      }
      if (originalWindow === undefined) {
        delete (globalThis as unknown as { window?: unknown }).window;
      } else {
        (globalThis as unknown as { window: unknown }).window = originalWindow;
      }
    }
  });

  it('flushes interim Kannada browser STT result on stop/end with kn detectedLanguage', async () => {
    const { HybridSpeechRecognitionAdapter } = await import(
      '../voice/speechRecognitionAdapter'
    );

    const originalWindow = (globalThis as unknown as { window?: unknown }).window;

    const createdInstances: MockSpeechRecognition[] = [];

    class MockSpeechRecognition {
      lang = '';
      continuous = false;
      interimResults = false;
      maxAlternatives = 1;
      onresult: ((ev: unknown) => void) | null = null;
      onerror: ((ev: unknown) => void) | null = null;
      onend: (() => void) | null = null;
      onstart: (() => void) | null = null;
      start() {
        createdInstances.push(this);
        this.onstart?.();
      }
      stop() {
        this.onend?.();
      }
      abort() {
        this.onend?.();
      }
    }

    (globalThis as unknown as { window: unknown }).window = {
      SpeechRecognition: MockSpeechRecognition,
      setTimeout: globalThis.setTimeout.bind(globalThis),
      clearTimeout: globalThis.clearTimeout.bind(globalThis),
    };

    try {
      const adapter = new HybridSpeechRecognitionAdapter();
      const finals: Array<{ text: string; lang?: string }> = [];

      await adapter.start(
        'kn',
        {
          onInterimResult: () => {},
          onFinalResult: (text, detectedLanguage) => {
            finals.push({ text, lang: detectedLanguage });
          },
          onError: () => {},
          onStatusChange: () => {},
        },
        { isOnline: true, geminiConfigured: false, autoDetectLanguage: false },
      );

      const instance = createdInstances[0];
      expect(instance?.lang).toBe('kn-IN');
      instance?.onresult?.({
        resultIndex: 0,
        results: {
          length: 1,
          0: {
            isFinal: false,
            0: { transcript: 'ಯಾರಿಗೋ ಅಪಘಾತವಾಗಿದೆ', confidence: 0.9 },
          },
        },
      });
      adapter.stop();

      expect(finals).toEqual([{ text: 'ಯಾರಿಗೋ ಅಪಘಾತವಾಗಿದೆ', lang: 'kn' }]);
    } finally {
      if (originalWindow === undefined) {
        delete (globalThis as unknown as { window?: unknown }).window;
      } else {
        (globalThis as unknown as { window: unknown }).window = originalWindow;
      }
    }
  });
});
