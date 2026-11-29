import type { HospitalResult, LanguageCode } from '../types/emergency';

export interface NearbyHospitalsResponse {
  provider: 'google_places' | 'openstreetmap';
  hospitals: HospitalResult[];
}

export interface GeocodeResult {
  lat: number;
  lng: number;
  label: string;
}

export interface CityPreset {
  id: string;
  name: Record<LanguageCode, string>;
  lat: number;
  lng: number;
}

export const INDIA_CITY_PRESETS: CityPreset[] = [
  {
    id: 'bengaluru',
    name: {
      en: 'Bengaluru (Majestic)',
      kn: 'ಬೆಂಗಳೂರು (ಮೆಜೆಸ್ಟಿಕ್)',
      hi: 'बेंगलुरु (मेजेस्टिक)',
    },
    lat: 12.9767,
    lng: 77.5713,
  },
  {
    id: 'mysuru',
    name: {
      en: 'Mysuru (City Centre)',
      kn: 'ಮೈಸೂರು (ನಗರ ಕೇಂದ್ರ)',
      hi: 'मैसूरु (सिटी सेंटर)',
    },
    lat: 12.2958,
    lng: 76.6394,
  },
  {
    id: 'mumbai',
    name: {
      en: 'Mumbai (Dadar)',
      kn: 'ಮುಂಬೈ (ದಾದರ್)',
      hi: 'मुम्बई (दादर)',
    },
    lat: 19.0178,
    lng: 72.8478,
  },
  {
    id: 'delhi',
    name: {
      en: 'New Delhi (Connaught Place)',
      kn: 'ನವದೆಹಲಿ (ಕನ್ನಾಟ್ ಪ್ಲೇಸ್)',
      hi: 'नई दिल्ली (कनॉट प्लेस)',
    },
    lat: 28.6315,
    lng: 77.2167,
  },
  {
    id: 'chennai',
    name: {
      en: 'Chennai (Central)',
      kn: 'ಚೆನ್ನೈ (ಸೆಂಟ್ರಲ್)',
      hi: 'चेन्नई (सेंट्रल)',
    },
    lat: 13.0827,
    lng: 80.2707,
  },
  {
    id: 'hyderabad',
    name: {
      en: 'Hyderabad (Nampally)',
      kn: 'ಹೈದರಾಬಾದ್ (ನಾಂಪಲ್ಲಿ)',
      hi: 'हैदराबाद (नामपल्ली)',
    },
    lat: 17.385,
    lng: 78.4867,
  },
];

export async function fetchNearbyHospitals(
  lat: number,
  lng: number,
  radiusMeters = 5000,
  language: LanguageCode = 'en',
): Promise<NearbyHospitalsResponse> {
  const params = new URLSearchParams({
    lat: String(lat),
    lng: String(lng),
    radius: String(radiusMeters),
    lang: language,
  });
  const res = await fetch(`/api/hospitals/nearby?${params.toString()}`, {
    headers: {
      'Accept-Language': language,
      'X-Requested-With': 'PranaVoice',
    },
  });
  const data = (await res.json()) as NearbyHospitalsResponse & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || 'Failed to fetch nearby hospitals.');
  }
  return data;
}

export async function geocodeIndianLocation(
  query: string,
  language: LanguageCode = 'en',
): Promise<GeocodeResult[]> {
  const params = new URLSearchParams({
    q: query,
    lang: language,
  });
  const res = await fetch(`/api/location/geocode?${params.toString()}`, {
    headers: {
      'Accept-Language': language,
      'X-Requested-With': 'PranaVoice',
    },
  });
  const data = (await res.json()) as { results?: GeocodeResult[]; error?: string };
  if (!res.ok) {
    throw new Error(data.error || 'Failed to look up location.');
  }
  return data.results || [];
}

export async function reverseGeocodeLocation(
  lat: number,
  lng: number,
  language: LanguageCode = 'en',
): Promise<string | null> {
  try {
    const params = new URLSearchParams({
      lat: String(lat),
      lng: String(lng),
      lang: language,
    });
    const res = await fetch(`/api/location/reverse?${params.toString()}`, {
      headers: {
        'Accept-Language': language,
        'X-Requested-With': 'PranaVoice',
      },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { label?: string | null };
    return data.label || null;
  } catch {
    return null;
  }
}
