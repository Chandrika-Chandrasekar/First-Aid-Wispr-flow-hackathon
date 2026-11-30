import { ALL_PROTOCOLS } from '../data/protocols';
import type {
  EmergencyClassificationResult,
  LanguageCode,
  PatientAgeGroup,
  ProtocolId,
  TriageContext,
} from '../types/emergency';

/**
 * Clinical priority order (lower index = higher life-saving priority when multiple emergencies co-occur).
 */
const CLINICAL_PRIORITY: Record<ProtocolId, number> = {
  cardiac_arrest_cpr: 1,
  child_infant_choking: 2,
  adult_choking: 3,
  severe_allergic_reaction: 4,
  severe_bleeding: 5,
  spinal_injuries: 6,
  breathing_difficulties: 7,
  heart_attack: 8,
  stroke: 9,
  unconscious_breathing: 10,
  snakebite: 11,
  poisoning: 12,
  seizures: 13,
  road_accidents: 14,
  burns_scalds: 15,
  fractures: 16,
  unclear_emergency: 99,
};

/**
 * Normalize everyday English, Indian English phrasings, contractions, and common speech-to-text errors.
 */
export function normalizeTranscriptForMatching(text: string): string {
  let s = text
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/\bwon't\b/g, 'will not')
    .replace(/\bcan't\b|\bcant\b/g, 'cannot')
    .replace(/\bisn't\b/g, 'is not')
    .replace(/\baren't\b/g, 'are not')
    .replace(/\bwasn't\b/g, 'was not')
    .replace(/\bweren't\b/g, 'were not')
    .replace(/\bdon't\b/g, 'do not')
    .replace(/\bdoesn't\b/g, 'does not')
    .replace(/\bdidn't\b/g, 'did not')
    .replace(/\bhaven't\b/g, 'have not')
    .replace(/\bhasn't\b/g, 'has not')
    // Common STT / Indian-English phonetic spelling variations
    .replace(/\bchocking\b|\bchokking\b|\bchokin\b/g, 'choking')
    .replace(/\bbleading\b|\bbleedin\b/g, 'bleeding')
    .replace(/\bunconcious\b|\bunconsious\b|\bunconshious\b/g, 'unconscious')
    .replace(/\bseasure\b|\bseisure\b|\bseizer\b|\bceaser\b/g, 'seizure')
    .replace(/\bfitts\b/g, 'fits')
    .replace(/\basthama\b|\bastama\b|\basma\b/g, 'asthma')
    .replace(/\bweezing\b|\bwhezing\b/g, 'wheezing')
    .replace(/\baxident\b|\baccidents\b/g, 'accident')
    .replace(/\bmotor\s*bike\b|\btwo\s*wheeler\b|\bscooty\b|\bscooter\b/g, 'bike')
    .replace(/\bback\s*bone\b/g, 'backbone')
    .replace(/\bsnak\s*bite\b|\bsnakebite\b/g, 'snake bite')
    .replace(/\bstrock\b|\bstrok\b/g, 'stroke')
    .replace(/\bface\s+dropping\b/g, 'face drooping')
    .replace(/\bswolen\b/g, 'swollen')
    .replace(/\balergy\b|\balergic\b/g, (m) => (m === 'alergy' ? 'allergy' : 'allergic'))
    .replace(/\bphenyle\b/g, 'phenyl')
    .replace(/\bpesticides\b/g, 'pesticide')
    .replace(/\bburnt\b/g, 'burned')
    .replace(/\s+/g, ' ')
    .trim();

  // Handle compound phrase "not responding or breathing normally" -> explicit not breathing
  s = s.replace(
    /\b(?:not|neither)\s+responding\s+(?:or|nor)\s+breathing(?:\s+normally)?\b/g,
    'not responding and not breathing normally',
  );

  return s;
}

/**
 * Strip explicitly negated presence of non-negative symptoms (e.g., "I am not bleeding")
 * while preserving positive emergency phrases that contain "not" (e.g., "not breathing",
 * "not waking up", "will not stop bleeding", "heart is not beating").
 */
function sanitizeNegatedSpans(
  normalized: string,
): { sanitized: string; negatedProtocols: Set<ProtocolId> } {
  const negatedProtocols = new Set<ProtocolId>();

  // Protect positive phrases that start with "will not stop bleeding"
  let work = normalized
    .replace(
      /\b(?:will|does|did|is)\s+not\s+stop\s+bleeding\b/g,
      'CONTINUOUS_UNSTOPPED_BLEEDING',
    )
    .replace(/\bnot\s+stopping\s+bleeding\b/g, 'CONTINUOUS_UNSTOPPED_BLEEDING');

  const negationRules: Array<{ protocol: ProtocolId; regex: RegExp }> = [
    {
      protocol: 'severe_bleeding',
      regex:
        /\b(?:i am|he is|she is|they are|patient is|there is|there are|am|is|are|was|were)?\s*\b(?:not|no|never|without)\s+(?:any\s+|heavy\s+|badly\s+|actively\s+)?(?:bleeding|blood(?:\s+coming\s+out)?|bleed)\b/gi,
    },
    {
      protocol: 'burns_scalds',
      regex: /\b(?:not|no|never|without)\s+(?:any\s+)?(?:burned|burning|scald|scalded|fire\s+burn)\b/gi,
    },
    {
      protocol: 'adult_choking',
      regex: /\b(?:not|no|never|without)\s+(?:any\s+)?(?:choking|choked)\b/gi,
    },
    {
      protocol: 'child_infant_choking',
      regex: /\b(?:not|no|never|without)\s+(?:any\s+)?(?:choking|choked)\b/gi,
    },
    {
      protocol: 'seizures',
      regex: /\b(?:not|no|never|without)\s+(?:having\s+)?(?:any\s+)?(?:fits|seizures?|convulsions?)\b/gi,
    },
    {
      protocol: 'fractures',
      regex: /\b(?:not|no|never|without)\s+(?:any\s+)?(?:broken\s+bones?|fractured?|fractures?)\b/gi,
    },
    {
      protocol: 'spinal_injuries',
      regex: /\b(?:not|no|never|without)\s+(?:any\s+)?(?:neck|back|spine|spinal)\s+(?:injury|pain|hurt)\b/gi,
    },
    {
      protocol: 'snakebite',
      regex: /\b(?:not|no|never|without)\s+(?:any\s+)?(?:snake\s*bite|bitten\s+by\s+a?\s*snake)\b/gi,
    },
    {
      protocol: 'poisoning',
      regex: /\b(?:not|no|never|without)\s+(?:any\s+)?(?:poison|poisoned|poisoning|overdose)\b/gi,
    },
    {
      protocol: 'severe_allergic_reaction',
      regex: /\b(?:not|no|never|without)\s+(?:any\s+)?(?:allergy|allergic|swelling|swollen)\b/gi,
    },
    {
      protocol: 'heart_attack',
      regex: /\b(?:not|no|never|without)\s+(?:any\s+)?(?:chest\s+pain|chest\s+tightness|heart\s+attack)\b/gi,
    },
    {
      protocol: 'stroke',
      regex: /\b(?:not|no|never|without)\s+(?:any\s+)?(?:stroke|face\s+drooping)\b/gi,
    },
    {
      protocol: 'unconscious_breathing',
      regex: /\b(?:not|no)\s+(?:unconscious|fainted|passed\s+out)\b/gi,
    },
  ];

  for (const rule of negationRules) {
    if (rule.regex.test(work)) {
      negatedProtocols.add(rule.protocol);
      work = work.replace(rule.regex, ' ');
    }
  }

  work = work.replace(/CONTINUOUS_UNSTOPPED_BLEEDING/g, 'will not stop bleeding');
  return {
    sanitized: work.replace(/\s+/g, ' ').trim(),
    negatedProtocols,
  };
}

export function detectScriptLanguage(text: string, fallback: LanguageCode): LanguageCode {
  if (/[\u0C80-\u0CFF]/.test(text)) return 'kn';
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  const lower = text.toLowerCase();
  if (
    /\b(rakta|raktasrava|benki|suttu|usiru|usiraata|haavu|apaghata|biddu|biddidare|gaya|praajne|murchhe|madad maadi|sahaya|kannada|nanna|nanage|obbarige|obbru|avaru|avarge|tumba|thumba|baruttide|barthide|aagide|agtide|maadi|novu|tale|ede|ede novu|appaji|thande|taayi|magu|visha|maatre|bennu|kuttige|kaalu|muridide|tiruguttide)\b/.test(
      lower,
    )
  ) {
    return 'kn';
  }
  if (
    /\b(khoon|beh raha|beh rahi|aag|jal gaya|jal gayi|saans|saamp|behosh|gir gaya|gir gayi|chot|madad|bachao|dard|bukhar|hindi|mere|meri|mera|seene|chhati|dil ka daura|papa|mummy|pita|mata|baccha|zeher|dawa|dawai|goli|goliya|jhatke|mirgi|haddi|gala|phans|kaata|chakkar|ulti|pet mein|kya karu|kya karein|nahi aa rahi|nahi chal|bol nahi)\b/.test(
      lower,
    )
  ) {
    return 'hi';
  }
  if (
    /\b(bleeding|blood|burn|burned|burnt|choking|accident|pain|chest|heart|stroke|drooping|breathing|breathe|unconscious|fainted|seizure|fits|shaking|snake|poison|overdose|tablets|fracture|broken|allergy|swelling|swollen|help|hospital|ambulance|english|hello|father|mother|child|baby|someone|collapsed|fell|swallowed|neck|back|spine|leg|hand|arm|face|lips|throat|car|bike|road|bus|truck|crash|tight|tightness|sweating|jaw|balance|vision|speaking|speak|severe|heavy|hot|water|oil|fire)\b/.test(
      lower,
    )
  ) {
    return 'en';
  }
  return fallback;
}

export function extractTriageSignals(text: string): Partial<TriageContext> {
  const normalized = normalizeTranscriptForMatching(text);
  const { sanitized, negatedProtocols } = sanitizeNegatedSpans(normalized);
  const ctx: Partial<TriageContext> = {};

  if (
    /\b(infant|baby|newborn|month old)\b/i.test(normalized) ||
    /(ಶಿಶು|ಹಸುಗೂಸು|शिशु|नवजात)/.test(normalized)
  ) {
    ctx.patientAgeGroup = 'infant';
  } else if (
    /\b(child|kid|boy|girl|toddler|son|daughter)\b/i.test(normalized) ||
    /(ಮಗು|ಮಕ್ಕಳು|बच्चा|बच्ची|बच्चे)/.test(normalized)
  ) {
    ctx.patientAgeGroup = 'child';
  }

  if (negatedProtocols.has('unconscious_breathing')) {
    ctx.isConscious = 'yes';
  } else if (
    /\b(unconscious|not waking up|not waking|fainted|passed out|collapsed|not responding|lost consciousness|behosh)\b/i.test(
      sanitized,
    ) ||
    /(ಪ್ರಜ್ಞೆ ಇಲ್ಲ|ಪ್ರಜ್ಞೆ ತಪ್ಪಿ|ಮೂರ್ಛೆ|ಬಿದ್ದಿದ್ದಾರೆ|बेहोश|होश नहीं)/.test(sanitized)
  ) {
    ctx.isConscious = 'no';
  }

  if (
    /\b(unconscious but breathing|not responding but breathing|breathing normally)\b/i.test(
      normalized,
    ) &&
    !/\bnot breathing normally\b|\bno normal breathing\b/.test(normalized)
  ) {
    ctx.isBreathingNormally = 'yes';
  } else if (
    /\b(not breathing normally|no normal breathing|not breathing|stopped breathing|no breath|no pulse|heart stopped|heart is not beating)\b/i.test(
      normalized,
    ) ||
    /(ಉಸಿರಾಡುತ್ತಿಲ್ಲ|ಉಸಿರು ನಿಂತಿದೆ|ಉಸಿರು ಬರುತ್ತಿಲ್ಲ|सांस नहीं|सांस रुक)/.test(normalized)
  ) {
    ctx.isBreathingNormally = 'no';
  }

  if (negatedProtocols.has('severe_bleeding')) {
    ctx.hasSevereBleeding = 'no';
  } else if (
    /\b(bleeding|blood|hemorrhage|rakta|raktasrava|khoon)\b/i.test(sanitized) ||
    /(ರಕ್ತ|ರಕ್ತಸ್ರಾವ|खून|रक्तस्राव)/.test(sanitized)
  ) {
    ctx.hasSevereBleeding = 'yes';
  }

  if (
    /\b(glass stuck|knife|rod|embedded|object stuck)\b/i.test(sanitized) ||
    /(ಸಿಲುಕಿದೆ|ಚುಚ್ಚಿದೆ|फंसा है)/.test(sanitized)
  ) {
    ctx.embeddedObject = 'yes';
  }

  return ctx;
}

function addScore(
  scores: Map<ProtocolId, number>,
  negated: Set<ProtocolId>,
  id: ProtocolId,
  points: number,
) {
  if (negated.has(id) || points <= 0) return;
  scores.set(id, (scores.get(id) || 0) + points);
}

export function classifyEmergencyOffline(
  transcript: string,
  preferredLanguage: LanguageCode,
): EmergencyClassificationResult {
  const clean = transcript.trim();
  const detectedLanguage = detectScriptLanguage(clean, preferredLanguage);
  const normalized = normalizeTranscriptForMatching(clean);
  const { sanitized, negatedProtocols } = sanitizeNegatedSpans(normalized);
  const extracted = extractTriageSignals(clean);

  const isChildOrInfant =
    extracted.patientAgeGroup === 'child' || extracted.patientAgeGroup === 'infant';

  const scores = new Map<ProtocolId, number>();

  // 1. Base keyword catalog matching across EN/KN/HI (on negation-sanitized text)
  for (const protocol of ALL_PROTOCOLS) {
    if (protocol.id === 'unclear_emergency') continue;
    if (negatedProtocols.has(protocol.id)) continue;

    let kwScore = 0;
    const allKw = [...protocol.keywords.en, ...protocol.keywords.kn, ...protocol.keywords.hi];
    const matchedTerms = new Set<string>();

    for (const rawKw of allKw) {
      const kw = normalizeTranscriptForMatching(rawKw);
      if (!kw || matchedTerms.has(kw)) continue;
      if (sanitized.includes(kw)) {
        matchedTerms.add(kw);
        kwScore += kw.includes(' ') ? 4 : 2;
      }
    }

    if (kwScore > 0) {
      addScore(scores, negatedProtocols, protocol.id, kwScore);
    }
  }

  // 2. Everyday sentence & compound symptom pattern matching across all 16 categories
  // A. Severe Bleeding
  if (
    /\bwill not stop bleeding\b/.test(sanitized) ||
    /\b(?:heavy|badly|heavily|lots? of)\s+(?:bleeding|blood)\b/.test(sanitized) ||
    /\bblood\s+(?:is\s+)?(?:coming out|flowing|pouring|everywhere|from)\b/.test(sanitized) ||
    /\b(?:leg|hand|arm|head|finger|foot|wound)\s+(?:is\s+)?bleeding\b/.test(sanitized) ||
    /\bdeep cut\b/.test(sanitized) ||
    /\blost a lot of blood\b/.test(sanitized)
  ) {
    addScore(scores, negatedProtocols, 'severe_bleeding', 8);
  }

  // B. Burns and Scalds
  if (
    /\b(?:hot water|boiling water|hot oil|boiling oil|fire|flame|steam)\b/.test(sanitized) &&
    /\b(?:fell|spilled|splashed|burned|burning|got burned|on me|on my|on leg|on hand|skin)\b/.test(
      sanitized,
    )
  ) {
    addScore(scores, negatedProtocols, 'burns_scalds', 9);
  } else if (/\b(?:skin is burning|got burned|burned my|burned by fire)\b/.test(sanitized)) {
    addScore(scores, negatedProtocols, 'burns_scalds', 7);
  }

  // K. Poisoning (Check swallowed tablets/chemicals BEFORE choking so "child swallowed tablets" -> poisoning)
  const isPoisonIngestion =
    /\b(?:poison|poisonous|pesticide|chemical|chemicals|acid|bleach|phenyl|rat poison|overdose)\b/.test(
      sanitized,
    ) ||
    (/\b(?:swallowed|ate|drank|took)\b/.test(sanitized) &&
      /\b(?:tablets?|pills?|capsules?|medicine|medicines|syrup|chemical|chemicals|pesticide|poison|detergent|cleaner)\b/.test(
        sanitized,
      ));

  if (isPoisonIngestion) {
    addScore(scores, negatedProtocols, 'poisoning', 10);
  }

  // C & D. Choking (Adult vs Child/Infant)
  const isChokingPhrase =
    /\bchoking\b/.test(sanitized) ||
    /\b(?:stuck in|blocked)\s+(?:my\s+|his\s+|her\s+|the\s+|baby'?s?\s+|child'?s?\s+)?throat\b/.test(
      sanitized,
    ) ||
    /\b(?:food|something|toy|coin|marble|button)\s+(?:is\s+)?stuck\s+in\b/.test(sanitized) ||
    /\b(?:cannot|unable to)\s+(?:cough|swallow)\b/.test(sanitized) ||
    /\bcannot speak or breathe\b/.test(sanitized) ||
    (!isPoisonIngestion &&
      /\b(?:baby|infant|child|kid|toddler)\s+(?:has\s+)?swallowed\s+(?:something|a\s+coin|a\s+(?:small\s+)?toy|a\s+marble|a\s+button|a\s+battery)\b/.test(
        sanitized,
      ));

  if (isChokingPhrase) {
    addScore(
      scores,
      negatedProtocols,
      isChildOrInfant ? 'child_infant_choking' : 'adult_choking',
      10,
    );
  }

  // E. Suspected Cardiac Arrest & CPR
  if (
    extracted.isBreathingNormally === 'no' ||
    /\b(?:heart stopped|heart is not beating|cardiac arrest|no normal breathing|not breathing normally|no pulse)\b/.test(
      sanitized,
    ) ||
    (/\b(?:suddenly collapsed|suddenly fell down|fell down)\b/.test(sanitized) &&
      /\b(?:not waking up|not responding|not breathing|unconscious)\b/.test(sanitized)) ||
    /\bsuddenly collapsed\b/.test(sanitized)
  ) {
    addScore(scores, negatedProtocols, 'cardiac_arrest_cpr', 12);
  }

  // F. Unconscious but Normally Breathing
  if (
    /\b(?:unconscious but breathing|not responding but breathing)\b/.test(sanitized) ||
    /\b(?:suddenly fainted|fainted|passed out|fell unconscious|lost consciousness)\b/.test(
      sanitized,
    ) ||
    (/\b(?:unconscious|not waking up)\b/.test(sanitized) &&
      extracted.isBreathingNormally !== 'no' &&
      !/\bsuddenly collapsed\b|\bsuddenly fell down\b|\bfell down\b/.test(sanitized))
  ) {
    addScore(scores, negatedProtocols, 'unconscious_breathing', 9);
  }

  // G. Seizures
  if (
    /\b(?:fits|seizure|seizures|convulsion|convulsions|epilepsy|foaming at mouth)\b/.test(
      sanitized,
    ) ||
    /\b(?:body|hands and legs|whole body|suddenly started|started)\s+shaking\b/.test(sanitized) ||
    /\bshaking uncontrollably\b/.test(sanitized)
  ) {
    addScore(scores, negatedProtocols, 'seizures', 9);
  }

  // I. Suspected Spinal Injuries (check alongside/above simple fractures when neck/back/fall from height/cannot move after falling)
  if (
    /\b(?:neck injury|back injury|spine injury|spinal|backbone injury|neck hurting badly)\b/.test(
      sanitized,
    ) ||
    /\bfell from\s+(?:the\s+)?(?:stairs|building|roof|balcony|ladder|height|tree)\b/.test(
      sanitized,
    ) ||
    /\b(?:hurt|injured)\s+(?:his|her|my|the)?\s*(?:neck|back|spine)\b/.test(sanitized) ||
    /\b(?:back|neck|spine)\s+is\s+badly\s+injured\b/.test(sanitized) ||
    /\bcannot move after falling\b/.test(sanitized)
  ) {
    addScore(scores, negatedProtocols, 'spinal_injuries', 10);
  }

  // H. Fractures (Broken Bones)
  if (
    /\b(?:broken bone|broken leg|broken hand|broken arm|bone cracked|severe bone pain)\b/.test(
      sanitized,
    ) ||
    /\b(?:leg|arm|hand|bone|wrist|ankle)\s+is\s+(?:broken|cracked|fractured)\b/.test(sanitized) ||
    /\b(?:fell and broke|broke my|hurt (?:his|her|my) hand)\b/.test(sanitized) ||
    /\bcannot move\s+(?:my|his|her)\s+(?:leg|arm|hand)\b/.test(sanitized)
  ) {
    addScore(scores, negatedProtocols, 'fractures', 8);
  }

  // J. Snakebite
  if (
    /\bsnake\b/.test(sanitized) ||
    /\b(?:bitten by a? snake|snake bite|snake bit|something bit me)\b/.test(sanitized)
  ) {
    addScore(scores, negatedProtocols, 'snakebite', 10);
  }

  // L. Severe Allergic Reaction (Anaphylaxis)
  if (
    /\b(?:severe allergy|anaphylaxis|sudden allergic reaction|throat closing|allergy after)\b/.test(
      sanitized,
    ) ||
    (/\b(?:swelling|swollen)\b/.test(sanitized) &&
      /\b(?:face|lips|tongue|throat|body|eating|peanut|peanuts|insect bite|bee|wasp|medicine|allergy)\b/.test(
        sanitized,
      )) ||
    /\bcannot breathe after eating\b/.test(sanitized)
  ) {
    addScore(scores, negatedProtocols, 'severe_allergic_reaction', 11);
  }

  // M. Breathing Difficulties (when not choking or anaphylaxis)
  if (
    /\b(?:cannot breathe properly|difficulty breathing|breathing problem|shortness of breath|gasping for air|asthma attack|asthma|breathing heavily|struggling to breathe|wheezing sound|wheezing)\b/.test(
      sanitized,
    ) ||
    (/\bcannot breathe\b/.test(sanitized) && !isChokingPhrase)
  ) {
    addScore(scores, negatedProtocols, 'breathing_difficulties', 9);
  }

  // N. Road Accidents
  if (
    /\b(?:road accident|bike accident|car accident|bus accident|motorcycle crash|car crash|vehicle hit|hit by a car|truck hit|fell from (?:a )?(?:moving )?(?:bike|motorcycle)|injured on road)\b/.test(
      sanitized,
    ) ||
    (/\b(?:car|bike|motorcycle|bus|truck|auto)\b/.test(sanitized) &&
      /\b(?:hit|crash|accident|fell)\b/.test(sanitized))
  ) {
    addScore(scores, negatedProtocols, 'road_accidents', 8);
  }

  // O. Heart Attack
  if (
    /\b(?:heart attack|chest pain|chest tightness|chest feels(?: very)? tight|heart pain|pressure in chest|severe chest discomfort|pain in left arm|pain spreading to jaw|sweating with chest pain|chest pain and sweating)\b/.test(
      sanitized,
    ) ||
    (/\bchest\b/.test(sanitized) && /\b(?:pain|tight|pressure|discomfort|sweating)\b/.test(sanitized))
  ) {
    addScore(scores, negatedProtocols, 'heart_attack', 10);
  }

  // P. Stroke
  if (
    /\b(?:stroke|brain attack|face drooping|face is drooping|one side weakness|one hand is weak|sudden vision problem|sudden loss of balance|one side of (?:his |her |the )?body (?:is )?(?:weak|not moving)|slurred speech)\b/.test(
      sanitized,
    ) ||
    (/\b(?:cannot speak properly|sudden difficulty speaking)\b/.test(sanitized) && !isChokingPhrase)
  ) {
    addScore(scores, negatedProtocols, 'stroke', 10);
  }

  // 3. Collect strong candidates & rank by clinical urgency + score
  const candidates = Array.from(scores.entries())
    .filter(([, score]) => score >= 2)
    .sort((a, b) => {
      // If one score is dramatically stronger (e.g. >= 4 points higher), prefer the clearer match unless one is top life-threat (CPR/Choking/Anaphylaxis)
      const [idA, scoreA] = a;
      const [idB, scoreB] = b;
      const prioA = CLINICAL_PRIORITY[idA];
      const prioB = CLINICAL_PRIORITY[idB];

      // Exact clinical override rules when both match in the same sentence:
      // - If cardiac arrest (not breathing) is active, it always ranks #1.
      // - If severe bleeding co-occurs with road accident or fracture, severe bleeding ranks higher.
      // - If spinal injury co-occurs with fracture or road accident, spinal injury ranks higher.
      // - If anaphylaxis (swollen lips + cannot breathe) co-occurs with breathing_difficulties, anaphylaxis ranks higher.
      // - If choking co-occurs with breathing_difficulties, choking ranks higher.
      const strongA = scoreA >= 6;
      const strongB = scoreB >= 6;
      if (strongA && strongB && prioA !== prioB) {
        return prioA - prioB;
      }
      if (scoreB !== scoreA) {
        return scoreB - scoreA;
      }
      return prioA - prioB;
    });

  if (candidates.length === 0) {
    const isNonEmergency = isLikelyNonEmergencyQuery(clean);
    return buildOfflineResult(
      'unclear_emergency',
      'low',
      detectedLanguage,
      extracted,
      true,
      [],
      isNonEmergency,
      clean,
    );
  }

  // Avoid showing choking + breathing_difficulties or spinal_injuries + fractures redundantly unless genuinely distinct multi-trauma
  const primaryId = candidates[0][0];
  const primaryScore = candidates[0][1];

  const secondaryProtocolIds: ProtocolId[] = [];
  for (const [cid, cscore] of candidates.slice(1)) {
    if (cscore < 6) continue;
    if (cid === primaryId) continue;
    if (
      (primaryId === 'adult_choking' || primaryId === 'child_infant_choking') &&
      cid === 'breathing_difficulties'
    ) {
      continue;
    }
    if (primaryId === 'severe_allergic_reaction' && cid === 'breathing_difficulties') {
      continue;
    }
    if (primaryId === 'cardiac_arrest_cpr' && cid === 'unconscious_breathing') {
      continue;
    }
    if (primaryId === 'poisoning' && (cid === 'child_infant_choking' || cid === 'adult_choking')) {
      continue;
    }
    if (!secondaryProtocolIds.includes(cid)) {
      secondaryProtocolIds.push(cid);
    }
    if (secondaryProtocolIds.length >= 2) break;
  }

  return buildOfflineResult(
    primaryId,
    primaryScore >= 6 ? 'high' : 'medium',
    detectedLanguage,
    extracted,
    false,
    secondaryProtocolIds,
    false,
    clean,
  );
}

/**
 * Detects whether an input is completely non-health / non-emergency (e.g. celebrity names like "Thalapathy Vijay",
 * movies, greetings, weather, sports, jokes, chit-chat) vs an actual medical situation.
 */
export function isLikelyNonEmergencyQuery(text: string): boolean {
  const lower = text.toLowerCase().trim();
  if (!lower) return true;

  // 1. Explicit emergency / medical / injury / symptom signals across EN / KN / HI
  const hasEmergencySignal =
    /\b(bleed|bleeding|blood|burn|burned|burning|scald|chok|choking|throat|stuck|swallow|swallowed|cpr|cardiac|heart|chest|tight|tightness|pulse|breath|breathe|breathing|asthma|wheez|unconscious|faint|fainted|pass|passed|waking|collaps|seiz|fit|fits|shak|bone|fractur|break|broken|hurt|pain|ache|injur|wound|cut|fall|fell|spinal|spine|neck|back|backbone|snake|bite|bitten|poison|pesticide|tablet|medicine|overdose|allerg|swollen|swelling|anaphylaxis|accident|crash|hit|hospital|ambulance|doctor|nurse|clinic|dying|save|help|emergency|urgent|critical|sick|vomit|dizzy)\b/i.test(
      lower,
    ) ||
    (/[\u0C80-\u0CFF]/.test(lower) &&
      /(ರಕ್ತ|ಗಾಯ|ಸುಟ್ಟ|ಬೆಂಕಿ|ಉಸಿರು|ಪ್ರಜ್ಞೆ|ಮೂರ್ಛೆ|ಬಿದ್ದ|ನೋವು|ಎದೆ|ಹೃದಯ|ಹಾವು|ಕಡಿತ|ವಿಷ|ಮಾತ್ರೆ|ಮೂಳೆ|ಮುರಿದ|ಅಪಘಾತ|ಸಹಾಯ|ತುರ್ತು|ಆಸ್ಪತ್ರೆ|ಡಾಕ್ಟರ್|ಆಂಬ್ಯುಲೆನ್ಸ್)/.test(
        lower,
      )) ||
    (/[\u0900-\u097F]/.test(lower) &&
      /(खून|चोट|घाव|जला|आग|सांस|बेहोश|होश|गिरा|दर्द|सीने|दिल|सांप|काटा|जहर|दवा|हड्डी|टूटी|दुर्घटना|हादसा|मदद|बचाओ|आपात|अस्पताल|डॉक्टर|एम्बुलेंस)/.test(
        lower,
      )) ||
    /\b(rakta|gaya|suttu|benki|usiru|praajne|murchhe|biddu|novu|ede|haavu|kachide|visha|maatre|muridide|apaghata|sahaya|khoon|chot|jal gaya|saans|behosh|gir gaya|dard|seene|saamp|kaata|zeher|dawa|haddi|madad|bachao)\b/i.test(
      lower,
    );

  if (hasEmergencySignal) {
    return false;
  }

  // 2. Clear non-emergency triggers (celebrities, entertainment, sports, politics, weather, greetings, tech, chit-chat)
  const isPopCultureOrChitChat =
    /\b(thalapathy|vijay|rajini|rajinikanth|kamal|ajith|surya|dhanush|allu arjun|prabhas|yash|darshan|sudeep|puneeth|shivanna|shahrukh|srk|salman|aamir|amitabh|deepika|katrina|alia|actor|actress|hero|heroine|movie|cinema|film|trailer|teaser|song|sing|dance|music|cricket|ipl|rcb|csk|mi|kohli|virat|dhoni|rohit|football|messi|ronaldo|game|weather|temperature|rain|modi|rahul|minister|politics|party|joke|recipe|food|biryani|pizza|burger|price|rate|flight|train|hotel|shop|shopping|flipkart|amazon|insta|instagram|youtube|facebook|twitter|whatsapp|hello|hi|hey|good morning|good evening|good night|how are you|who are you|what is your name|bye|thanks|thank you|namaste|namaskara|hegiddeera|kya haal hai|kaise ho)\b/i.test(
      lower,
    );

  if (isPopCultureOrChitChat) {
    return true;
  }

  // If no emergency words or symptoms were found at all, treat as non-emergency
  return true;
}

function buildOfflineResult(
  protocolId: ProtocolId,
  confidence: 'high' | 'medium' | 'low',
  detectedLanguage: LanguageCode,
  extractedContext: Partial<TriageContext>,
  needsClarification = false,
  secondaryProtocolIds: ProtocolId[] = [],
  isNonEmergency = false,
  userQuery = '',
): EmergencyClassificationResult {
  const clarifyingMap: Record<LanguageCode, string> = {
    en: 'Is the person conscious, breathing normally, or bleeding heavily?',
    kn: 'ವ್ಯಕ್ತಿ ಪ್ರಜ್ಞೆಯಲ್ಲಿದ್ದಾರೆಯೇ, ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ ಅಥವಾ ತೀವ್ರ ರಕ್ತಸ್ರಾವವಾಗುತ್ತಿದೆಯೇ?',
    hi: 'क्या व्यक्ति होश में है, सामान्य सांस ले रहा है या तेज़ खून बह रहा है?',
  };

  const nonEmergencyMap: Record<LanguageCode, string> = {
    en: userQuery
      ? `“${userQuery}” does not appear to be a medical emergency. PranaVoice is an emergency first-aid assistant. If someone needs urgent first aid or is injured, please describe the condition or tap a category below.`
      : 'This does not appear to be a medical emergency. PranaVoice is an emergency first-aid assistant. If someone needs urgent first aid or is injured, please describe the condition or tap a category below.',
    kn: userQuery
      ? `“${userQuery}” ಯಾವುದೇ ವೈದ್ಯಕೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಂತೆ ಕಾಣಿಸುತ್ತಿಲ್ಲ. ಪ್ರಾಣವಾಯ್ಸ್ ತುರ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಸಹಾಯಕವಾಗಿದೆ. ಯಾರಿಗಾದರೂ ಗಾಯ ಅಥವಾ ಅನಾರೋಗ್ಯವಿದ್ದರೆ ದಯವಿಟ್ಟು ಏನಾಯಿತು ಎಂದು ತಿಳಿಸಿ ಅಥವಾ ಕೆಳಗಿನ ಆಯ್ಕೆಗಳನ್ನು ಬಳಸಿ.`
      : 'ಯಾವುದೇ ವೈದ್ಯಕೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಕಂಡುಬಂದಿಲ್ಲ. ಪ್ರಾಣವಾಯ್ಸ್ ತುರ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಸಹಾಯಕವಾಗಿದೆ. ಯಾರಿಗಾದರೂ ಗಾಯ ಅಥವಾ ಅನಾರೋಗ್ಯವಿದ್ದರೆ ದಯವಿಟ್ಟು ಏನಾಯಿತು ಎಂದು ತಿಳಿಸಿ ಅಥವಾ ಕೆಳಗಿನ ಆಯ್ಕೆಗಳನ್ನು ಬಳಸಿ.',
    hi: userQuery
      ? `“${userQuery}” कोई चिकित्सीय आपात स्थिति नहीं लगती। प्राणवॉयस एक आपातकालीन प्राथमिक चिकित्सा सहायक है। यदि कोई घायल या संकट में है, तो कृपया स्थिति बताएं या नीचे दी गई श्रेणियों में से चुनें।`
      : 'कोई चिकित्सीय आपात स्थिति नहीं मिली। प्राणवॉयस एक आपातकालीन प्राथमिक चिकित्सा सहायक है। यदि कोई घायल या संकट में है, तो कृपया स्थिति बताएं या नीचे दी गई श्रेणियों में से चुनें।',
  };

  const safetyNoteMap: Record<LanguageCode, string> = {
    en: isNonEmergency
      ? 'Non-emergency query detected. PranaVoice provides life-saving first-aid guidance only.'
      : 'Matched locally via offline first-aid rules. Always call 112 or 108 in serious emergencies.',
    kn: isNonEmergency
      ? 'ವೈದ್ಯಕೀಯೇತರ ವಿಚಾರವನ್ನು ಗುರುತಿಸಲಾಗಿದೆ. ಪ್ರಾಣವಾಯ್ಸ್ ತುರ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಮಾರ್ಗದರ್ಶನಕ್ಕೆ ಮಾತ್ರ ಸೀಮಿತವಾಗಿದೆ.'
      : 'ಆಫ್‌ಲೈನ್ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ನಿಯಮಗಳ ಮೂಲಕ ಗುರುತಿಸಲಾಗಿದೆ. ಗಂಭೀರ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಲ್ಲಿ 112 ಅಥವಾ 108 ಗೆ ಕರೆ ಮಾಡಿ.',
    hi: isNonEmergency
      ? 'गैर-आपातकालीन स्थिति पहचानी गई। प्राणवॉयस केवल जीवन रक्षक प्राथमिक चिकित्सा के लिए है।'
      : 'ऑफ़लाइन प्राथमिक चिकित्सा नियमों से पहचाना गया। गंभीर स्थिति में हमेशा 112 या 108 पर कॉल करें।',
  };

  return {
    protocolId,
    ...(secondaryProtocolIds.length > 0 ? { secondaryProtocolIds } : {}),
    confidence: isNonEmergency ? 'low' : confidence,
    detectedLanguage,
    source: 'offline_rules',
    needsClarification,
    clarifyingQuestion: isNonEmergency
      ? nonEmergencyMap[detectedLanguage]
      : needsClarification
        ? clarifyingMap[detectedLanguage]
        : undefined,
    isNonEmergency,
    userQuery: userQuery || undefined,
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
