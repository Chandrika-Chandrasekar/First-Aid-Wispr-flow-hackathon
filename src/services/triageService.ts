import { classifyEmergencyOffline } from './offlineClassifier';
import type { EmergencyClassificationResult, LanguageCode } from '../types/emergency';

export interface ClassificationResponse {
  result: EmergencyClassificationResult;
  fallbackNotice?: string;
}

export async function classifyEmergency(
  transcript: string,
  language: LanguageCode,
  isOnline: boolean,
  geminiConfigured?: boolean | null,
): Promise<ClassificationResponse> {
  const trimmed = transcript.trim();
  if (!trimmed) {
    return {
      result: classifyEmergencyOffline('', language),
    };
  }

  // Always compute deterministic offline rules first (instantaneous, zero delay, enforces negation safety)
  const offlineResult = classifyEmergencyOffline(trimmed, language);
  const detectedLang = offlineResult.detectedLanguage;

  if (!isOnline) {
    return {
      result: offlineResult,
      fallbackNotice:
        detectedLang === 'kn'
          ? 'ಆಫ್‌ಲೈನ್ ಮೋಡ್: ಸ್ಥಳೀಯ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ನಿಯಮಗಳಿಂದ ಗುರುತಿಸಲಾಗಿದೆ.'
          : detectedLang === 'hi'
            ? 'ऑफ़लाइन मोड: स्थानीय प्राथमिक चिकित्सा नियमों से पहचाना गया।'
            : 'Offline mode: Matched using local first-aid rules.',
    };
  }

  const keyNotSetNotice =
    detectedLang === 'kn'
      ? 'Gemini API ಕೀ ಸೆಟ್ ಆಗಿಲ್ಲ — ಸ್ಥಳೀಯ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ನಿಯಮಗಳಿಂದ ಗುರುತಿಸಲಾಗಿದೆ.'
      : detectedLang === 'hi'
        ? 'Gemini API कुंजी सेट नहीं है — स्थानीय प्राथमिक चिकित्सा नियमों से पहचाना गया।'
        : 'Gemini API key not set — matched using local first-aid rules.';

  if (geminiConfigured === false) {
    return {
      result: offlineResult,
      fallbackNotice: keyNotSetNotice,
    };
  }

  try {
    const res = await fetch('/api/ai/classify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'PranaVoice',
      },
      body: JSON.stringify({ transcript: trimmed, language: detectedLang }),
      signal: AbortSignal.timeout(6500),
    });

    if (!res.ok) {
      const errData = (await res.json().catch(() => ({}))) as { error?: string; code?: string };
      const unavailableNotice =
        detectedLang === 'kn'
          ? 'ಆನ್‌ಲೈನ್ AI ಲಭ್ಯವಿರಲಿಲ್ಲ — ಸ್ಥಳೀಯ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ನಿಯಮಗಳಿಂದ ಗುರುತಿಸಲಾಗಿದೆ.'
          : detectedLang === 'hi'
            ? 'ऑनलाइन AI उपलब्ध नहीं था — स्थानीय प्राथमिक चिकित्सा नियमों से पहचाना गया।'
            : 'Online AI classification was unavailable; used local rule matching instead.';
      return {
        result: offlineResult,
        fallbackNotice:
          errData.code === 'GEMINI_NOT_CONFIGURED' ? keyNotSetNotice : unavailableNotice,
      };
    }

    const data = (await res.json()) as Omit<EmergencyClassificationResult, 'safetyNote'>;
    const hasKannadaScript = /[\u0C80-\u0CFF]/.test(trimmed);
    const hasDevanagariScript = /[\u0900-\u097F]/.test(trimmed);
    const resolvedDetectedLanguage: LanguageCode = hasKannadaScript
      ? 'kn'
      : hasDevanagariScript
        ? 'hi'
        : data.detectedLanguage || detectedLang;

    // Negation safety guard: never allow negated bleeding ("I am not bleeding") to select severe_bleeding
    if (
      offlineResult.extractedContext.hasSevereBleeding === 'no' &&
      data.protocolId === 'severe_bleeding'
    ) {
      return {
        result: {
          ...offlineResult,
          detectedLanguage: resolvedDetectedLanguage,
        },
      };
    }

    const mergedSecondary = Array.from(
      new Set([
        ...(data.secondaryProtocolIds || []),
        ...(offlineResult.secondaryProtocolIds || []),
      ]),
    )
      .filter((id) => id !== data.protocolId && id !== 'unclear_emergency')
      .slice(0, 2);

    const safetyNoteMap: Record<LanguageCode, string> = {
      en: 'Understood by Gemini AI and matched to an approved protocol structure. Not a medical diagnosis.',
      kn: 'ಜೆಮಿನಿ AI ಮೂಲಕ ಅರ್ಥೈಸಿ ಅಧಿಕೃತ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕ್ರಮವನ್ನು ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ. ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.',
      hi: 'जेमिनी AI द्वारा समझकर स्वीकृत प्राथमिक चिकित्सा प्रोटोकॉल चुना गया। यह चिकित्सीय निदान नहीं है।',
    };

    return {
      result: {
        ...data,
        detectedLanguage: resolvedDetectedLanguage,
        ...(mergedSecondary.length > 0 ? { secondaryProtocolIds: mergedSecondary } : {}),
        source: 'gemini',
        safetyNote: safetyNoteMap[resolvedDetectedLanguage],
      },
    };
  } catch {
    return {
      result: offlineResult,
      fallbackNotice:
        detectedLang === 'kn'
          ? 'ಸಂಪರ್ಕ ಸಮಯ ಮೀರಿದೆ — ಸ್ಥಳೀಯ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ನಿಯಮಗಳಿಂದ ಗುರುತಿಸಲಾಗಿದೆ.'
          : detectedLang === 'hi'
            ? 'कनेक्शन का समय समाप्त — स्थानीय प्राथमिक चिकित्सा नियमों से पहचाना गया।'
            : 'Connection timed out; used local rule matching instead.',
    };
  }
}
