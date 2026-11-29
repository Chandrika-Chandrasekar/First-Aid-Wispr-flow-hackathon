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

  if (!isOnline) {
    return {
      result: classifyEmergencyOffline(trimmed, language),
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
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      const errData = (await res.json().catch(() => ({}))) as { error?: string; code?: string };
      const offlineResult = classifyEmergencyOffline(trimmed, language);
      return {
        result: offlineResult,
        fallbackNotice:
          errData.code === 'GEMINI_NOT_CONFIGURED'
            ? 'Gemini API key is not configured on the server; used local rule matching instead.'
            : 'Online AI classification was unavailable; used local rule matching instead.',
      };
    }

    const data = (await res.json()) as Omit<EmergencyClassificationResult, 'safetyNote'>;
    const safetyNoteMap: Record<LanguageCode, string> = {
      en: 'Understood by Gemini AI and matched to an approved protocol structure. Not a medical diagnosis.',
      kn: 'ಜೆಮಿನಿ AI ಮೂಲಕ ಅರ್ಥೈಸಿ ಅಧಿಕೃತ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕ್ರಮವನ್ನು ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ. ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.',
      hi: 'जेमिनी AI द्वारा समझकर स्वीकृत प्राथमिक चिकित्सा प्रोटोकॉल चुना गया। यह चिकित्सीय निदान नहीं है।',
    };

    return {
      result: {
        ...data,
        source: 'gemini',
        safetyNote: safetyNoteMap[data.detectedLanguage || language],
      },
    };
  } catch {
    return {
      result: classifyEmergencyOffline(trimmed, language),
      fallbackNotice: 'Connection timed out; used local rule matching instead.',
    };
  }
}
