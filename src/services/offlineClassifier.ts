import { ALL_PROTOCOLS } from '../data/protocols';
import type {
  EmergencyClassificationResult,
  LanguageCode,
  PatientAgeGroup,
  ProtocolId,
  TriageContext,
} from '../types/emergency';

export function detectScriptLanguage(text: string, fallback: LanguageCode): LanguageCode {
  if (/[\u0C80-\u0CFF]/.test(text)) return 'kn';
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  const lower = text.toLowerCase();
  if (
    /\b(rakta|raktasrava|benki|suttu|usiru|usiraata|haavu|apaghata|biddu|biddidare|gaya|praajne|murchhe|madad maadi|sahaya|kannada|nanna|nanage|obbarige|obbru|avaru|avarge|tumba|thumba|baruttide|barthide|aagide|agtide|maadi|novu|tale|ede|ede novu)\b/.test(
      lower,
    )
  ) {
    return 'kn';
  }
  if (
    /\b(khoon|beh raha|beh rahi|aag|jal gaya|jal gayi|saans|saamp|behosh|gir gaya|gir gayi|chot|madad|bachao|dard|bukhar|hindi|mere|meri|mera|seene|chhati)\b/.test(
      lower,
    )
  ) {
    return 'hi';
  }
  if (
    /\b(bleeding|blood|burn|choking|accident|pain|chest|heart|breathing|unconscious|seizure|snake|poison|fracture|help|hospital|ambulance|english|hello|father|mother|child|someone|collapsed|fell|swallowed)\b/.test(
      lower,
    )
  ) {
    return 'en';
  }
  return fallback;
}

export function extractTriageSignals(text: string): Partial<TriageContext> {
  const lower = text.toLowerCase();
  const ctx: Partial<TriageContext> = {};

  if (
    /\b(infant|baby|newborn|month old)\b/i.test(lower) ||
    /(ಶಿಶು|ಹಸುಗೂಸು|शिशु|नवजात)/.test(lower)
  ) {
    ctx.patientAgeGroup = 'infant';
  } else if (
    /\b(child|kid|boy|girl|toddler|son|daughter)\b/i.test(lower) ||
    /(ಮಗು|ಮಕ್ಕಳು|बच्चा|बच्ची|बच्चे)/.test(lower)
  ) {
    ctx.patientAgeGroup = 'child';
  }

  if (
    /\b(unconscious|not waking|fainted|passed out|collapsed|behosh)\b/i.test(lower) ||
    /(ಪ್ರಜ್ಞೆ ಇಲ್ಲ|ಪ್ರಜ್ಞೆ ತಪ್ಪಿ|ಮೂರ್ಛೆ|ಬಿದ್ದಿದ್ದಾರೆ|बेहोश|होश नहीं)/.test(lower)
  ) {
    ctx.isConscious = 'no';
  }

  if (
    /\b(not breathing|stopped breathing|no breath|no pulse)\b/i.test(lower) ||
    /(ಉಸಿರಾಡುತ್ತಿಲ್ಲ|ಉಸಿರು ನಿಂತಿದೆ|ಉಸಿರು ಬರುತ್ತಿಲ್ಲ|सांस नहीं|सांस रुक)/.test(lower)
  ) {
    ctx.isBreathingNormally = 'no';
  }

  if (
    /\b(bleeding|blood|hemorrhage|rakta|raktasrava|khoon)\b/i.test(lower) ||
    /(ರಕ್ತ|ರಕ್ತಸ್ರಾವ|खून|रक्तस्राव)/.test(lower)
  ) {
    ctx.hasSevereBleeding = 'yes';
  }

  if (
    /\b(glass stuck|knife|rod|embedded|object stuck)\b/i.test(lower) ||
    /(ಸಿಲುಕಿದೆ|ಚುಚ್ಚಿದೆ|फंसा है)/.test(lower)
  ) {
    ctx.embeddedObject = 'yes';
  }

  return ctx;
}

