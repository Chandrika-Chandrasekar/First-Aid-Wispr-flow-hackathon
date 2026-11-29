import type { HospitalResult, LanguageCode } from '../types/emergency';
import { INDIA_CITY_PRESETS } from '../services/hospitalService';

interface OfflineHospitalEntry {
  id: string;
  cityId: string;
  lat: number;
  lng: number;
  phone: string | null;
  facilityType: 'hospital' | 'clinic';
  name: Record<LanguageCode, string>;
  address: Record<LanguageCode, string>;
}

const OFFLINE_HOSPITALS: OfflineHospitalEntry[] = [
  // Bengaluru
  {
    id: 'off_blr_victoria',
    cityId: 'bengaluru',
    lat: 12.9634,
    lng: 77.5738,
    phone: '080-26701150',
    facilityType: 'hospital',
    name: {
      en: 'Victoria Hospital (BMCRI Trauma & Emergency)',
      kn: 'ವಿಕ್ಟೋರಿಯಾ ಆಸ್ಪತ್ರೆ (ಟ್ರಾಮಾ ಮತ್ತು ತುರ್ತು ವಿಭಾಗ)',
      hi: 'विक्टोरिया अस्पताल (ट्रॉमा एवं इमरजेंसी)',
    },
    address: {
      en: 'Fort Road, Kalasipalya, Bengaluru, Karnataka 560002',
      kn: 'ಕೋಟೆ ರಸ್ತೆ, ಕಲಾಸಿಪಾಳ್ಯ, ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ 560002',
      hi: 'फोर्ट रोड, कलासिपाल्या, बेंगलुरु, कर्नाटक 560002',
    },
  },
  {
    id: 'off_blr_marthas',
    cityId: 'bengaluru',
    lat: 12.9718,
    lng: 77.5877,
    phone: '080-22275081',
    facilityType: 'hospital',
    name: {
      en: "St. Martha's Hospital",
      kn: 'ಸೇಂಟ್ ಮಾರ್ಥಾಸ್ ಆಸ್ಪತ್ರೆ',
      hi: 'सेंट मार्थाज़ अस्पताल',
    },
    address: {
      en: 'Nrupathunga Road, Sampangi Rama Nagar, Bengaluru 560001',
      kn: 'ನೃಪತುಂಗ ರಸ್ತೆ, ಸಂಪಂಗಿ ರಾಮ ನಗರ, ಬೆಂಗಳೂರು 560001',
      hi: 'नृपतुंगा रोड, संपंगी रामा नगर, बेंगलुरु 560001',
    },
  },
  {
    id: 'off_blr_bowring',
    cityId: 'bengaluru',
    lat: 12.9817,
    lng: 77.6042,
    phone: '080-25591362',
    facilityType: 'hospital',
    name: {
      en: 'Bowring and Lady Curzon Hospital',
      kn: 'ಬೌರಿಂಗ್ ಮತ್ತು ಲೇಡಿ ಕರ್ಜನ್ ಆಸ್ಪತ್ರೆ',
      hi: 'बाउरिंग और लेडी कर्जन अस्पताल',
    },
    address: {
      en: 'Shivajinagar, Bengaluru, Karnataka 560001',
      kn: 'ಶಿವಾಜಿನಗರ, ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ 560001',
      hi: 'शिवाजीनगर, बेंगलुरु, कर्नाटक 560001',
    },
  },
  {
    id: 'off_blr_nimhans',
    cityId: 'bengaluru',
    lat: 12.9432,
    lng: 77.5969,
    phone: '080-26995000',
    facilityType: 'hospital',
    name: {
      en: 'NIMHANS Emergency & Neuro Trauma Centre',
      kn: 'ನಿಮ್ಹಾನ್ಸ್ ತುರ್ತು ಮತ್ತು ನರರೋಗ ಕೇಂದ್ರ',
      hi: 'निम्हान्स इमरजेंसी एवं न्यूरो ट्रॉमा सेंटर',
    },
    address: {
      en: 'Hosur Road, Lakkasandra, Bengaluru 560029',
      kn: 'ಹೊಸೂರು ರಸ್ತೆ, ಲಕ್ಕಸಂದ್ರ, ಬೆಂಗಳೂರು 560029',
      hi: 'होसुर रोड, लक्कासंद्रा, बेंगलुरु 560029',
    },
  },
  {
    id: 'off_blr_manipal_oldairport',
    cityId: 'bengaluru',
    lat: 12.9585,
    lng: 77.6488,
    phone: '080-25024444',
    facilityType: 'hospital',
    name: {
      en: 'Manipal Hospital (HAL Old Airport Road)',
      kn: 'ಮಣಿಪಾಲ್ ಆಸ್ಪತ್ರೆ (ಹಳೆ ಏರ್‌ಪೋರ್ಟ್ ರಸ್ತೆ)',
      hi: 'मणिपाल अस्पताल (ओल्ड एयरपोर्ट रोड)',
    },
    address: {
      en: '98, HAL Old Airport Road, Bengaluru 560017',
      kn: '98, ಎಚ್‌ಎಎಲ್ ಹಳೆ ಏರ್‌ಪೋರ್ಟ್ ರಸ್ತೆ, ಬೆಂಗಳೂರು 560017',
      hi: '98, एचएएल ओल्ड एयरपोर्ट रोड, बेंगलुरु 560017',
    },
  },
  // Mysuru
  {
    id: 'off_mys_kr',
    cityId: 'mysuru',
    lat: 12.3136,
    lng: 76.6499,
    phone: '0821-2520512',
    facilityType: 'hospital',
    name: {
      en: 'K.R. Hospital (Mysore Medical College)',
      kn: 'ಕೆ.ಆರ್. ಆಸ್ಪತ್ರೆ (ಮೈಸೂರು ವೈದ್ಯಕೀಯ ಕಾಲೇಜು)',
      hi: 'के.आर. अस्पताल (मैसूर मेडिकल कॉलेज)',
    },
    address: {
      en: 'Irwin Road, Mysuru, Karnataka 570001',
      kn: 'ಇರ್ವಿನ್ ರಸ್ತೆ, ಮೈಸೂರು, ಕರ್ನಾಟಕ 570001',
      hi: 'इरविन रोड, मैसूरु, कर्नाटक 570001',
    },
  },
  {
    id: 'off_mys_jss',
    cityId: 'mysuru',
    lat: 12.2974,
    lng: 76.6542,
    phone: '0821-2335555',
    facilityType: 'hospital',
    name: {
      en: 'JSS Hospital (MG Road)',
      kn: 'ಜೆಎಸ್‌ಎಸ್ ಆಸ್ಪತ್ರೆ (ಎಂ.ಜಿ. ರಸ್ತೆ)',
      hi: 'जेएसएस अस्पताल (एमजी रोड)',
    },
    address: {
      en: 'Mahatma Gandhi Road, Mysuru, Karnataka 570004',
      kn: 'ಮಹಾತ್ಮ ಗಾಂಧಿ ರಸ್ತೆ, ಮೈಸೂರು, ಕರ್ನಾಟಕ 570004',
      hi: 'महात्मा गांधी रोड, मैसूरु, कर्नाटक 570004',
    },
  },
  {
    id: 'off_mys_apollo',
    cityId: 'mysuru',
    lat: 12.2882,
    lng: 76.6258,
    phone: '0821-2568888',
    facilityType: 'hospital',
    name: {
      en: 'Apollo BGS Hospital Mysuru',
      kn: 'ಅಪೋಲೋ ಬಿಜಿಎಸ್ ಆಸ್ಪತ್ರೆ ಮೈಸೂರು',
      hi: 'अपोलो बीजीएस अस्पताल मैसूरु',
    },
    address: {
      en: 'Adichunchanagiri Road, Kuvempunagar, Mysuru 570023',
      kn: 'ಆದಿಚುಂಚನಗಿರಿ ರಸ್ತೆ, ಕುವೆಂಪುನಗರ, ಮೈಸೂರು 570023',
      hi: 'आदिचुंचनगिरि रोड, कुवेम्पुनगर, मैसूरु 570023',
    },
  },
  // Mumbai
  {
    id: 'off_bom_kem',
    cityId: 'mumbai',
    lat: 19.0023,
    lng: 72.8421,
    phone: '022-24107000',
    facilityType: 'hospital',
    name: {
      en: 'KEM Hospital (King Edward Memorial)',
      kn: 'ಕೆಇಎಂ ಆಸ್ಪತ್ರೆ (ಪರೇಲ್)',
      hi: 'केईएम अस्पताल (किंग एडवर्ड मेमोरियल)',
    },
    address: {
      en: 'Acharya Donde Marg, Parel, Mumbai 400012',
      kn: 'ಆಚಾರ್ಯ ದೋಂಡೆ ಮಾರ್ಗ, ಪರೇಲ್, ಮುಂಬೈ 400012',
      hi: 'आचार्य दोंदे मार्ग, परेल, मुम्बई 400012',
    },
  },
  {
    id: 'off_bom_sion',
    cityId: 'mumbai',
    lat: 19.0369,
    lng: 72.8594,
    phone: '022-24076381',
    facilityType: 'hospital',
    name: {
      en: 'Lokmanya Tilak Municipal General Hospital (Sion)',
      kn: 'ಲೋಕಮಾನ್ಯ ತಿಲಕ್ ಆಸ್ಪತ್ರೆ (ಸಿಯಾನ್)',
      hi: 'लोकमान्य तिलक अस्पताल (सायन)',
    },
    address: {
      en: 'Sion West, Mumbai, Maharashtra 400022',
      kn: 'ಸಿಯಾನ್ ಪಶ್ಚಿಮ, ಮುಂಬೈ, ಮಹಾರಾಷ್ಟ್ರ 400022',
      hi: 'सायन वेस्ट, मुम्बई, महाराष्ट्र 400022',
    },
  },
  {
    id: 'off_bom_lilavati',
    cityId: 'mumbai',
    lat: 19.0511,
    lng: 72.8292,
    phone: '022-26751000',
    facilityType: 'hospital',
    name: {
      en: 'Lilavati Hospital & Research Centre',
      kn: 'ಲೀಲಾವತಿ ಆಸ್ಪತ್ರೆ (ಬಾಂದ್ರಾ)',
      hi: 'लीलावती अस्पताल एवं रिसर्च सेंटर (बांद्रा)',
    },
    address: {
      en: 'A-791, Bandra Reclamation, Bandra West, Mumbai 400050',
      kn: 'ಬಾಂದ್ರಾ ಪಶ್ಚಿಮ, ಮುಂಬೈ 400050',
      hi: 'ए-791, बांद्रा रिक्लेमेशन, बांद्रा वेस्ट, मुम्बई 400050',
    },
  },
  // New Delhi
  {
    id: 'off_del_lnjp',
    cityId: 'delhi',
    lat: 28.6383,
    lng: 77.2392,
    phone: '011-23232400',
    facilityType: 'hospital',
    name: {
      en: 'Lok Nayak Hospital (LNJP)',
      kn: 'ಲೋಕ ನಾಯಕ್ ಆಸ್ಪತ್ರೆ (ಎಲ್‌ಎನ್‌ಜೆಪಿ)',
      hi: 'लोक नायक अस्पताल (LNJP)',
    },
    address: {
      en: 'Jawaharlal Nehru Marg, New Delhi 110002',
      kn: 'ಜವಾಹರಲಾಲ್ ನೆಹರು ಮಾರ್ಗ, ನವದೆಹಲಿ 110002',
      hi: 'जवाहरलाल नेहरू मार्ग, नई दिल्ली 110002',
    },
  },
  {
    id: 'off_del_rml',
    cityId: 'delhi',
    lat: 28.6256,
    lng: 77.2022,
    phone: '011-23365525',
    facilityType: 'hospital',
    name: {
      en: 'Dr. Ram Manohar Lohia Hospital (RML)',
      kn: 'ಡಾ. ರಾಮ್ ಮನೋಹರ್ ಲೋಹಿಯಾ ಆಸ್ಪತ್ರೆ',
      hi: 'डॉ. राम मनोहर लोहिया अस्पताल (RML)',
    },
    address: {
      en: 'Baba Kharak Singh Marg, Connaught Place, New Delhi 110001',
      kn: 'ಬಾಬಾ ಖರಕ್ ಸಿಂಗ್ ಮಾರ್ಗ, ನವದೆಹಲಿ 110001',
      hi: 'बाबा खड़क सिंह मार्ग, कनॉट प्लेस, नई दिल्ली 110001',
    },
  },
  {
    id: 'off_del_aiims',
    cityId: 'delhi',
    lat: 28.5672,
    lng: 77.21,
    phone: '011-26588500',
    facilityType: 'hospital',
    name: {
      en: 'AIIMS Trauma & Emergency Centre',
      kn: 'ಏಮ್ಸ್ ಟ್ರಾಮಾ ಮತ್ತು ತುರ್ತು ಕೇಂದ್ರ',
      hi: 'एम्स ट्रॉमा एवं इमरजेंसी सेंटर (AIIMS)',
    },
    address: {
      en: 'Sri Aurobindo Marg, Ansari Nagar, New Delhi 110029',
      kn: 'ಅನ್ಸಾರಿ ನಗರ, ನವದೆಹಲಿ 110029',
      hi: 'श्री अरबिंदो मार्ग, अंसारी नगर, नई दिल्ली 110029',
    },
  },
  // Chennai
  {
    id: 'off_maa_rgggh',
    cityId: 'chennai',
    lat: 13.0815,
    lng: 80.2772,
    phone: '044-25305000',
    facilityType: 'hospital',
    name: {
      en: 'Rajiv Gandhi Government General Hospital',
      kn: 'ರಾಜೀವ್ ಗಾಂಧಿ ಸರ್ಕಾರಿ ಸಾಮಾನ್ಯ ಆಸ್ಪತ್ರೆ',
      hi: 'राजीव गांधी सरकारी सामान्य अस्पताल',
    },
    address: {
      en: 'Poonamallee High Road, Park Town, Chennai 600003',
      kn: 'ಪಾರ್ಕ್ ಟೌನ್, ಚೆನ್ನೈ 600003',
      hi: 'पूनमल्ली हाई रोड, पार्क टाउन, चेन्नई 600003',
    },
  },
  {
    id: 'off_maa_apollo',
    cityId: 'chennai',
    lat: 13.0631,
    lng: 80.2516,
    phone: '044-28293333',
    facilityType: 'hospital',
    name: {
      en: 'Apollo Hospitals Greams Road',
      kn: 'ಅಪೋಲೋ ಆಸ್ಪತ್ರೆ (ಗ್ರೀಮ್ಸ್ ರಸ್ತೆ)',
      hi: 'अपोलो अस्पताल (ग्रीम्स रोड)',
    },
    address: {
      en: '21 Greams Lane, Off Greams Road, Chennai 600006',
      kn: '21 ಗ್ರೀಮ್ಸ್ ಲೇನ್, ಚೆನ್ನೈ 600006',
      hi: '21 ग्रीम्स लेन, ग्रीम्स रोड, चेन्नई 600006',
    },
  },
  {
    id: 'off_maa_stanley',
    cityId: 'chennai',
    lat: 13.1077,
    lng: 80.2869,
    phone: '044-25281347',
    facilityType: 'hospital',
    name: {
      en: 'Government Stanley Medical College Hospital',
      kn: 'ಸರ್ಕಾರಿ ಸ್ಟಾನ್ಲಿ ವೈದ್ಯಕೀಯ ಆಸ್ಪತ್ರೆ',
      hi: 'सरकारी स्टैनली मेडिकल कॉलेज अस्पताल',
    },
    address: {
      en: '1 Old Jail Road, Royapuram, Chennai 600001',
      kn: 'ರಾಯಪುರಂ, ಚೆನ್ನೈ 600001',
      hi: 'ओल्ड जेल रोड, रोयापुरम, चेन्नई 600001',
    },
  },
  // Hyderabad
  {
    id: 'off_hyd_osmania',
    cityId: 'hyderabad',
    lat: 17.3753,
    lng: 78.4744,
    phone: '040-24600146',
    facilityType: 'hospital',
    name: {
      en: 'Osmania General Hospital',
      kn: 'ಉಸ್ಮಾನಿಯಾ ಸಾಮಾನ್ಯ ಆಸ್ಪತ್ರೆ',
      hi: 'उस्मानिया जनरल अस्पताल',
    },
    address: {
      en: 'Afzal Gunj, Hyderabad, Telangana 500012',
      kn: 'ಅಫ್ಜಲ್ ಗಂಜ್, ಹೈದರಾಬಾದ್ 500012',
      hi: 'अफजल गंज, हैदराबाद, तेलंगाना 500012',
    },
  },
  {
    id: 'off_hyd_gandhi',
    cityId: 'hyderabad',
    lat: 17.4241,
    lng: 78.5038,
    phone: '040-27505566',
    facilityType: 'hospital',
    name: {
      en: 'Gandhi Hospital Secunderabad',
      kn: 'ಗಾಂಧಿ ಆಸ್ಪತ್ರೆ ಸಿಕಂದರಾಬಾದ್',
      hi: 'गांधी अस्पताल सिकंदराबाद',
    },
    address: {
      en: 'Musheerabad, Secunderabad, Hyderabad 500003',
      kn: 'ಮುಶೀರಾಬಾದ್, ಹೈದರಾಬಾದ್ 500003',
      hi: 'मुशीराबाद, सिकंदराबाद, हैदराबाद 500003',
    },
  },
  {
    id: 'off_hyd_nims',
    cityId: 'hyderabad',
    lat: 17.4227,
    lng: 78.4521,
    phone: '040-23489000',
    facilityType: 'hospital',
    name: {
      en: "Nizam's Institute of Medical Sciences (NIMS)",
      kn: 'ನಿಜಾಮ್ಸ್ ವೈದ್ಯಕೀಯ ವಿಜ್ಞಾನ ಸಂಸ್ಥೆ (NIMS)',
      hi: 'निज़ाम्स इंस्टीट्यूट ऑफ मेडिकल साइंसेज (NIMS)',
    },
    address: {
      en: 'Punjagutta, Hyderabad, Telangana 500082',
      kn: 'ಪಂಜಗುಟ್ಟ, ಹೈದರಾಬಾದ್ 500082',
      hi: 'पुंजागुट्टा, हैदराबाद, तेलंगाना 500082',
    },
  },
];

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findNearestPresetCity(lat: number, lng: number) {
  let best = INDIA_CITY_PRESETS[0];
  let bestKm = Infinity;
  for (const city of INDIA_CITY_PRESETS) {
    const d = haversineKm(lat, lng, city.lat, city.lng);
    if (d < bestKm) {
      bestKm = d;
      best = city;
    }
  }
  return { city: best, distanceKm: bestKm };
}

