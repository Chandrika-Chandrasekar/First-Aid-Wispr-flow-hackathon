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
): Promise<ClassificationResponse> {
  const trimmed = transcript.trim();
  if (!trimmed) {
    return {
      result: classifyEmergencyOffline('', language),
    };
  }

  // Always compute deterministic offline rules first (instantaneous, zero delay, enforces negation safety)
  const offlineResult = classifyEmergencyOffline(trimmed, language);

  if (!isOnline) {
    return {
      result: offlineResult,
      fallbackNotice:
        language === 'kn'
          ? 'ಆಫ್‌ಲೈನ್ ಮೋಡ್: ಸ್ಥಳೀಯ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ನಿಯಮಗಳಿಂದ ಗುರುತಿಸಲಾಗಿದೆ.'
          : language === 'hi'
            ? 'ऑफ़लाइन मोड: स्थानीय प्राथमिक चिकित्सा नियमों से पहचाना गया।'
            : 'Offline mode: Matched using local first-aid rules.',
    };
  }

  try {
    const res = await fetch('/api/ai/classify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ transcript: trimmed, language }),
      signal: AbortSignal.timeout(6500),
    });

    if (!res.ok) {
      const errData = (await res.json().catch(() => ({}))) as { error?: string; code?: string };
      const keyNotSetNotice =
        language === 'kn'
          ? 'Gemini API ಕೀ ಸೆಟ್ ಆಗಿಲ್ಲ — ಸ್ಥಳೀಯ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ನಿಯಮಗಳಿಂದ ಗುರುತಿಸಲಾಗಿದೆ.'
          : language === 'hi'
            ? 'Gemini API कुंजी सेट नहीं है — स्थानीय प्राथमिक चिकित्सा नियमों से पहचाना गया।'
            : 'Gemini API key not set — matched using local first-aid rules.';
      return {
        result: offlineResult,
        fallbackNotice:
          errData.code === 'GEMINI_NOT_CONFIGURED'
            ? keyNotSetNotice
            : 'Online AI classification was unavailable; used local rule matching instead.',
      };
    }

    const data = (await res.json()) as Omit<EmergencyClassificationResult, 'safetyNote'>;

    // Negation safety guard: never allow negated bleeding ("I am not bleeding") to select severe_bleeding
    if (
      offlineResult.extractedContext.hasSevereBleeding === 'no' &&
      data.protocolId === 'severe_bleeding'
    ) {
      return {
        result: {
          ...offlineResult,
          detectedLanguage: data.detectedLanguage || offlineResult.detectedLanguage,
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
        ...(mergedSecondary.length > 0 ? { secondaryProtocolIds: mergedSecondary } : {}),
        source: 'gemini',
        safetyNote: safetyNoteMap[data.detectedLanguage || language],
      },
    };
  } catch {
    return {
      result: offlineResult,
      fallbackNotice: 'Connection timed out; used local rule matching instead.',
    };
  }
}
