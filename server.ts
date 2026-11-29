import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import { execFile } from 'child_process';
import fs from 'fs/promises';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { promisify } from 'util';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const execFileAsync = promisify(execFile);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function normalizeAudioToWavBase64(
  audioBase64: string,
  mimeType: string,
): Promise<{ data: string; mimeType: string }> {
  if (mimeType === 'audio/wav' || mimeType === 'audio/x-wav' || mimeType === 'audio/wave') {
    return { data: audioBase64, mimeType: 'audio/wav' };
  }
  const extMap: Record<string, string> = {
    'audio/webm': 'webm',
    'audio/ogg': 'ogg',
    'audio/mp4': 'm4a',
    'audio/mpeg': 'mp3',
    'audio/mp3': 'mp3',
    'audio/aac': 'aac',
  };
  const ext = extMap[mimeType] || 'webm';
  const id = `pv_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const inPath = path.join(os.tmpdir(), `${id}.${ext}`);
  const outPath = path.join(os.tmpdir(), `${id}.wav`);
  try {
    await fs.writeFile(inPath, Buffer.from(audioBase64, 'base64'));
    await execFileAsync(
      'ffmpeg',
      ['-y', '-i', inPath, '-vn', '-ar', '16000', '-ac', '1', '-f', 'wav', outPath],
      { timeout: 6000 },
    );
    const wavBuf = await fs.readFile(outPath);
    if (wavBuf.length > 44) {
      return { data: wavBuf.toString('base64'), mimeType: 'audio/wav' };
    }
  } catch {
    // Fall back gracefully to raw uploaded audio bytes
  } finally {
    await fs.unlink(inPath).catch(() => {});
    await fs.unlink(outPath).catch(() => {});
  }
  return { data: audioBase64, mimeType };
}

const VALID_PROTOCOL_IDS = [
  'severe_bleeding',
  'burns_scalds',
  'adult_choking',
  'child_infant_choking',
  'cardiac_arrest_cpr',
  'unconscious_breathing',
  'seizures',
  'fractures',
  'spinal_injuries',
  'snakebite',
  'poisoning',
  'severe_allergic_reaction',
  'breathing_difficulties',
  'road_accidents',
  'heart_attack',
  'stroke',
  'unclear_emergency',
] as const;

type ProtocolId = (typeof VALID_PROTOCOL_IDS)[number];

const PROTOCOL_SUMMARIES: Record<ProtocolId, string> = {
  severe_bleeding: 'Heavy blood loss, deep cut, blood flowing/coming out, wound will not stop bleeding',
  burns_scalds: 'Fire burns, hot water/boiling water/hot oil scalds, skin burning, steam, chemical or electrical burns',
  adult_choking: 'Adult/teen airway blocked by food/object, stuck in throat, unable to swallow, cannot cough or speak',
  child_infant_choking: 'Child or baby/infant choking, swallowed a small toy/coin/food blocking throat, child cannot breathe',
  cardiac_arrest_cpr: 'Heart stopped, suddenly collapsed/fell down and not responding or not breathing normally, no pulse',
  unconscious_breathing: 'Fainted, passed out, not waking up, or unconscious person who IS breathing normally',
  seizures: 'Fits, convulsions, epilepsy, uncontrollable body or limb shaking, foaming at mouth',
  fractures: 'Broken bone/leg/arm/hand, cracked bone, severe bone pain, cannot move injured limb',
  spinal_injuries: 'Neck/back/backbone/spine injury, fell from stairs/building/height, cannot move after falling',
  snakebite: 'Bitten by a snake, snake bite on leg/hand, swelling after bite',
  poisoning: 'Drank poison/pesticide, swallowed tablets/medicine overdose/chemicals, ate something poisonous',
  severe_allergic_reaction: 'Anaphylaxis, severe allergy, face/lips/tongue swelling, throat closing, cannot breathe after eating or insect bite',
  breathing_difficulties: 'Asthma attack, cannot breathe properly, gasping for air, wheezing, shortness of breath, struggling to breathe',
  road_accidents: 'Bike/car/bus/truck accident, motorcycle crash, vehicle hit someone, road trauma',
  heart_attack: 'Conscious person with suspected heart attack, chest pain/tightness/pressure, left arm/jaw pain, sweating with chest pain',
  stroke: 'Suspected stroke / brain attack: face drooping, one-side body/hand weakness, sudden difficulty speaking properly, sudden vision/balance loss',
  unclear_emergency: 'Ambiguous, negated-only, or general medical distress needing clarification',
};

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}

function getGeminiClient(apiVersion?: string): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    ...(apiVersion ? { apiVersion } : {}),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const PLACE_LOCALIZATION_CACHE = new Map<string, Array<{ name: string; address: string }>>();

async function localizePlaceEntries(
  entries: Array<{ name: string; address: string }>,
  lang: 'en' | 'kn' | 'hi',
): Promise<Array<{ name: string; address: string }>> {
  if (lang === 'en' || entries.length === 0) return entries;

  const targetRegex = lang === 'kn' ? /[\u0C80-\u0CFF]/ : /[\u0900-\u097F]/;
  const allAlreadyLocalized = entries.every(
    (e) =>
      (!e.name || targetRegex.test(e.name)) &&
      (!e.address || e.address.startsWith('Coordinates:') || targetRegex.test(e.address)),
  );
  if (allAlreadyLocalized) return entries;

  const cacheKey = `${lang}:${entries.map((e) => `${e.name}|${e.address}`).join('||')}`;
  const cached = PLACE_LOCALIZATION_CACHE.get(cacheKey);
  if (cached && cached.length === entries.length) return cached;

  const ai = getGeminiClient();
  if (!ai) return entries;

  const langName = lang === 'kn' ? 'Kannada (ಕನ್ನಡ)' : 'Hindi (हिन्दी)';
  const models = ['gemini-3.1-flash-lite', 'gemini-4-hydrogen'] as const;

  for (const modelName of models) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: `Convert these Indian place/hospital names and street addresses into natural ${langName} script so local residents can read them easily.
Rules:
- Keep output array the EXACT same length (${entries.length}) and order as the input array.
- Transliterate proper names phonetically into ${langName} script (e.g., Apollo -> ಅಪೋಲೋ / अपोलो, St. Martha's -> ಸೇಂಟ್ ಮಾರ್ಥಾಸ್ / सेंट मार्थाज़, Bengaluru -> ಬೆಂಗಳೂರು / बेंगलुरु).
- Translate generic place/address terms naturally (e.g., Hospital -> ಆಸ್ಪತ್ರೆ / अस्पताल, Clinic -> ಚಿಕಿತ್ಸಾಲಯ / क्लिनिक, Road -> ರಸ್ತೆ / रोड, Main -> ಮುಖ್ಯ ರಸ್ತೆ / मेन, Nagar -> ನಗರ / नगर, India -> ಭಾರತ / भारत).
- Preserve digits, pin codes, and coordinates unchanged.

Input JSON:
${JSON.stringify(entries)}`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                address: { type: Type.STRING },
              },
              required: ['name', 'address'],
            },
          },
        },
      });

      const raw = (response.text || '[]')
        .trim()
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/```$/i, '')
        .trim();
      const parsed = JSON.parse(raw) as Array<{ name?: string; address?: string }>;
      if (Array.isArray(parsed) && parsed.length === entries.length) {
        const result = entries.map((orig, i) => ({
          name: typeof parsed[i]?.name === 'string' && parsed[i].name!.trim() ? parsed[i].name!.trim() : orig.name,
          address:
            typeof parsed[i]?.address === 'string' && parsed[i].address!.trim()
              ? parsed[i].address!.trim()
              : orig.address,
        }));
        if (PLACE_LOCALIZATION_CACHE.size >= 50) {
          const oldest = PLACE_LOCALIZATION_CACHE.keys().next().value;
          if (oldest) PLACE_LOCALIZATION_CACHE.delete(oldest);
        }
        PLACE_LOCALIZATION_CACHE.set(cacheKey, result);
        return result;
      }
    } catch {
      // Try fallback model
    }
  }

  return entries;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '8mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const geminiKey = process.env.GEMINI_API_KEY;
    const mapsKey = process.env.GOOGLE_MAPS_API_KEY;
    const geminiConfigured = Boolean(geminiKey && geminiKey !== 'MY_GEMINI_API_KEY');
    res.json({
      ok: true,
      geminiConfigured,
      geminiVoiceConfigured: geminiConfigured,
      googlePlacesConfigured: Boolean(mapsKey),
      hospitalDirectoryFallback: 'openstreetmap_overpass',
    });
  });

  app.post('/api/ai/classify', async (req: Request, res: Response) => {
    const body = req.body as { transcript?: unknown; language?: unknown };
    const transcript = typeof body.transcript === 'string' ? body.transcript.trim().slice(0, 1000) : '';
    const language = body.language === 'kn' || body.language === 'hi' ? body.language : 'en';

    if (!transcript) {
      res.status(400).json({ error: 'Transcript text is required.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server.',
        code: 'GEMINI_NOT_CONFIGURED',
      });
      return;
    }

    const catalogText = Object.entries(PROTOCOL_SUMMARIES)
      .map(([id, desc]) => `- ${id}: ${desc}`)
      .join('\n');

    const systemInstruction = `You are a medical emergency triage classifier for India.
CRITICAL SAFETY RULES:
1. You ONLY classify the user's description into ONE approved protocolId from the allowed list.
2. NEVER invent medical treatment procedures, medications, or diagnoses.
3. Detect the language of the emergency description accurately:
   - Set detectedLanguage to "kn" for Kannada script (ಕನ್ನಡ) OR Romanized Kannada / Kanglish (e.g., "rakta baruttide", "benki tagulide", "usiru kattide", "haavu kachide").
   - Set detectedLanguage to "hi" for Hindi script (हिन्दी) OR Romanized Hindi / Hinglish (e.g., "khoon beh raha hai", "jal gaya", "saans nahi aa rahi", "behosh ho gaya", "saamp ne kaata").
   - Set detectedLanguage to "en" for English.
   Always prefer the language actually used in the emergency description over the UI language.
4. Handle everyday spoken English and Indian English phrasings accurately (e.g. "fits", "loose motion/poison tablets", "hot oil fell", "bike accident", "not waking up", "face drooping", "chest tight").
5. NEGATION DETECTION: Pay strict attention to negations! For example, "I am not bleeding" or "no bleeding" must NOT select severe_bleeding (set hasSevereBleeding="no", and choose the real active emergency or "unclear_emergency" with needsClarification=true if no other symptom is stated). Note that "not breathing normally", "not waking up", "not responding", "cannot breathe", "cannot speak", and "won't stop bleeding" ARE active emergency symptoms.
6. MULTI-EMERGENCY PRIORITY: Prioritize the most life-threatening active emergency as protocolId:
   (1) cardiac_arrest_cpr if collapsed/fell down and not responding or not breathing normally,
   (2) child_infant_choking / adult_choking if choking or object/food stuck in throat (note: swallowed tablets/chemicals/poison -> poisoning),
   (3) severe_allergic_reaction if face/lips/tongue swelling + breathing difficulty or allergy,
   (4) severe_bleeding if heavy bleeding,
   (5) spinal_injuries if neck/back injury or fall from stairs/height/cannot move after falling,
   (6) breathing_difficulties, (7) heart_attack, (8) stroke, (9) unconscious_breathing (fainted/unconscious while breathing).
   If 2 or more distinct emergencies co-occur (e.g. bike accident + severe bleeding), list up to 2 unique additional protocol IDs in secondaryProtocolIds.
7. If the description is genuinely ambiguous or only states a negation, set protocolId to "unclear_emergency", needsClarification to true, and write a short clarifyingQuestion in the detected language.
8. Do NOT include treatment steps in clarifyingQuestion or safetyNote.

Allowed protocolId values:
${catalogText}`;

    const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as const;
    let lastErrorMessage = 'Gemini classification failed';

    for (const modelName of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: `User selected UI language: ${language}\nEmergency description: "${transcript}"`,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                protocolId: {
                  type: Type.STRING,
                  enum: [...VALID_PROTOCOL_IDS],
                  description: 'Highest-priority approved first-aid protocol ID.',
                },
                secondaryProtocolIds: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.STRING,
                    enum: [...VALID_PROTOCOL_IDS],
                  },
                  description: 'Up to 2 additional distinct emergencies detected in the same description.',
                },
                confidence: {
                  type: Type.STRING,
                  enum: ['high', 'medium', 'low'],
                },
                detectedLanguage: {
                  type: Type.STRING,
                  enum: ['en', 'kn', 'hi'],
                },
                needsClarification: {
                  type: Type.BOOLEAN,
                },
                clarifyingQuestion: {
                  type: Type.STRING,
                  description: 'Short non-diagnostic clarifying question in the detected/selected language if needed.',
                },
                isConscious: {
                  type: Type.STRING,
                  enum: ['yes', 'no', 'unknown'],
                },
                isBreathingNormally: {
                  type: Type.STRING,
                  enum: ['yes', 'no', 'unknown'],
                },
                hasSevereBleeding: {
                  type: Type.STRING,
                  enum: ['yes', 'no', 'unknown'],
                },
                patientAgeGroup: {
                  type: Type.STRING,
                  enum: ['adult', 'child', 'infant', 'unknown'],
                },
                embeddedObject: {
                  type: Type.STRING,
                  enum: ['yes', 'no', 'unknown'],
                },
              },
              required: [
                'protocolId',
                'confidence',
                'detectedLanguage',
                'needsClarification',
                'isConscious',
                'isBreathingNormally',
                'hasSevereBleeding',
                'patientAgeGroup',
              ],
            },
          },
        });

        const rawText = (response.text || '{}').trim();
        const parsed = JSON.parse(rawText) as Record<string, unknown>;
        const rawPid = typeof parsed.protocolId === 'string' ? parsed.protocolId : 'unclear_emergency';
        const protocolId: ProtocolId = (VALID_PROTOCOL_IDS as readonly string[]).includes(rawPid)
          ? (rawPid as ProtocolId)
          : 'unclear_emergency';

        const detectedLanguage: 'en' | 'kn' | 'hi' =
          parsed.detectedLanguage === 'kn' ||
          parsed.detectedLanguage === 'hi' ||
          parsed.detectedLanguage === 'en'
            ? parsed.detectedLanguage
            : language;

        const rawSecondary = Array.isArray(parsed.secondaryProtocolIds)
          ? parsed.secondaryProtocolIds
          : [];
        const secondaryProtocolIds = Array.from(
          new Set(
            rawSecondary.filter(
              (id): id is ProtocolId =>
                typeof id === 'string' &&
                id !== protocolId &&
                id !== 'unclear_emergency' &&
                (VALID_PROTOCOL_IDS as readonly string[]).includes(id),
            ),
          ),
        ).slice(0, 2);

        res.json({
          protocolId,
          ...(secondaryProtocolIds.length > 0 ? { secondaryProtocolIds } : {}),
          confidence: parsed.confidence === 'high' || parsed.confidence === 'low' ? parsed.confidence : 'medium',
          detectedLanguage,
          source: 'gemini',
          needsClarification: Boolean(parsed.needsClarification),
          clarifyingQuestion:
            typeof parsed.clarifyingQuestion === 'string' ? parsed.clarifyingQuestion.slice(0, 240) : undefined,
          extractedContext: {
            isConscious: parsed.isConscious === 'yes' || parsed.isConscious === 'no' ? parsed.isConscious : 'unknown',
            isBreathingNormally:
              parsed.isBreathingNormally === 'yes' || parsed.isBreathingNormally === 'no'
                ? parsed.isBreathingNormally
                : 'unknown',
            hasSevereBleeding:
              parsed.hasSevereBleeding === 'yes' || parsed.hasSevereBleeding === 'no'
                ? parsed.hasSevereBleeding
                : 'unknown',
            patientAgeGroup:
              parsed.patientAgeGroup === 'adult' ||
              parsed.patientAgeGroup === 'child' ||
              parsed.patientAgeGroup === 'infant'
                ? parsed.patientAgeGroup
                : 'unknown',
            embeddedObject:
              parsed.embeddedObject === 'yes' || parsed.embeddedObject === 'no' ? parsed.embeddedObject : 'unknown',
          },
        });
        return;
      } catch (error) {
        lastErrorMessage = error instanceof Error ? error.message : 'Gemini classification failed';
        const isTransient =
          lastErrorMessage.includes('503') ||
          lastErrorMessage.includes('UNAVAILABLE') ||
          lastErrorMessage.includes('429');
        if (!isTransient) break;
      }
    }

    res.status(502).json({
      error: lastErrorMessage,
      code: 'GEMINI_UPSTREAM_ERROR',
    });
  });

  app.post('/api/voice/tts', async (req: Request, res: Response) => {
    const body = req.body as { text?: unknown; language?: unknown };
    const text = typeof body.text === 'string' ? body.text.trim().slice(0, 1200) : '';
    const language = body.language === 'kn' || body.language === 'hi' ? body.language : 'en';

    if (!text) {
      res.status(400).json({ error: 'Text is required for speech synthesis.' });
      return;
    }

    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server.',
        code: 'GEMINI_NOT_CONFIGURED',
      });
      return;
    }

    const styleByLang: Record<'en' | 'kn' | 'hi', string> = {
      en: 'Calm, clear, steady, reassuring medical first-aid assistant speaking in clear Indian English.',
      kn: 'Calm, clear, steady, reassuring medical first-aid assistant speaking naturally in clear Kannada (ಕನ್ನಡ).',
      hi: 'Calm, clear, steady, reassuring medical first-aid assistant speaking naturally in clear Hindi (हिन्दी).',
    };

    const ttsModels = ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts'] as const;
    let lastTtsError = 'TTS generation failed';

    for (const ttsModel of ttsModels) {
      try {
        const response = await ai.models.generateContent({
          model: ttsModel,
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text,
                  speechMetadata: {
                    style: styleByLang[language],
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Kore' },
              },
            },
          },
        });

        const part = response.candidates?.[0]?.content?.parts?.[0];
        const base64Audio = part?.inlineData?.data;
        const mimeType = part?.inlineData?.mimeType || 'audio/wav';

        if (!base64Audio) {
          lastTtsError = 'No audio returned by speech synthesizer.';
          continue;
        }

        res.json({
          audioBase64: base64Audio,
          mimeType,
          language,
        });
        return;
      } catch (error) {
        lastTtsError = error instanceof Error ? error.message : 'TTS generation failed';
        const isRetryable =
          lastTtsError.includes('429') ||
          lastTtsError.includes('RESOURCE_EXHAUSTED') ||
          lastTtsError.includes('503') ||
          lastTtsError.includes('UNAVAILABLE');
        if (!isRetryable) break;
      }
    }

    res.status(502).json({ error: lastTtsError, code: 'GEMINI_TTS_ERROR' });
  });

  app.post('/api/voice/transcribe', async (req: Request, res: Response) => {
    const body = req.body as {
      audioBase64?: unknown;
      mimeType?: unknown;
      preferredLanguage?: unknown;
    };
    const audioBase64 = typeof body.audioBase64 === 'string' ? body.audioBase64.trim() : '';
    const rawMime = typeof body.mimeType === 'string' ? body.mimeType.trim() : 'audio/webm';
    const mimeType = rawMime.split(';')[0] || 'audio/webm';
    const preferredLanguage =
      body.preferredLanguage === 'kn' || body.preferredLanguage === 'hi' ? body.preferredLanguage : 'en';

    if (!audioBase64 || audioBase64.length > 7_000_000) {
      res.status(400).json({ error: 'Valid audio recording is required (max ~5MB).' });
      return;
    }

    const allowedAudioMimes = [
      'audio/webm',
      'audio/ogg',
      'audio/mp4',
      'audio/mpeg',
      'audio/mp3',
      'audio/wav',
      'audio/x-wav',
      'audio/wave',
      'audio/aac',
    ];
    if (!allowedAudioMimes.includes(mimeType)) {
      res.status(400).json({ error: 'Unsupported audio format.' });
      return;
    }

    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server.',
        code: 'GEMINI_NOT_CONFIGURED',
      });
      return;
    }

    try {
      const normalized = await normalizeAudioToWavBase64(audioBase64, mimeType);

      let transcript = '';
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.5-transcribe',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: normalized.mimeType,
                  data: normalized.data,
                },
              },
              {
                text: 'Transcribe the spoken audio verbatim in the exact language spoken (Kannada, Hindi, or English). Always write Kannada in Kannada script (ಕನ್ನಡ) and Hindi in Devanagari script (हिन्दी). Do not translate and do not romanize Kannada or Hindi into English letters. Output only the spoken transcript text, or empty string if silent.',
              },
            ],
          },
        });
        transcript = (response.text || '').trim();
      } catch {
        // Fall through to multimodal Gemini audio verification below
      }

      let detectedLanguage: 'en' | 'kn' | 'hi' = preferredLanguage;

      if (/[\u0C80-\u0CFF]/.test(transcript)) {
        detectedLanguage = 'kn';
      } else if (/[\u0900-\u097F]/.test(transcript)) {
        detectedLanguage = 'hi';
      } else {
        // Verify audio directly with multimodal Gemini when output is Latin, Romanized, or empty,
        // catching Romanized Kannada/Hindi, misheard non-English speech, or transcribe 429/503s.
        const verifyAi = getGeminiClient() || ai;
        const verifyModels = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as const;
        let verified = false;
        let lastVerifyError: unknown = null;

        for (const modelName of verifyModels) {
          try {
            const verifyRes = await verifyAi.models.generateContent({
              model: modelName,
              contents: {
                parts: [
                  {
                    inlineData: {
                      mimeType: normalized.mimeType,
                      data: normalized.data,
                    },
                  },
                  {
                    text: `Listen carefully to the spoken audio.
The speaker is in India and may be speaking Kannada (ಕನ್ನಡ), Hindi (हिन्दी), or English (or a mix such as Kanglish/Hinglish).
Identify the primary language spoken ("kn", "hi", or "en") and output the accurate verbatim transcript in native script (Kannada script ಕನ್ನಡ for kn, Devanagari script हिन्दी for hi, English for en).
Never force Kannada or Hindi speech into English words. Return an empty string "" if the audio is silent, background noise, or contains no clear human speech—never invent words.`,
                  },
                ],
              },
              config: {
                ...(modelName === 'gemini-4-hydrogen'
                  ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
                  : {}),
                responseMimeType: 'application/json',
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    transcript: { type: Type.STRING },
                    detectedLanguage: {
                      type: Type.STRING,
                      enum: ['en', 'kn', 'hi'],
                    },
                  },
                  required: ['transcript', 'detectedLanguage'],
                },
              },
            });

            const cleanJson = (verifyRes.text || '{}')
              .trim()
              .replace(/^```(?:json)?\s*/i, '')
              .replace(/```$/i, '')
              .trim();
            const parsed = JSON.parse(cleanJson) as {
              transcript?: string;
              detectedLanguage?: 'en' | 'kn' | 'hi';
            };
            const verifiedText = (parsed.transcript || '').trim();
            if (verifiedText) {
              transcript = verifiedText;
            }
            if (/[\u0C80-\u0CFF]/.test(transcript)) {
              detectedLanguage = 'kn';
            } else if (/[\u0900-\u097F]/.test(transcript)) {
              detectedLanguage = 'hi';
            } else if (
              parsed.detectedLanguage === 'kn' ||
              parsed.detectedLanguage === 'hi' ||
              parsed.detectedLanguage === 'en'
            ) {
              detectedLanguage = parsed.detectedLanguage;
            }
            verified = true;
            break;
          } catch (err) {
            lastVerifyError = err;
          }
        }

        if (!verified) {
          if (transcript.length > 0) {
            const lower = transcript.toLowerCase();
            if (/\b(rakta|benki|usiru|haavu|apaghata|sahaya|kannada|nanna|nanage|tumba|maadi|novu)\b/.test(lower)) {
              detectedLanguage = 'kn';
            } else if (/\b(khoon|beh raha|saans|saamp|behosh|madad|hindi|mere|meri)\b/.test(lower)) {
              detectedLanguage = 'hi';
            } else {
              detectedLanguage = 'en';
            }
          } else if (lastVerifyError) {
            throw lastVerifyError;
          }
        }
      }

      res.json({
        transcript,
        detectedLanguage,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Audio transcription failed';
      res.status(502).json({ error: message, code: 'GEMINI_TRANSCRIBE_ERROR' });
    }
  });

  app.get('/api/location/geocode', async (req: Request, res: Response) => {
    const query = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 160) : '';
    const lang: 'en' | 'kn' | 'hi' =
      req.query.lang === 'kn' || req.query.lang === 'hi' ? req.query.lang : 'en';
    if (!query) {
      res.status(400).json({ error: 'Location search query is required.' });
      return;
    }

    try {
      const url = new URL('https://nominatim.openstreetmap.org/search');
      url.searchParams.set('q', query);
      url.searchParams.set('format', 'json');
      url.searchParams.set('countrycodes', 'in');
      url.searchParams.set('accept-language', `${lang},en`);
      url.searchParams.set('limit', '5');

      const upstream = await fetch(url.toString(), {
        headers: {
          'User-Agent': 'PranaVoice-Emergency-Hackathon-Prototype/1.0',
          'Accept-Language': `${lang},en`,
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(8000),
      });

      if (!upstream.ok) {
        res.status(502).json({ error: 'Geocoding directory unavailable.' });
        return;
      }

      const data = (await upstream.json()) as Array<{
        lat: string;
        lon: string;
        display_name: string;
      }>;

      let results = data.map((item) => ({
        lat: Number.parseFloat(item.lat),
        lng: Number.parseFloat(item.lon),
        label: item.display_name,
      }));

      if (lang !== 'en' && results.length > 0) {
        const localized = await localizePlaceEntries(
          results.map((r) => ({ name: r.label, address: '' })),
          lang,
        );
        results = results.map((r, i) => ({
          ...r,
          label: localized[i]?.name || r.label,
        }));
      }

      res.json({ results });
    } catch {
      res.status(502).json({ error: 'Could not look up that location online.' });
    }
  });

  app.get('/api/hospitals/nearby', async (req: Request, res: Response) => {
    const lat = Number.parseFloat(String(req.query.lat ?? ''));
    const lng = Number.parseFloat(String(req.query.lng ?? ''));
    const lang: 'en' | 'kn' | 'hi' =
      req.query.lang === 'kn' || req.query.lang === 'hi' ? req.query.lang : 'en';
    const requestedRadius = Number.parseInt(String(req.query.radius ?? '8000'), 10);
    const radiusMeters = Number.isFinite(requestedRadius)
      ? Math.min(Math.max(requestedRadius, 1000), 25000)
      : 8000;

    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      res.status(400).json({ error: 'Valid latitude and longitude coordinates are required.' });
      return;
    }

    const applyLocalization = async <T extends { name: string; address: string }>(
      items: T[],
    ): Promise<T[]> => {
      if (lang === 'en' || items.length === 0) return items;
      const localized = await localizePlaceEntries(
        items.map((h) => ({ name: h.name, address: h.address })),
        lang,
      );
      return items.map((h, i) => ({
        ...h,
        name: localized[i]?.name || h.name,
        address: localized[i]?.address || h.address,
      }));
    };

    const googleMapsKey = process.env.GOOGLE_MAPS_API_KEY;
    if (googleMapsKey) {
      try {
        const placesRes = await fetch('https://places.googleapis.com/v1/places:searchNearby', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': googleMapsKey,
            'X-Goog-FieldMask':
              'places.id,places.displayName,places.formattedAddress,places.location,places.nationalPhoneNumber',
          },
          body: JSON.stringify({
            includedTypes: ['hospital'],
            maxResultCount: 12,
            rankPreference: 'DISTANCE',
            languageCode: lang,
            locationRestriction: {
              circle: {
                center: { latitude: lat, longitude: lng },
                radius: radiusMeters,
              },
            },
          }),
          signal: AbortSignal.timeout(9000),
        });

        if (placesRes.ok) {
          const placesJson = (await placesRes.json()) as {
            places?: Array<{
              id?: string;
              displayName?: { text?: string };
              formattedAddress?: string;
              location?: { latitude?: number; longitude?: number };
              nationalPhoneNumber?: string;
            }>;
          };

          const rawHospitals = (placesJson.places || [])
            .filter((p) => p.location?.latitude != null && p.location?.longitude != null)
            .map((p, idx) => {
              const pLat = p.location!.latitude!;
              const pLng = p.location!.longitude!;
              return {
                id: p.id || `gp_${idx}`,
                name: p.displayName?.text || 'Hospital',
                address: p.formattedAddress || 'Address not listed in Google Places',
                distanceKm: haversineKm(lat, lng, pLat, pLng),
                phone: p.nationalPhoneNumber || null,
                lat: pLat,
                lng: pLng,
                source: 'google_places' as const,
                mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${pLat},${pLng}`,
              };
            })
            .sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));

          const hospitals = await applyLocalization(rawHospitals);

          res.json({
            provider: 'google_places',
            hospitals,
          });
          return;
        }
      } catch {
        // Fall through cleanly to OpenStreetMap Overpass directory
      }
    }

    // OpenStreetMap Overpass API (with mirror + Nominatim OSM bounded search fallback)
    const query = `[out:json][timeout:6];
nwr["amenity"="hospital"](around:${radiusMeters},${lat},${lng});
out center 20;`;

    const overpassMirrors = [
      'https://overpass-api.de/api/interpreter',
      'https://overpass.kumi.systems/api/interpreter',
    ];

    for (const mirrorUrl of overpassMirrors) {
      try {
        const overpassRes = await fetch(mirrorUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
            'User-Agent': 'PranaVoice-Emergency-Hackathon-Prototype/1.0',
          },
          body: `data=${encodeURIComponent(query)}`,
          signal: AbortSignal.timeout(7000),
        });

        if (!overpassRes.ok) continue;

        const overpassData = (await overpassRes.json()) as {
          elements?: Array<{
            id: number;
            type: string;
            lat?: number;
            lon?: number;
            center?: { lat: number; lon: number };
            tags?: Record<string, string>;
          }>;
        };

        const seen = new Set<string>();
        const rawHospitals = (overpassData.elements || [])
          .map((el) => {
            const pLat = el.lat ?? el.center?.lat;
            const pLng = el.lon ?? el.center?.lon;
            const tags = el.tags || {};
            const name =
              (lang !== 'en' ? tags[`name:${lang}`] : undefined) || tags.name || tags['name:en'] || '';
            if (pLat == null || pLng == null || !name) return null;
            const dedupKey = `${name.toLowerCase()}_${pLat.toFixed(3)}_${pLng.toFixed(3)}`;
            if (seen.has(dedupKey)) return null;
            seen.add(dedupKey);

            const addrParts = [
              tags['addr:housenumber'],
              (lang !== 'en' ? tags[`addr:street:${lang}`] : undefined) || tags['addr:street'],
              tags['addr:suburb'] || tags['addr:neighbourhood'],
              (lang !== 'en' ? tags[`addr:city:${lang}`] : undefined) || tags['addr:city'] || tags['addr:district'],
              tags['addr:postcode'],
            ].filter(Boolean);

            const address =
              addrParts.length > 0
                ? addrParts.join(', ')
                : tags['addr:full'] || `Coordinates: ${pLat.toFixed(4)}, ${pLng.toFixed(4)}`;

            const phone = tags.phone || tags['contact:phone'] || tags['emergency:phone'] || null;

            return {
              id: `osm_${el.type}_${el.id}`,
              name,
              address,
              distanceKm: haversineKm(lat, lng, pLat, pLng),
              phone,
              lat: pLat,
              lng: pLng,
              source: 'openstreetmap' as const,
              mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${pLat},${pLng}`,
            };
          })
          .filter((h): h is NonNullable<typeof h> => h !== null)
          .sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999))
          .slice(0, 15);

        const hospitals = await applyLocalization(rawHospitals);

        res.json({
          provider: 'openstreetmap',
          hospitals,
        });
        return;
      } catch {
        // Try next Overpass mirror or Nominatim bounded search
      }
    }

    // Secondary OpenStreetMap fallback via Nominatim bounded hospital search
    try {
      const dLat = radiusMeters / 111320;
      const cosLat = Math.max(Math.cos((lat * Math.PI) / 180), 0.1);
      const dLng = radiusMeters / (111320 * cosLat);
      const nomUrl = new URL('https://nominatim.openstreetmap.org/search');
      nomUrl.searchParams.set('q', 'hospital');
      nomUrl.searchParams.set('format', 'json');
      nomUrl.searchParams.set('extratags', '1');
      nomUrl.searchParams.set('accept-language', `${lang},en`);
      nomUrl.searchParams.set('limit', '15');
      nomUrl.searchParams.set('bounded', '1');
      nomUrl.searchParams.set(
        'viewbox',
        `${(lng - dLng).toFixed(5)},${(lat + dLat).toFixed(5)},${(lng + dLng).toFixed(5)},${(lat - dLat).toFixed(5)}`,
      );

      const nomRes = await fetch(nomUrl.toString(), {
        headers: {
          'User-Agent': 'PranaVoice-Emergency-Hackathon-Prototype/1.0',
          'Accept-Language': `${lang},en`,
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(7000),
      });

      if (nomRes.ok) {
        const nomData = (await nomRes.json()) as Array<{
          place_id: number;
          lat: string;
          lon: string;
          display_name: string;
          name?: string;
          extratags?: Record<string, string>;
        }>;

        const seen = new Set<string>();
        const rawHospitals = nomData
          .map((item) => {
            const pLat = Number.parseFloat(item.lat);
            const pLng = Number.parseFloat(item.lon);
            if (!Number.isFinite(pLat) || !Number.isFinite(pLng)) return null;
            const rawName = item.name || item.display_name.split(',')[0]?.trim() || 'Hospital';
            const dedupKey = `${rawName.toLowerCase()}_${pLat.toFixed(3)}_${pLng.toFixed(3)}`;
            if (seen.has(dedupKey)) return null;
            seen.add(dedupKey);
            const tags = item.extratags || {};
            const phone = tags.phone || tags['contact:phone'] || tags['emergency:phone'] || null;
            return {
              id: `osm_nom_${item.place_id}`,
              name: rawName,
              address: item.display_name,
              distanceKm: haversineKm(lat, lng, pLat, pLng),
              phone,
              lat: pLat,
              lng: pLng,
              source: 'openstreetmap' as const,
              mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${pLat},${pLng}`,
            };
          })
          .filter((h): h is NonNullable<typeof h> => h !== null)
          .sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));

        const hospitals = await applyLocalization(rawHospitals);

        res.json({
          provider: 'openstreetmap',
          hospitals,
        });
        return;
      }
    } catch {
      // Fall through to honest 502 error
    }

    res.status(502).json({
      error: 'Unable to reach the hospital directory. Please check your connection or dial 108 / 112.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`PranaVoice server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