export function getOfflineHospitalsForCoords(
  lat: number,
  lng: number,
  language: LanguageCode,
  presetId?: string,
): HospitalResult[] {
  const targetCityId = presetId || findNearestPresetCity(lat, lng).city.id;
  const pool = OFFLINE_HOSPITALS.filter((h) => h.cityId === targetCityId);
  const candidates = pool.length > 0 ? pool : OFFLINE_HOSPITALS;

  return candidates
    .map((h) => {
      const dist = Math.round(haversineKm(lat, lng, h.lat, h.lng) * 100) / 100;
      return {
        id: h.id,
        name: h.name[language],
        address: h.address[language],
        distanceKm: dist,
        phone: h.phone,
        lat: h.lat,
        lng: h.lng,
        source: 'offline_directory' as const,
        facilityType: h.facilityType,
        mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${h.lat},${h.lng}`,
      };
    })
    .sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));
}

const CACHED_HOSPITALS_KEY = 'pranavoice_cached_hospitals_v1';

export interface CachedHospitalsSnapshot {
  lat: number;
  lng: number;
  label: string;
  radiusMeters: number;
  language: LanguageCode;
  hospitals: HospitalResult[];
  savedAt: number;
}

export function saveCachedOnlineHospitals(snapshot: CachedHospitalsSnapshot): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(CACHED_HOSPITALS_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCachedOnlineHospitals(
  lat?: number,
  lng?: number,
): CachedHospitalsSnapshot | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(CACHED_HOSPITALS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedHospitalsSnapshot;
    if (!parsed || !Array.isArray(parsed.hospitals) || parsed.hospitals.length === 0) {
      return null;
    }
    if (typeof lat === 'number' && typeof lng === 'number') {
      const distKm = haversineKm(lat, lng, parsed.lat, parsed.lng);
      if (distKm > 15) return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
