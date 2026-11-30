import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import { execFile } from 'child_process';
import fs from 'fs/promises';
import http from 'http';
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

function haversineKmExact(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function roundDistanceKm(km: number): number {
  return Math.round(km * 100) / 100;
}

const EXCLUDED_SUBFACILITY_RE =
  /\b(parking|car\s*park|bike\s*stand|bus\s*stop|bus\s*stand|metro\s*station|railway\s*station|entrance|exit\s*gate|main\s*gate|security\s*gate|canteen|cafeteria|hostel|mess|atm|petrol|fuel|temple|church|mosque|school|chemist|medical\s*store|pharmacy\s*only|blood\s*bank\s*office|veterinary|animal\s*hospital|pet\s*clinic|dental\s*clinic|dental\s*care|diagnostics?|diagnostic\s*lab|pathology|scan\s*cent(?:er|re)|optical|optician|hydrotherapy|wellness|spa|salon|gym)\b/i;

const HOSPITAL_NAME_RE =
  /\b(hospitals?|medical\s*college|medical\s*sciences|health\s*city|nursing\s*home|trauma|cardiac|heart\s*institute|eye\s*hospital|maternity|children'?s\s*hospital|multispecial\w*|multi\s*special\w*|super\s*special\w*|general\s*hospital|government\s*hospital|taluk\s*hospital|district\s*hospital|ayurveda\s*hospital|esi\w*\s*hospital|phc|chc|health\s*centre|health\s*center|infirmary|medical\s*centre|medical\s*center|apollo|manipal|fortis|narayana\s*health|aster|sakra|cloudnine|rainbow\s*children|nimhans|kidwai|jayadeva|hcg|columbia\s*asia|kauvery|vikram|sparsh)\b/i;

const CLINIC_NAME_RE = /\b(clinics?|polyclinics?|dispensary|ent\s*centre|emergency\s*ward|surgery\s*center|surgical)\b/i;

function isExcludedFacilityName(name: string): boolean {
  if (!name.trim()) return true;
  if (/\b(veterinary|animal\s*hospital|pet\s*clinic|dental|hydrotherapy|wellness|spa|parking|bus\s*stop|gate)\b/i.test(name)) {
    return true;
  }
  if (
    /\b(diagnostics?|pathology|scan\s*cent(?:er|re)|optical|optician)\b/i.test(name) &&
    !/\bhospitals?\b/i.test(name)
  ) {
    return true;
  }
  if (EXCLUDED_SUBFACILITY_RE.test(name) && !/\bhospital\b/i.test(name.replace(EXCLUDED_SUBFACILITY_RE, ''))) {
    return true;
  }
  return false;
}

function classifyFacilityType(
  tags: Record<string, string> | undefined,
  name: string,
  osmType?: string,
): 'hospital' | 'clinic' {
  const amenity = tags?.amenity?.toLowerCase();
  const healthcare = tags?.healthcare?.toLowerCase();
  const typeLower = osmType?.toLowerCase();
  if (
    amenity === 'hospital' ||
    healthcare === 'hospital' ||
    typeLower === 'hospital' ||
    HOSPITAL_NAME_RE.test(name)
  ) {
    return 'hospital';
  }
  if (amenity === 'clinic' || healthcare === 'clinic' || typeLower === 'clinic' || typeLower === 'doctors' || CLINIC_NAME_RE.test(name)) {
    return 'clinic';
  }
  return 'hospital';
}

interface HospitalResponseItem {
  id: string;
  name: string;
  address: string;
  distanceKm: number | null;
  phone: string | null;
  lat: number;
  lng: number;
  source: 'google_places' | 'openstreetmap';
  facilityType: 'hospital' | 'clinic';
  mapsUrl: string;
}

const HOSPITAL_RESULTS_CACHE = new Map<
  string,
  { expiresAt: number; payload: { provider: 'google_places' | 'openstreetmap'; hospitals: HospitalResponseItem[] } }
>();

function isConfiguredGeminiKey(apiKey: string | undefined): apiKey is string {
  const trimmed = apiKey?.trim();
  return Boolean(
    trimmed &&
      trimmed !== 'MY_GEMINI_API_KEY' &&
      trimmed !== 'your_gemini_api_key_here',
  );
}

function isConfiguredMapsKey(apiKey: string | undefined): apiKey is string {
  const trimmed = apiKey?.trim();
  return Boolean(
    trimmed &&
      trimmed !== 'MY_GOOGLE_MAPS_API_KEY' &&
      trimmed !== 'your_google_maps_api_key_here',
  );
}

function getGeminiClient(apiVersion?: string): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!isConfiguredGeminiKey(apiKey)) return null;
  return new GoogleGenAI({
    apiKey: apiKey.trim(),
    ...(apiVersion ? { apiVersion } : {}),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function parseRequestedLanguage(req: Request): 'en' | 'kn' | 'hi' {
  const raw = String(req.query.lang ?? req.query.language ?? '').trim().toLowerCase();
  if (raw === 'kn' || raw.startsWith('kn-')) return 'kn';
  if (raw === 'hi' || raw.startsWith('hi-')) return 'hi';
  if (raw === 'en' || raw.startsWith('en-')) return 'en';
  const acceptLang = String(req.headers['accept-language'] ?? '').toLowerCase();
  if (acceptLang.startsWith('kn')) return 'kn';
  if (acceptLang.startsWith('hi')) return 'hi';
  return 'en';
}

function applyOfflinePlaceFallback(
  text: string,
  lang: 'kn' | 'hi',
): string {
  if (!text) return text;
  if (lang === 'kn') {
    return text
      .replace(/\bCoordinates:/gi, 'ನಿರ್ದೇಶಾಂಕಗಳು:')
      .replace(/\bSuper\s+Speciality\s+Hospital\b/gi, 'ಸೂಪರ್ ಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆ')
      .replace(/\bMulti\s*Speciality\s+Hospital\b/gi, 'ಮಲ್ಟಿಸ್ಪೆಷಾಲಿಟಿ ಆಸ್ಪತ್ರೆ')
      .replace(/\bGeneral\s+Hospital\b/gi, 'ಸಾಮಾನ್ಯ ಆಸ್ಪತ್ರೆ')
      .replace(/\bGovernment\s+Hospital\b/gi, 'ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ')
      .replace(/\bMedical\s+College\b/gi, 'ವೈದ್ಯಕೀಯ ಕಾಲೇಜು')
      .replace(/\bMedical\s+Cent(?:er|re)\b/gi, 'ವೈದ್ಯಕೀಯ ಕೇಂದ್ರ')
      .replace(/\bNursing\s+Home\b/gi, 'ನರ್ಸಿಂಗ್ ಹೋಮ್')
      .replace(/\bEye\s+Hospital\b/gi, 'ಕಣ್ಣಿನ ಆಸ್ಪತ್ರೆ')
      .replace(/\bHospital\b/gi, 'ಆಸ್ಪತ್ರೆ')
      .replace(/\bClinic\b/gi, 'ಚಿಕಿತ್ಸಾಲಯ')
      .replace(/\bMain\s+Road\b/gi, 'ಮುಖ್ಯ ರಸ್ತೆ')
      .replace(/\bCross\s+Road\b/gi, 'ಕ್ರಾಸ್ ರಸ್ತೆ')
      .replace(/\bRoad\b/gi, 'ರಸ್ತೆ')
      .replace(/\bNagar\b/gi, 'ನಗರ')
      .replace(/\bBengaluru\b|\bBangalore\b/gi, 'ಬೆಂಗಳೂರು')
      .replace(/\bMysuru\b|\bMysore\b/gi, 'ಮೈಸೂರು')
      .replace(/\bKarnataka\b/gi, 'ಕರ್ನಾಟಕ')
      .replace(/\bIndia\b/gi, 'ಭಾರತ');
  }
  return text
    .replace(/\bCoordinates:/gi, 'निर्देशांक:')
    .replace(/\bSuper\s+Speciality\s+Hospital\b/gi, 'सुपर स्पेशलिटी अस्पताल')
    .replace(/\bMulti\s*Speciality\s+Hospital\b/gi, 'मल्टीस्पेशलिटी अस्पताल')
    .replace(/\bGeneral\s+Hospital\b/gi, 'सामान्य अस्पताल')
    .replace(/\bGovernment\s+Hospital\b/gi, 'सरकारी अस्पताल')
    .replace(/\bMedical\s+College\b/gi, 'मेडिकल कॉलेज')
    .replace(/\bMedical\s+Cent(?:er|re)\b/gi, 'मेडिकल सेंटर')
    .replace(/\bNursing\s+Home\b/gi, 'नर्सिंग होम')
    .replace(/\bEye\s+Hospital\b/gi, 'नेत्र अस्पताल')
    .replace(/\bHospital\b/gi, 'अस्पताल')
    .replace(/\bClinic\b/gi, 'क्लिनिक')
    .replace(/\bMain\s+Road\b/gi, 'मुख्य मार्ग')
    .replace(/\bCross\s+Road\b/gi, 'क्रॉस रोड')
    .replace(/\bRoad\b/gi, 'रोड')
    .replace(/\bNagar\b/gi, 'नगर')
    .replace(/\bBengaluru\b|\bBangalore\b/gi, 'बेंगलुरु')
    .replace(/\bMysuru\b|\bMysore\b/gi, 'मैसूरु')
    .replace(/\bKarnataka\b/gi, 'कर्नाटक')
    .replace(/\bIndia\b/gi, 'भारत');
}

const PLACE_LOCALIZATION_CACHE = new Map<string, Array<{ name: string; address: string }>>();

async function localizePlaceEntries(
  entries: Array<{ name: string; address: string }>,
  lang: 'en' | 'kn' | 'hi',
): Promise<Array<{ name: string; address: string }>> {
  if (lang === 'en' || entries.length === 0) return entries;

  const targetRegex = lang === 'kn' ? /[\u0C80-\u0CFF]/ : /[\u0900-\u097F]/;
  const hasLatinWords = (s: string) => /[A-Za-z]{2,}/.test(s);
  const allAlreadyLocalized = entries.every(
    (e) =>
      (!e.name || (targetRegex.test(e.name) && !hasLatinWords(e.name))) &&
      (!e.address || (targetRegex.test(e.address) && !hasLatinWords(e.address))),
  );
  if (allAlreadyLocalized) return entries;

  const cacheKey = `${lang}:${entries.map((e) => `${e.name}|${e.address}`).join('||')}`;
  const cached = PLACE_LOCALIZATION_CACHE.get(cacheKey);
  if (cached && cached.length === entries.length) return cached;

  const fallbackEntries = entries.map((e) => ({
    name: applyOfflinePlaceFallback(e.name, lang),
    address: applyOfflinePlaceFallback(e.address, lang),
  }));

  const ai = getGeminiClient();
  if (!ai) return fallbackEntries;

  const langName = lang === 'kn' ? 'Kannada (ಕನ್ನಡ)' : 'Hindi (हिन्दी)';
  const models = ['gemini-3.1-flash-lite', 'gemini-4-hydrogen'] as const;

  for (const modelName of models) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: `Convert these Indian hospital/clinic names and street addresses into natural ${langName} script so local residents can read them easily.
Rules:
- Keep output array the EXACT same length (${entries.length}) and order as the input array.
- Transliterate proper names phonetically into ${langName} script (e.g., Apollo -> ಅಪೋಲೋ / अपोलो, St. Martha's -> ಸೇಂಟ್ ಮಾರ್ಥಾಸ್ / सेंट मार्थाज़, Sreeniwasa -> ಶ್ರೀನಿವಾಸ / श्रीनिवासा, Bengaluru -> ಬೆಂಗಳೂರು / बेंगलुरु).
- NEVER change the meaning of medical facility words: "Hospital" MUST become "ಆಸ್ಪತ್ರೆ" (Kannada) or "अस्पताल" (Hindi); "Clinic" MUST become "ಚಿಕಿತ್ಸಾಲಯ" or "ಕ್ಲಿನಿಕ್" (Kannada) or "क्लिनिक" (Hindi); "Nursing Home" MUST become "ನರ್ಸಿಂಗ್ ಹೋಮ್" (Kannada) or "नर्सिंग होम" (Hindi). Never output "ದೇವಸ್ಥಾನ" or "मंदिर".
- Translate generic address terms naturally (Road -> ರಸ್ತೆ / रोड, Main Road -> ಮುಖ್ಯ ರಸ್ತೆ / मुख्य मार्ग, Cross -> ಕ್ರಾಸ್ / क्रॉस, Nagar -> ನಗರ / नगर, Coordinates: -> ನಿರ್ದೇಶಾಂಕಗಳು: / निर्देशांक:, India -> ಭಾರತ / भारत).
- Preserve digits and pin codes unchanged.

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
        const result = entries.map((orig, i) => {
          const nextName =
            typeof parsed[i]?.name === 'string' && parsed[i].name!.trim()
              ? parsed[i].name!.trim()
              : fallbackEntries[i].name;
          const safeName =
            /\bhospital\b/i.test(orig.name) && /(ದೇವಸ್ಥಾನ|मंदिर)/.test(nextName)
              ? fallbackEntries[i].name
              : nextName;
          return {
            name: safeName,
            address:
              typeof parsed[i]?.address === 'string' && parsed[i].address!.trim()
                ? parsed[i].address!.trim()
                : fallbackEntries[i].address,
          };
        });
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

  return fallbackEntries;
}

function parseHostname(rawUrlOrHost: string | undefined): string | null {
  if (!rawUrlOrHost) return null;
  const trimmed = rawUrlOrHost.trim();
  if (!trimmed) return null;
  try {
    if (trimmed.includes('://')) {
      return new URL(trimmed).host.toLowerCase();
    }
    return trimmed.split(',')[0].trim().toLowerCase();
  } catch {
    return null;
  }
}

function getAllowedApiHosts(req: Request): Set<string> {
  const hosts = new Set<string>();
  const forwardedHost = parseHostname(
    typeof req.headers['x-forwarded-host'] === 'string'
      ? req.headers['x-forwarded-host']
      : undefined,
  );
  const directHost = parseHostname(req.headers.host);
  const appUrlHost = parseHostname(process.env.APP_URL);
  if (forwardedHost) hosts.add(forwardedHost);
  if (directHost) hosts.add(directHost);
  if (appUrlHost) hosts.add(appUrlHost);
  return hosts;
}

function createRateLimiter(maxRequests: number, windowMs: number) {
  const buckets = new Map<string, { count: number; resetAt: number }>();
  const MAX_BUCKETS = 5000;

  return (req: Request, res: Response, next: () => void) => {
    const now = Date.now();
    if (buckets.size >= MAX_BUCKETS) {
      for (const [k, v] of buckets) {
        if (v.resetAt <= now) buckets.delete(k);
      }
      if (buckets.size >= MAX_BUCKETS) {
        const oldest = buckets.keys().next().value;
        if (oldest) buckets.delete(oldest);
      }
    }

    const clientIp = (req.ip || req.socket.remoteAddress || 'unknown').slice(0, 128);
    const key = `${req.path}:${clientIp}`;
    const current = buckets.get(key);

    if (!current || current.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      res.setHeader('X-RateLimit-Limit', String(maxRequests));
      res.setHeader('X-RateLimit-Remaining', String(maxRequests - 1));
      next();
      return;
    }

    if (current.count >= maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        error: 'Too many requests. Please wait a moment and try again.',
        code: 'RATE_LIMITED',
      });
      return;
    }

    current.count += 1;
    res.setHeader('X-RateLimit-Limit', String(maxRequests));
    res.setHeader('X-RateLimit-Remaining', String(Math.max(0, maxRequests - current.count)));
    next();
  };
}

function enforceSameOriginApi(req: Request, res: Response, next: () => void) {
  if (req.path === '/health') {
    next();
    return;
  }

  const fetchSite = String(req.headers['sec-fetch-site'] || '').toLowerCase();
  if (fetchSite === 'cross-site') {
    res.status(403).json({
      error: 'Cross-site API access is not permitted.',
      code: 'FORBIDDEN_ORIGIN',
    });
    return;
  }

  const allowedHosts = getAllowedApiHosts(req);
  const originHost = parseHostname(
    typeof req.headers.origin === 'string' ? req.headers.origin : undefined,
  );
  if (originHost && !allowedHosts.has(originHost)) {
    res.status(403).json({
      error: 'Cross-origin API access is not permitted.',
      code: 'FORBIDDEN_ORIGIN',
    });
    return;
  }

  const refererHost = parseHostname(
    typeof req.headers.referer === 'string' ? req.headers.referer : undefined,
  );
  if (!originHost && refererHost && !allowedHosts.has(refererHost)) {
    res.status(403).json({
      error: 'Cross-origin API access is not permitted.',
      code: 'FORBIDDEN_ORIGIN',
    });
    return;
  }

  if (
    req.method === 'POST' &&
    !originHost &&
    !refererHost &&
    req.headers['x-requested-with'] !== 'PranaVoice'
  ) {
    res.status(403).json({
      error: 'Direct unverified POST requests are not permitted.',
      code: 'FORBIDDEN_CLIENT',
    });
    return;
  }

  next();
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use((_req: Request, res: Response, next: () => void) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });
  app.use(express.json({ limit: '8mb' }));

  const aiRateLimiter = createRateLimiter(25, 60_000);
  const mapsRateLimiter = createRateLimiter(40, 60_000);
  const healthRateLimiter = createRateLimiter(60, 60_000);

  app.use('/api', enforceSameOriginApi);
  app.use('/api/ai', aiRateLimiter);
  app.use('/api/voice', aiRateLimiter);
  app.use('/api/location', mapsRateLimiter);
  app.use('/api/hospitals', mapsRateLimiter);

  app.get('/api/health', healthRateLimiter, (_req: Request, res: Response) => {
    const geminiConfigured = isConfiguredGeminiKey(process.env.GEMINI_API_KEY);
    const googlePlacesConfigured = isConfiguredMapsKey(process.env.GOOGLE_MAPS_API_KEY);
    res.json({
      ok: true,
      geminiConfigured,
      geminiVoiceConfigured: geminiConfigured,
      googlePlacesConfigured,
      hospitalDirectoryFallback: 'openstreetmap_overpass',
    });
  });

  app.post('/api/ai/classify', async (req: Request, res: Response) => {
    const body =
      req.body && typeof req.body === 'object' && !Array.isArray(req.body)
        ? (req.body as { transcript?: unknown; language?: unknown })
        : {};
    const transcript = typeof body.transcript === 'string' ? body.transcript.trim().slice(0, 1000) : '';
    const language = body.language === 'kn' || body.language === 'hi' ? body.language : 'en';

    if (!transcript) {
      res.status(400).json({ error: 'Transcript text is required.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key not set on the server.',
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
8. NON-EMERGENCY & OFF-TOPIC INPUTS: If the user input is completely unrelated to medical health, injuries, first-aid, or emergencies (e.g. celebrity names like "Thalapathy Vijay", actors, movies, songs, weather, chit-chat, greetings, sports, jokes):
   - Set protocolId to "unclear_emergency".
   - Set isNonEmergency to true.
   - Set needsClarification to true.
   - Set confidence to "low".
   - In clarifyingQuestion, write a polite, gentle message in the detected language explaining that PranaVoice is an emergency first-aid assistant and prompting them to describe a medical emergency or tap an emergency card (e.g. "“Thalapathy Vijay” does not appear to be a medical emergency. PranaVoice is an emergency first-aid assistant. If someone needs urgent help, please describe the condition or tap a category below.").
9. Do NOT include treatment steps in clarifyingQuestion or safetyNote.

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
                isNonEmergency: {
                  type: Type.BOOLEAN,
                  description: 'True if the user input is not a medical emergency or health situation (e.g. celebrity names, movies, weather, chit-chat).',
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
          isNonEmergency: Boolean(parsed.isNonEmergency),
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

    console.error('Gemini classification upstream error:', lastErrorMessage);
    res.status(502).json({
      error: 'Online AI classification temporarily unavailable.',
      code: 'GEMINI_UPSTREAM_ERROR',
    });
  });

  function splitTtsChunks(input: string, maxLen = 175): string[] {
    const clean = input.replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];

    const sentences = clean.split(/(?<=[।.!?:\n])\s+/);
    const chunks: string[] = [];
    let current = '';

    const pushChunk = (part: string) => {
      const trimmed = part.trim();
      if (!trimmed) return;
      if (trimmed.length <= maxLen) {
        chunks.push(trimmed);
        return;
      }
      const words = trimmed.split(/\s+/);
      let line = '';
      for (const word of words) {
        if (!line) {
          if (word.length <= maxLen) {
            line = word;
          } else {
            for (let i = 0; i < word.length; i += maxLen) {
              chunks.push(word.slice(i, i + maxLen));
            }
          }
        } else if (line.length + 1 + word.length <= maxLen) {
          line += ` ${word}`;
        } else {
          chunks.push(line);
          line = word;
        }
      }
      if (line) chunks.push(line);
    };

    for (const sentence of sentences) {
      if (!current) {
        if (sentence.length <= maxLen) {
          current = sentence;
        } else {
          pushChunk(sentence);
        }
      } else if (current.length + 1 + sentence.length <= maxLen) {
        current += ` ${sentence}`;
      } else {
        chunks.push(current);
        if (sentence.length <= maxLen) {
          current = sentence;
        } else {
          current = '';
          pushChunk(sentence);
        }
      }
    }
    if (current) chunks.push(current);
    return chunks;
  }

  async function synthesizeFallbackSpeech(
    text: string,
    language: 'en' | 'kn' | 'hi',
  ): Promise<{ audioBase64: string; mimeType: string } | null> {
    const chunks = splitTtsChunks(text, 175);
    if (chunks.length === 0) return null;

    const buffers: Buffer[] = [];
    for (const chunk of chunks) {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(language)}&q=${encodeURIComponent(chunk)}`;
      const upstream = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
          Referer: 'https://translate.google.com/',
        },
        signal: AbortSignal.timeout(6000),
      });
      if (!upstream.ok) {
        throw new Error(`Fallback TTS upstream HTTP ${upstream.status}`);
      }
      const arr = await upstream.arrayBuffer();
      if (arr.byteLength > 0) {
        buffers.push(Buffer.from(arr));
      }
    }

    if (buffers.length === 0) return null;
    if (buffers.length === 1) {
      return {
        audioBase64: buffers[0].toString('base64'),
        mimeType: 'audio/mpeg',
      };
    }

    const id = `pv_tts_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const tmpFiles: string[] = [];
    const listPath = path.join(os.tmpdir(), `${id}_list.txt`);
    const outPath = path.join(os.tmpdir(), `${id}_out.mp3`);
    try {
      for (let i = 0; i < buffers.length; i += 1) {
        const p = path.join(os.tmpdir(), `${id}_${i}.mp3`);
        await fs.writeFile(p, buffers[i]);
        tmpFiles.push(p);
      }
      await fs.writeFile(listPath, tmpFiles.map((f) => `file '${f}'`).join('\n'));
      await execFileAsync(
        'ffmpeg',
        ['-y', '-f', 'concat', '-safe', '0', '-i', listPath, '-c', 'copy', outPath],
        { timeout: 6000 },
      );
      const joined = await fs.readFile(outPath);
      if (joined.length > 0) {
        return {
          audioBase64: joined.toString('base64'),
          mimeType: 'audio/mpeg',
        };
      }
    } catch {
      return {
        audioBase64: Buffer.concat(buffers).toString('base64'),
        mimeType: 'audio/mpeg',
      };
    } finally {
      for (const f of [...tmpFiles, listPath, outPath]) {
        await fs.unlink(f).catch(() => {});
      }
    }
    return null;
  }

  app.post('/api/voice/tts', async (req: Request, res: Response) => {
    const body =
      req.body && typeof req.body === 'object' && !Array.isArray(req.body)
        ? (req.body as { text?: unknown; language?: unknown })
        : {};
    const text = typeof body.text === 'string' ? body.text.trim().slice(0, 1200) : '';
    const language = body.language === 'kn' || body.language === 'hi' ? body.language : 'en';

    if (!text) {
      res.status(400).json({ error: 'Text is required for speech synthesis.' });
      return;
    }

    const ai = getGeminiClient('v1beta');
    const styleByLang: Record<'en' | 'kn' | 'hi', string> = {
      en: 'Calm, clear, steady, reassuring medical first-aid assistant speaking in clear Indian English.',
      kn: 'Calm, clear, steady, reassuring medical first-aid assistant speaking naturally in clear Kannada (ಕನ್ನಡ).',
      hi: 'Calm, clear, steady, reassuring medical first-aid assistant speaking naturally in clear Hindi (हिन्दी).',
    };

    const ttsModels = ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts'] as const;
    let lastTtsError = 'TTS generation failed';

    if (ai) {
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
    }

    try {
      const fallback = await synthesizeFallbackSpeech(text, language);
      if (fallback) {
        res.json({
          audioBase64: fallback.audioBase64,
          mimeType: fallback.mimeType,
          language,
        });
        return;
      }
    } catch (fallbackErr) {
      lastTtsError =
        fallbackErr instanceof Error ? fallbackErr.message : lastTtsError;
    }

    console.error('TTS synthesis error:', lastTtsError);
    res.status(502).json({
      error: 'Speech synthesis service temporarily unavailable.',
      code: 'TTS_UNAVAILABLE',
    });
  });

  app.post('/api/voice/transcribe', async (req: Request, res: Response) => {
    const body =
      req.body && typeof req.body === 'object' && !Array.isArray(req.body)
        ? (req.body as {
            audioBase64?: unknown;
            mimeType?: unknown;
            preferredLanguage?: unknown;
          })
        : {};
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
        error: 'Gemini API key not set on the server.',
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
      console.error('Gemini transcription upstream error:', message);
      res.status(502).json({
        error: 'Audio transcription service temporarily unavailable.',
        code: 'GEMINI_TRANSCRIBE_ERROR',
      });
    }
  });

  app.get('/api/location/geocode', async (req: Request, res: Response) => {
    const query = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 160) : '';
    const lang = parseRequestedLanguage(req);
    if (!query) {
      res.status(400).json({ error: 'Location search query is required.' });
      return;
    }

    try {
      const url = new URL('https://nominatim.openstreetmap.org/search');
      url.searchParams.set('q', query);
      url.searchParams.set('format', 'json');
      url.searchParams.set('addressdetails', '1');
      url.searchParams.set('countrycodes', 'in');
      url.searchParams.set('accept-language', `${lang},en`);
      url.searchParams.set('limit', '6');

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
        name?: string;
        address?: Record<string, string>;
      }>;

      const seenCoords = new Set<string>();
      let results = data
        .map((item) => {
          const parsedLat = Number.parseFloat(item.lat);
          const parsedLng = Number.parseFloat(item.lon);
          if (!Number.isFinite(parsedLat) || !Number.isFinite(parsedLng)) return null;
          const key = `${parsedLat.toFixed(3)}_${parsedLng.toFixed(3)}`;
          if (seenCoords.has(key)) return null;
          seenCoords.add(key);

          const addr = item.address || {};
          const conciseParts = [
            item.name || addr.road || addr.neighbourhood || addr.suburb,
            addr.suburb || addr.city_district || addr.town || addr.city || addr.village,
            addr.city || addr.state_district || addr.state,
            addr.postcode,
          ].filter((part, index, arr): part is string => Boolean(part) && arr.indexOf(part) === index);

          const label =
            conciseParts.length >= 2
              ? conciseParts.join(', ')
              : item.display_name.split(',').slice(0, 4).join(',').trim();

          return {
            lat: parsedLat,
            lng: parsedLng,
            label,
          };
        })
        .filter((item): item is { lat: number; lng: number; label: string } => item !== null)
        .slice(0, 5);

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

  app.get('/api/location/reverse', async (req: Request, res: Response) => {
    const lat = Number.parseFloat(String(req.query.lat ?? ''));
    const lng = Number.parseFloat(String(req.query.lng ?? ''));
    const lang = parseRequestedLanguage(req);

    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      res.status(400).json({ error: 'Valid coordinates are required.' });
      return;
    }

    try {
      const url = new URL('https://nominatim.openstreetmap.org/reverse');
      url.searchParams.set('lat', String(lat));
      url.searchParams.set('lon', String(lng));
      url.searchParams.set('format', 'json');
      url.searchParams.set('addressdetails', '1');
      url.searchParams.set('zoom', '16');
      url.searchParams.set('accept-language', `${lang},en`);

      const upstream = await fetch(url.toString(), {
        headers: {
          'User-Agent': 'PranaVoice-Emergency-Hackathon-Prototype/1.0',
          'Accept-Language': `${lang},en`,
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(6000),
      });

      if (!upstream.ok) {
        res.json({ label: null });
        return;
      }

      const data = (await upstream.json()) as {
        display_name?: string;
        address?: Record<string, string>;
      };

      const addr = data.address || {};
      const parts = [
        addr.road || addr.neighbourhood || addr.residential,
        addr.suburb || addr.city_district || addr.town || addr.village,
        addr.city || addr.state_district || addr.state,
        addr.postcode,
      ].filter((part, index, arr): part is string => Boolean(part) && arr.indexOf(part) === index);

      let label =
        parts.length > 0
          ? parts.join(', ')
          : data.display_name?.split(',').slice(0, 3).join(',').trim() || null;

      if (label && lang !== 'en') {
        const localized = await localizePlaceEntries([{ name: label, address: '' }], lang);
        label = localized[0]?.name || label;
      }

      res.json({ label });
    } catch {
      res.json({ label: null });
    }
  });

  app.get('/api/hospitals/nearby', async (req: Request, res: Response) => {
    const lat = Number.parseFloat(String(req.query.lat ?? ''));
    const lng = Number.parseFloat(String(req.query.lng ?? ''));
    const lang = parseRequestedLanguage(req);
    const requestedRadius = Number.parseInt(String(req.query.radius ?? '5000'), 10);
    const radiusMeters = Number.isFinite(requestedRadius)
      ? Math.min(Math.max(requestedRadius, 1000), 25000)
      : 5000;

    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      res.status(400).json({ error: 'Valid latitude and longitude coordinates are required.' });
      return;
    }

    const cacheKey = `${lat.toFixed(3)}:${lng.toFixed(3)}:${radiusMeters}:${lang}`;
    const cachedHit = HOSPITAL_RESULTS_CACHE.get(cacheKey);
    if (cachedHit && cachedHit.expiresAt > Date.now()) {
      res.json(cachedHit.payload);
      return;
    }

    const saveCacheAndRespond = (payload: {
      provider: 'google_places' | 'openstreetmap';
      hospitals: HospitalResponseItem[];
    }) => {
      if (HOSPITAL_RESULTS_CACHE.size > 100) {
        const firstKey = HOSPITAL_RESULTS_CACHE.keys().next().value;
        if (firstKey) HOSPITAL_RESULTS_CACHE.delete(firstKey);
      }
      HOSPITAL_RESULTS_CACHE.set(cacheKey, {
        expiresAt: Date.now() + 3 * 60 * 1000,
        payload,
      });
      res.json(payload);
    };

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

    const googleMapsKey = process.env.GOOGLE_MAPS_API_KEY?.trim();
    if (isConfiguredMapsKey(googleMapsKey)) {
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
            maxResultCount: 20,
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
              const exactKm = haversineKmExact(lat, lng, pLat, pLng);
              const name = p.displayName?.text || 'Hospital';
              return {
                exactKm,
                item: {
                  id: p.id || `gp_${idx}`,
                  name,
                  address: p.formattedAddress || 'Address not listed in Google Places',
                  distanceKm: roundDistanceKm(exactKm),
                  phone: p.nationalPhoneNumber || null,
                  lat: pLat,
                  lng: pLng,
                  source: 'google_places' as const,
                  facilityType: 'hospital' as const,
                  mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${pLat},${pLng}`,
                },
              };
            })
            .sort((a, b) => a.exactKm - b.exactKm)
            .map((entry) => entry.item);

          const hospitals = await applyLocalization(rawHospitals);
          saveCacheAndRespond({ provider: 'google_places', hospitals });
          return;
        }
      } catch {
        // Fall through cleanly to OpenStreetMap directory
      }
    }

    const radiusKm = radiusMeters / 1000;
    const normalizeNameKey = (name: string) =>
      name
        .toLowerCase()
        .replace(/[^a-z0-9\u0900-\u097f\u0c80-\u0cff]/g, '')
        .slice(0, 32);

    const stripGenericFacilityWords = (name: string) =>
      name
        .toLowerCase()
        .replace(/\b(hospitals?|clinics?|centres?|centers?|medical|multispecial\w*|superspecial\w*|special\w*|private|limited|pvt|ltd|nursing\s*home)\b/g, '')
        .replace(/[^a-z0-9\u0900-\u097f\u0c80-\u0cff]/g, '')
        .slice(0, 24);

    const sortAndDedupeCandidates = (
      candidates: Array<{ exactKm: number; item: HospitalResponseItem }>,
      limit = 40,
    ): HospitalResponseItem[] => {
      candidates.sort((a, b) => {
        if (Math.abs(a.exactKm - b.exactKm) < 0.04 && a.item.facilityType !== b.item.facilityType) {
          return a.item.facilityType === 'hospital' ? -1 : 1;
        }
        return a.exactKm - b.exactKm;
      });

      const deduped: Array<{ exactKm: number; item: HospitalResponseItem }> = [];
      const seenKeys = new Set<string>();
      for (const candidate of candidates) {
        if (candidate.exactKm > radiusKm + 0.25) continue;
        const nameKey = normalizeNameKey(candidate.item.name);
        const coreKey = stripGenericFacilityWords(candidate.item.name);
        const geoBucket = `${candidate.item.lat.toFixed(3)}_${candidate.item.lng.toFixed(3)}`;
        const exactKey = `${nameKey}_${geoBucket}`;
        if (seenKeys.has(exactKey)) continue;

        const closeDuplicate = deduped.some(({ item: existing }) => {
          if (haversineKmExact(existing.lat, existing.lng, candidate.item.lat, candidate.item.lng) >= 0.08) {
            return false;
          }
          const exNameKey = normalizeNameKey(existing.name);
          if (exNameKey === nameKey) return true;
          const exCoreKey = stripGenericFacilityWords(existing.name);
          if (coreKey.length >= 4 && exCoreKey.length >= 4) {
            return exCoreKey === coreKey || exCoreKey.includes(coreKey) || coreKey.includes(exCoreKey);
          }
          return false;
        });
        if (closeDuplicate) continue;
        seenKeys.add(exactKey);
        deduped.push(candidate);
      }

      if (deduped.length <= limit) {
        return deduped.map((d) => d.item);
      }

      // Ensure real hospitals aren't crowded out by tiny clinics when >40 facilities exist nearby
      const hospitalsOnly = deduped.filter((d) => d.item.facilityType === 'hospital');
      const clinicsOnly = deduped.filter((d) => d.item.facilityType !== 'hospital');
      const clinicCap = Math.max(0, limit - hospitalsOnly.length);
      const selected = [
        ...hospitalsOnly.slice(0, limit),
        ...clinicsOnly.slice(0, Math.max(clinicCap, Math.min(8, limit - Math.min(hospitalsOnly.length, limit - 8)))),
      ]
        .slice(0, limit)
        .sort((a, b) => a.exactKm - b.exactKm);

      return selected.map((d) => d.item);
    };

    const fetchOverpassCandidates = async (): Promise<Array<{ exactKm: number; item: HospitalResponseItem }>> => {
      const nearRadius = Math.min(radiusMeters, 3000);
      const overpassQuery =
        radiusMeters > 3000
          ? `[out:json][timeout:4];
(
  nwr["amenity"~"^(hospital|clinic)$"](around:${nearRadius},${lat},${lng});
  nwr["healthcare"~"^(hospital|clinic|centre)$"](around:${nearRadius},${lat},${lng});
  nwr["amenity"="hospital"](around:${radiusMeters},${lat},${lng});
  nwr["healthcare"="hospital"](around:${radiusMeters},${lat},${lng});
);
out center 250;`
          : `[out:json][timeout:4];
(
  nwr["amenity"~"^(hospital|clinic)$"](around:${nearRadius},${lat},${lng});
  nwr["healthcare"~"^(hospital|clinic|centre)$"](around:${nearRadius},${lat},${lng});
);
out center 200;`;

      const overpassMirrors = [
        'https://overpass-api.de/api/interpreter',
        'https://overpass.kumi.systems/api/interpreter',
      ];

      const overpassElements = await Promise.any(
        overpassMirrors.map(async (mirrorUrl) => {
          const overpassRes = await fetch(mirrorUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
              Accept: 'application/json',
              'User-Agent': 'PranaVoice-Emergency-Hackathon-Prototype/1.0',
            },
            body: `data=${encodeURIComponent(overpassQuery)}`,
            signal: AbortSignal.timeout(3200),
          });
          if (!overpassRes.ok) {
            throw new Error(`Overpass HTTP ${overpassRes.status}`);
          }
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
          const elements = overpassData.elements || [];
          if (elements.length === 0) {
            throw new Error('Overpass returned empty set');
          }
          return elements;
        }),
      );

      return overpassElements
        .map((el) => {
          const pLat = el.lat ?? el.center?.lat;
          const pLng = el.lon ?? el.center?.lon;
          const tags = el.tags || {};
          const name =
            (lang !== 'en' ? tags[`name:${lang}`] : undefined) || tags.name || tags['name:en'] || '';
          if (pLat == null || pLng == null || !name || isExcludedFacilityName(name)) return null;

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
          const exactKm = haversineKmExact(lat, lng, pLat, pLng);

          return {
            exactKm,
            item: {
              id: `osm_${el.type}_${el.id}`,
              name,
              address,
              distanceKm: roundDistanceKm(exactKm),
              phone,
              lat: pLat,
              lng: pLng,
              source: 'openstreetmap' as const,
              facilityType: classifyFacilityType(tags, name),
              mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${pLat},${pLng}`,
            },
          };
        })
        .filter((h): h is NonNullable<typeof h> => h !== null);
    };

    const fetchPhotonCandidates = async (): Promise<Array<{ exactKm: number; item: HospitalResponseItem }>> => {
      const boxRadiusMeters = Math.min(radiusMeters, 8000);
      const dLat = boxRadiusMeters / 111320;
      const cosLat = Math.max(Math.cos((lat * Math.PI) / 180), 0.1);
      const dLng = boxRadiusMeters / (111320 * cosLat);
      const bbox = `${(lng - dLng).toFixed(5)},${(lat - dLat).toFixed(5)},${(lng + dLng).toFixed(5)},${(lat + dLat).toFixed(5)}`;

      const queries = [
        `https://photon.komoot.io/api/?q=hospital&lat=${lat}&lon=${lng}&bbox=${bbox}&limit=50`,
        `https://photon.komoot.io/api/?q=a&osm_tag=amenity:hospital&lat=${lat}&lon=${lng}&bbox=${bbox}&limit=50`,
      ];

      interface PhotonFeature {
        geometry?: { coordinates?: [number, number] };
        properties?: {
          osm_id?: number;
          osm_type?: string;
          osm_key?: string;
          osm_value?: string;
          name?: string;
          street?: string;
          district?: string;
          city?: string;
          state?: string;
          postcode?: string;
        };
      }

      const batches = await Promise.all(
        queries.map(async (url) => {
          try {
            const resp = await fetch(url, {
              headers: {
                'User-Agent': 'PranaVoice-Emergency-Hackathon-Prototype/1.0',
                Accept: 'application/json',
              },
              signal: AbortSignal.timeout(3500),
            });
            if (!resp.ok) return [] as PhotonFeature[];
            const data = (await resp.json()) as { features?: PhotonFeature[] };
            return data.features || [];
          } catch {
            return [] as PhotonFeature[];
          }
        }),
      );

      const seenPhoton = new Set<string>();
      const out: Array<{ exactKm: number; item: HospitalResponseItem }> = [];
      for (const feat of batches.flat()) {
        const props = feat.properties || {};
        const coords = feat.geometry?.coordinates;
        if (!coords || coords.length < 2) continue;
        const pLng = coords[0];
        const pLat = coords[1];
        if (!Number.isFinite(pLat) || !Number.isFinite(pLng)) continue;

        const osmKey = props.osm_key?.toLowerCase();
        const osmValue = props.osm_value?.toLowerCase();
        if (
          osmKey !== 'amenity' &&
          osmKey !== 'healthcare' &&
          osmValue !== 'hospital' &&
          osmValue !== 'clinic'
        ) {
          continue;
        }
        if (osmValue && !['hospital', 'clinic', 'doctors', 'nursing_home', 'centre', 'yes'].includes(osmValue)) {
          continue;
        }

        const name = (props.name || '').trim();
        if (!name || isExcludedFacilityName(name)) continue;
        if (/\(u\/c\)|under construction/i.test(name)) continue;

        const key = `${props.osm_type || 'x'}_${props.osm_id || name}`;
        if (seenPhoton.has(key)) continue;
        seenPhoton.add(key);

        const addrParts = [props.street, props.district, props.city, props.state, props.postcode].filter(Boolean);
        const exactKm = haversineKmExact(lat, lng, pLat, pLng);

        out.push({
          exactKm,
          item: {
            id: `osm_ph_${props.osm_type || 'n'}_${props.osm_id || out.length}`,
            name,
            address: addrParts.length > 0 ? addrParts.join(', ') : `Coordinates: ${pLat.toFixed(4)}, ${pLng.toFixed(4)}`,
            distanceKm: roundDistanceKm(exactKm),
            phone: null,
            lat: pLat,
            lng: pLng,
            source: 'openstreetmap',
            facilityType: classifyFacilityType(undefined, name, osmValue),
            mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${pLat},${pLng}`,
          },
        });
      }
      return out;
    };

    interface NominatimItem {
      place_id: number;
      lat: string;
      lon: string;
      display_name: string;
      name?: string;
      class?: string;
      type?: string;
      extratags?: Record<string, string>;
    }

    const fetchNominatimBox = async (
      queryText: string,
      cLat: number,
      cLng: number,
      boxRadiusMeters: number,
      limit = 40,
    ): Promise<NominatimItem[]> => {
      const dLat = boxRadiusMeters / 111320;
      const cosLat = Math.max(Math.cos((cLat * Math.PI) / 180), 0.1);
      const dLng = boxRadiusMeters / (111320 * cosLat);
      const nomUrl = new URL('https://nominatim.openstreetmap.org/search');
      nomUrl.searchParams.set('q', queryText);
      nomUrl.searchParams.set('format', 'json');
      nomUrl.searchParams.set('extratags', '1');
      nomUrl.searchParams.set('accept-language', `${lang},en`);
      nomUrl.searchParams.set('limit', String(limit));
      nomUrl.searchParams.set('bounded', '1');
      nomUrl.searchParams.set(
        'viewbox',
        `${(cLng - dLng).toFixed(5)},${(cLat + dLat).toFixed(5)},${(cLng + dLng).toFixed(5)},${(cLat - dLat).toFixed(5)}`,
      );

      try {
        const nomRes = await fetch(nomUrl.toString(), {
          headers: {
            'User-Agent': 'PranaVoice-Emergency-Hackathon-Prototype/1.0',
            'Accept-Language': `${lang},en`,
            Accept: 'application/json',
          },
          signal: AbortSignal.timeout(5500),
        });
        if (!nomRes.ok) return [];
        return (await nomRes.json()) as NominatimItem[];
      } catch {
        return [];
      }
    };

    const fetchSpatialNominatimCandidates = async (): Promise<
      Array<{ exactKm: number; item: HospitalResponseItem }>
    > => {
      // Scale quadrant boxes across the active radius AND include healthcare=hospital + free-text hospital searches
      const quadOffsetMeters = Math.max(650, Math.round(radiusMeters * 0.45));
      const quadHalfBoxMeters = Math.max(950, Math.round(radiusMeters * 0.6));
      const dLatOff = quadOffsetMeters / 111320;
      const cosLat = Math.max(Math.cos((lat * Math.PI) / 180), 0.1);
      const dLngOff = quadOffsetMeters / (111320 * cosLat);

      const primaryTasks: Array<Promise<NominatimItem[]>> = [
        fetchNominatimBox('[hospital]', lat, lng, 1200, 40),
        fetchNominatimBox('[hospital]', lat + dLatOff, lng - dLngOff, quadHalfBoxMeters, 40),
        fetchNominatimBox('[hospital]', lat + dLatOff, lng + dLngOff, quadHalfBoxMeters, 40),
        fetchNominatimBox('[hospital]', lat - dLatOff, lng - dLngOff, quadHalfBoxMeters, 40),
        fetchNominatimBox('[hospital]', lat - dLatOff, lng + dLngOff, quadHalfBoxMeters, 40),
        fetchNominatimBox('[healthcare=hospital]', lat, lng, radiusMeters, 40),
        fetchNominatimBox('hospital', lat, lng, radiusMeters, 50),
        fetchNominatimBox('[clinic]', lat, lng, Math.min(radiusMeters, 3000), 30),
        fetchNominatimBox('nursing home', lat, lng, Math.min(radiusMeters, 3000), 20),
      ];

      const primaryResults = await Promise.all(primaryTasks);
      const allRawItems: NominatimItem[] = primaryResults.flat();

      const seenPlaceIds = new Set<number>();
      return allRawItems
        .map((item) => {
          if (seenPlaceIds.has(item.place_id)) return null;
          seenPlaceIds.add(item.place_id);

          const pLat = Number.parseFloat(item.lat);
          const pLng = Number.parseFloat(item.lon);
          if (!Number.isFinite(pLat) || !Number.isFinite(pLng)) return null;

          const tags = item.extratags || {};
          const localizedTagName = lang !== 'en' ? tags[`name:${lang}`]?.trim() : '';
          const explicitName = localizedTagName || item.name?.trim() || '';
          const fallbackLead = item.display_name.split(',')[0]?.trim() || '';
          const hospitalWord = lang === 'kn' ? 'ಆಸ್ಪತ್ರೆ' : lang === 'hi' ? 'अस्पताल' : 'Hospital';
          const rawName = explicitName || (fallbackLead ? `${hospitalWord} (${fallbackLead})` : '');
          if (!rawName || isExcludedFacilityName(rawName)) return null;
          const itemClass = item.class?.toLowerCase();
          const itemType = item.type?.toLowerCase();
          const isHighwayOrAdmin = itemClass === 'highway' || itemClass === 'boundary' || itemClass === 'place' || itemClass === 'railway';
          if (isHighwayOrAdmin) return null;

          const isMedicalTag =
            itemClass === 'healthcare' ||
            (itemClass === 'amenity' &&
              ['hospital', 'clinic', 'doctors', 'nursing_home'].includes(itemType || '')) ||
            itemType === 'hospital' ||
            itemType === 'clinic' ||
            tags.healthcare != null;

          if (!isMedicalTag && !HOSPITAL_NAME_RE.test(rawName) && !CLINIC_NAME_RE.test(rawName)) {
            return null;
          }

          const phone = tags.phone || tags['contact:phone'] || tags['emergency:phone'] || null;
          const exactKm = haversineKmExact(lat, lng, pLat, pLng);

          const shortAddress = explicitName
            ? item.display_name
                .replace(new RegExp(`^${explicitName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*,\\s*`, 'i'), '')
                .split(',')
                .slice(0, 5)
                .join(',')
                .trim()
            : item.display_name.split(',').slice(0, 5).join(',').trim();

          return {
            exactKm: explicitName ? exactKm : exactKm + 0.03,
            item: {
              id: `osm_nom_${item.place_id}`,
              name: rawName,
              address: shortAddress || item.display_name,
              distanceKm: roundDistanceKm(exactKm),
              phone,
              lat: pLat,
              lng: pLng,
              source: 'openstreetmap' as const,
              facilityType: classifyFacilityType(tags, rawName, itemType),
              mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${pLat},${pLng}`,
            },
          };
        })
        .filter((h): h is NonNullable<typeof h> => h !== null);
    };

    try {
      // Run Overpass + Photon + Multi-Quadrant Nominatim in parallel and merge every unique real facility
      const [overpassRes, photonRes, nominatimRes] = await Promise.allSettled([
        fetchOverpassCandidates(),
        fetchPhotonCandidates(),
        fetchSpatialNominatimCandidates(),
      ]);

      const combined: Array<{ exactKm: number; item: HospitalResponseItem }> = [
        ...(overpassRes.status === 'fulfilled' ? overpassRes.value : []),
        ...(nominatimRes.status === 'fulfilled' ? nominatimRes.value : []),
        ...(photonRes.status === 'fulfilled' ? photonRes.value : []),
      ];

      if (combined.length > 0 || overpassRes.status === 'fulfilled' || nominatimRes.status === 'fulfilled' || photonRes.status === 'fulfilled') {
        const sortedHospitals = sortAndDedupeCandidates(combined, 40);
        const hospitals = await applyLocalization(sortedHospitals);
        saveCacheAndRespond({ provider: 'openstreetmap', hospitals });
        return;
      }
    } catch {
      // Fall through to honest 502 error
    }

    res.status(502).json({
      error: 'Unable to reach the hospital directory. Please check your connection or dial 108 / 112.',
    });
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
      },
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
  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`PranaVoice server ready!`);
    console.log(`  ➜ Local:   http://localhost:${port}`);
    console.log(`  ➜ Network: http://127.0.0.1:${port}`);
  });
}

startServer();