export function classifyEmergencyOffline(
  transcript: string,
  preferredLanguage: LanguageCode,
): EmergencyClassificationResult {
  const clean = transcript.trim();
  const detectedLanguage = detectScriptLanguage(clean, preferredLanguage);
  const lower = clean.toLowerCase();
  const extracted = extractTriageSignals(clean);

  // Special compound safety prioritization rules
  const isChildOrInfant: boolean =
    extracted.patientAgeGroup === 'child' || extracted.patientAgeGroup === 'infant';

  // Priority 1: Cardiac arrest / not breathing
  if (
    extracted.isBreathingNormally === 'no' ||
    /\b(cardiac arrest|heart stopped|cpr|not breathing|stopped breathing)\b/i.test(lower) ||
    /(ಉಸಿರಾಡುತ್ತಿಲ್ಲ|ಉಸಿರು ನಿಂತಿದೆ|सांस नहीं|सांस रुक)/.test(lower)
  ) {
    return buildOfflineResult('cardiac_arrest_cpr', 'high', detectedLanguage, extracted);
  }

  // Priority 2: Choking (distinguish child/infant vs adult)
  if (
    /\b(chok|swallowed|stuck in throat)\b/i.test(lower) ||
    /(ಗಂಟಲು|ನುಂಗಿ|ಉಸಿರುಗಟ್ಟ|गला घुट|निगल|चोक|अटक)/.test(lower)
  ) {
    const pid: ProtocolId = isChildOrInfant ? 'child_infant_choking' : 'adult_choking';
    return buildOfflineResult(pid, 'high', detectedLanguage, extracted);
  }

  let bestId: ProtocolId = 'unclear_emergency';
  let bestScore = 0;

  for (const protocol of ALL_PROTOCOLS) {
    if (protocol.id === 'unclear_emergency') continue;
    let score = 0;
    const allKw = [...protocol.keywords.en, ...protocol.keywords.kn, ...protocol.keywords.hi];
    for (const kw of allKw) {
      if (lower.includes(kw.toLowerCase())) {
        score += kw.includes(' ') ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestId = protocol.id;
    }
  }

  // Priority tweak: road accident + heavy bleeding
  if (bestId === 'road_accidents' && extracted.hasSevereBleeding === 'yes') {
    // Keep road_accidents or severe_bleeding based on weight; if "bleeding" is explicit, prioritize severe_bleeding if bleeding score >= road score
    if (
      /\b(bleeding heavily|heavy bleeding|spurting)\b/i.test(lower) ||
      /(ತೀವ್ರ ರಕ್ತಸ್ರಾವ|ತುಂಬಾ ರಕ್ತ|बहुत खून)/.test(lower)
    ) {
      bestId = 'severe_bleeding';
    }
  }

  if (bestScore === 0) {
    return buildOfflineResult('unclear_emergency', 'low', detectedLanguage, extracted, true);
  }

  return buildOfflineResult(
    bestId,
    bestScore >= 4 ? 'high' : 'medium',
    detectedLanguage,
    extracted,
    false,
  );
}

function buildOfflineResult(
  protocolId: ProtocolId,
  confidence: 'high' | 'medium' | 'low',
  detectedLanguage: LanguageCode,
  extractedContext: Partial<TriageContext>,
  needsClarification = false,
): EmergencyClassificationResult {
  const clarifyingMap: Record<LanguageCode, string> = {
    en: 'Is the person conscious, breathing normally, or bleeding heavily?',
    kn: 'ವ್ಯಕ್ತಿ ಪ್ರಜ್ಞೆಯಲ್ಲಿದ್ದಾರೆಯೇ, ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ ಅಥವಾ ತೀವ್ರ ರಕ್ತಸ್ರಾವವಾಗುತ್ತಿದೆಯೇ?',
    hi: 'क्या व्यक्ति होश में है, सामान्य सांस ले रहा है या तेज़ खून बह रहा है?',
  };

  const safetyNoteMap: Record<LanguageCode, string> = {
    en: 'Matched locally via offline first-aid rules. Always call 112 or 108 in serious emergencies.',
    kn: 'ಆಫ್‌ಲೈನ್ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ನಿಯಮಗಳ ಮೂಲಕ ಗುರುತಿಸಲಾಗಿದೆ. ಗಂಭೀರ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
    hi: 'ऑफ़लाइन प्राथमिक चिकित्सा नियमों से पहचाना गया। गंभीर स्थिति में हमेशा 112 या 108 पर कॉल करें।',
  };

  return {
    protocolId,
    confidence,
    detectedLanguage,
    source: 'offline_rules',
    needsClarification,
    clarifyingQuestion: needsClarification ? clarifyingMap[detectedLanguage] : undefined,
    extractedContext,
    safetyNote: safetyNoteMap[detectedLanguage],
  };
}

export function normalizeAgeGroup(input: string): PatientAgeGroup {
  const lower = input.toLowerCase();
  if (/infant|baby|ಶಿಶು|शिशु/.test(lower)) return 'infant';
  if (/child|kid|ಮಗು|बच्चा/.test(lower)) return 'child';
  if (/adult|ವಯಸ್ಕ|वयस्क/.test(lower)) return 'adult';
  return 'unknown';
}
