import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Crosshair,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  PhoneCall,
  Search,
  ShieldOff,
} from 'lucide-react';
import { DASHBOARD_STRINGS } from '../data/dashboardStrings';
import {
  INDIA_CITY_PRESETS,
  type GeocodeResult,
  fetchNearbyHospitals,
  geocodeIndianLocation,
  reverseGeocodeLocation,
} from '../services/hospitalService';
import {
  getOfflineHospitalsForCoords,
  loadCachedOnlineHospitals,
  saveCachedOnlineHospitals,
} from '../data/offlineHospitals';
import { UI_STRINGS } from '../data/uiStrings';
import type { HospitalResult, LanguageCode } from '../types/emergency';
import { HospitalOsmMap } from './HospitalOsmMap';

interface HospitalsScreenProps {
  language: LanguageCode;
  isOnline: boolean;
  googlePlacesConfigured: boolean;
}

type ActiveLocationSource =
  | { type: 'preset'; presetId: string; lat: number; lng: number }
  | { type: 'gps'; lat: number; lng: number }
  | { type: 'pin'; lat: number; lng: number }
  | { type: 'search'; query: string; lat: number; lng: number; chosenLabel?: string };

const RADIUS_OPTIONS = [2000, 5000, 10000, 20000] as const;

function formatGpsLabel(lat: number, lng: number, lang: LanguageCode): string {
  const prefix = lang === 'kn' ? 'ಜಿಪಿಎಸ್' : lang === 'hi' ? 'जीपीएस' : 'GPS';
  return `${prefix} (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
}

function haversineMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371000;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const HospitalsScreen: React.FC<HospitalsScreenProps> = ({
  language,
  isOnline,
  googlePlacesConfigured,
}) => {
  const [coords, setCoords] = useState<{ lat: number; lng: number; label: string } | null>(null);
  const [activeSource, setActiveSource] = useState<ActiveLocationSource | null>(null);
  const [locationConsentGiven, setLocationConsentGiven] = useState(false);
  const [isLiveTracking, setIsLiveTracking] = useState(false);
  const [locatingGps, setLocatingGps] = useState(false);
  const [manualQuery, setManualQuery] = useState('');
  const [searchMatches, setSearchMatches] = useState<GeocodeResult[]>([]);
  const [radiusMeters, setRadiusMeters] = useState<number>(5000);
  const [gpsAccuracyMeters, setGpsAccuracyMeters] = useState<number | null>(null);
  const [selectedHospitalId, setSelectedHospitalId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hospitals, setHospitals] = useState<HospitalResult[]>([]);
  const [providerUsed, setProviderUsed] = useState<string | null>(null);

  const watchIdRef = useRef<number | null>(null);
  const lastLiveFixRef = useRef<{ lat: number; lng: number; accuracy: number } | null>(null);
  const lastFetchKeyRef = useRef<string | null>(null);
  const userStoppedRef = useRef(false);
  const languageRef = useRef(language);
  const radiusRef = useRef(radiusMeters);

  languageRef.current = language;
  radiusRef.current = radiusMeters;

  const t = UI_STRINGS[language];
  const d = DASHBOARD_STRINGS[language].hospitals;

  const formatDistance = useCallback(
    (distanceKm: number | null): string => {
      if (distanceKm === null) return '';
      if (distanceKm < 1) {
        const meters = Math.max(10, Math.round(distanceKm * 1000));
        return `${meters} ${d.meterUnit}`;
      }
      return `${distanceKm.toFixed(distanceKm < 10 ? 2 : 1)} ${d.kmUnit}`;
    },
    [d.kmUnit, d.meterUnit],
  );

  const formatRadiusChip = (meters: number) => `${meters / 1000} ${d.kmUnit}`;

  const stopGpsWatch = useCallback(() => {
    if (watchIdRef.current !== null && 'geolocation' in navigator) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setIsLiveTracking(false);
    setLocatingGps(false);
  }, []);

  const loadHospitalsForCoords = useCallback(
    async (
      lat: number,
      lng: number,
      label: string,
      targetLang: LanguageCode,
      targetRadius: number,
      source?: ActiveLocationSource,
    ) => {
      const fetchKey = `${lat.toFixed(5)}:${lng.toFixed(5)}:${targetRadius}:${targetLang}:${isOnline ? 'on' : 'off'}`;
      lastFetchKeyRef.current = fetchKey;
      setCoords({ lat, lng, label });
      setSelectedHospitalId(null);
      if (source) setActiveSource(source);
      setError(null);

      const applyOfflineFallback = () => {
        if (source?.type !== 'preset') {
          const cached = loadCachedOnlineHospitals(lat, lng);
          if (cached && cached.hospitals.length > 0) {
            setHospitals(cached.hospitals);
            setProviderUsed('offline_directory');
            return;
          }
        }
        const presetId = source?.type === 'preset' ? source.presetId : undefined;
        setHospitals(getOfflineHospitalsForCoords(lat, lng, targetLang, presetId));
        setProviderUsed('offline_directory');
      };

      if (!isOnline) {
        setLoading(false);
        applyOfflineFallback();
        return;
      }

      setLoading(true);
      try {
        const res = await fetchNearbyHospitals(lat, lng, targetRadius, targetLang);
        setHospitals(res.hospitals);
        setProviderUsed(res.provider);
        if (res.hospitals.length > 0) {
          saveCachedOnlineHospitals({
            lat,
            lng,
            label,
            radiusMeters: targetRadius,
            language: targetLang,
            hospitals: res.hospitals,
            savedAt: Date.now(),
          });
        }
      } catch {
        applyOfflineFallback();
      } finally {
        setLoading(false);
      }
    },
    [isOnline],
  );

  const applyGpsPosition = useCallback(
    async (pos: GeolocationPosition, forceUpdate = false) => {
      const { latitude, longitude, accuracy } = pos.coords;
      const roundedAcc = Number.isFinite(accuracy) ? Math.round(accuracy) : 9999;
      setGpsAccuracyMeters(Number.isFinite(accuracy) ? roundedAcc : null);
      setLocatingGps(false);
      setLocationConsentGiven(true);

      const prev = lastLiveFixRef.current;
      const movedMeters = prev ? haversineMeters(prev.lat, prev.lng, latitude, longitude) : Infinity;
      const accuracyImprovedSignificantly =
        prev !== null && prev.accuracy > 150 && roundedAcc < prev.accuracy * 0.6;

      if (!forceUpdate && prev && movedMeters < 100 && !accuracyImprovedSignificantly) {
        return;
      }

      lastLiveFixRef.current = { lat: latitude, lng: longitude, accuracy: roundedAcc };
      const currentLang = languageRef.current;
      const currentRadius = radiusRef.current;
      const fallbackLabel = formatGpsLabel(latitude, longitude, currentLang);
      const source: ActiveLocationSource = { type: 'gps', lat: latitude, lng: longitude };

      void loadHospitalsForCoords(
        latitude,
        longitude,
        fallbackLabel,
        currentLang,
        currentRadius,
        source,
      );

      const resolvedArea = await reverseGeocodeLocation(latitude, longitude, currentLang);
      if (resolvedArea) {
        setCoords((curr) =>
          curr &&
          Math.abs(curr.lat - latitude) < 0.0008 &&
          Math.abs(curr.lng - longitude) < 0.0008
            ? { ...curr, label: resolvedArea }
            : curr,
        );
      }
    },
    [loadHospitalsForCoords],
  );

  const startLiveGpsTracking = useCallback(
    (forceImmediate = false) => {
      if (!isOnline) {
        setError(d.offlineWarning);
        return;
      }
      if (!('geolocation' in navigator)) {
        setError('GPS location is not available in this browser. Please enter your street or area manually below.');
        return;
      }

      userStoppedRef.current = false;
      stopGpsWatch();
      lastLiveFixRef.current = null;
      setSearchMatches([]);
      setLocatingGps(true);
      setIsLiveTracking(true);
      setError(null);

      // Fast initial fix (high accuracy first, standard network fallback on timeout)
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          void applyGpsPosition(pos, forceImmediate);
        },
        (geoErr) => {
          if (geoErr.code === geoErr.PERMISSION_DENIED) {
            stopGpsWatch();
            setError(
              'Location permission was denied. You can enter your street, area, or pincode manually below instead.',
            );
            return;
          }
          navigator.geolocation.getCurrentPosition(
            (fallbackPos) => {
              void applyGpsPosition(fallbackPos, forceImmediate);
            },
            () => {
              setLocatingGps(false);
            },
            { enableHighAccuracy: false, timeout: 7000, maximumAge: 60000 },
          );
        },
        { enableHighAccuracy: true, timeout: 6500, maximumAge: 5000 },
      );

      // Continuous real-time GPS watch to refine initial coarse fix and track movement
      watchIdRef.current = navigator.geolocation.watchPosition(
        (pos) => {
          void applyGpsPosition(pos, false);
        },
        (watchErr) => {
          if (watchErr.code === watchErr.PERMISSION_DENIED) {
            stopGpsWatch();
            setError(
              'Location permission was denied. You can enter your street, area, or pincode manually below instead.',
            );
          } else {
            setLocatingGps(false);
          }
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 },
      );
    },
    [applyGpsPosition, d.offlineWarning, isOnline, stopGpsWatch],
  );

  // Automatically start real-time location fetching online, or populate offline fallback when offline
  useEffect(() => {
    if (userStoppedRef.current) return;
    if (!isOnline) {
      if (!activeSource) {
        const cached = loadCachedOnlineHospitals();
        if (cached && cached.hospitals.length > 0) {
          const source: ActiveLocationSource = {
            type: 'pin',
            lat: cached.lat,
            lng: cached.lng,
          };
          lastFetchKeyRef.current = `${cached.lat.toFixed(5)}:${cached.lng.toFixed(5)}:${radiusRef.current}:${languageRef.current}:off`;
          setCoords({ lat: cached.lat, lng: cached.lng, label: cached.label });
          setActiveSource(source);
          setHospitals(cached.hospitals);
          setProviderUsed('offline_directory');
          setError(null);
        } else {
          const defaultCity = INDIA_CITY_PRESETS[0];
          const source: ActiveLocationSource = {
            type: 'preset',
            presetId: defaultCity.id,
            lat: defaultCity.lat,
            lng: defaultCity.lng,
          };
          lastFetchKeyRef.current = `${defaultCity.lat.toFixed(5)}:${defaultCity.lng.toFixed(5)}:${radiusRef.current}:${languageRef.current}:off`;
          setCoords({
            lat: defaultCity.lat,
            lng: defaultCity.lng,
            label: defaultCity.name[languageRef.current],
          });
          setActiveSource(source);
          setHospitals(
            getOfflineHospitalsForCoords(
              defaultCity.lat,
              defaultCity.lng,
              languageRef.current,
              defaultCity.id,
            ),
          );
          setProviderUsed('offline_directory');
          setError(null);
        }
      }
      return;
    }

    if (!activeSource && watchIdRef.current === null) {
      startLiveGpsTracking(true);
    }
    return () => {
      if (watchIdRef.current !== null && 'geolocation' in navigator) {
        navigator.geolocation.clearWatch(watchIdRef.current);
        watchIdRef.current = null;
      }
    };
  }, [isOnline, activeSource, startLiveGpsTracking]);

  // Re-fetch and localize active place label & hospital names when language, radius, or connectivity changes
  useEffect(() => {
    if (!activeSource) return;
    const desiredKey = `${activeSource.lat.toFixed(5)}:${activeSource.lng.toFixed(5)}:${radiusMeters}:${language}:${isOnline ? 'on' : 'off'}`;
    if (lastFetchKeyRef.current === desiredKey) return;
    lastFetchKeyRef.current = desiredKey;
    let cancelled = false;

    const refreshInLanguageOrRadius = async () => {
      if (!isOnline) {
        let offlineLabel = formatGpsLabel(activeSource.lat, activeSource.lng, language);
        if (activeSource.type === 'preset') {
          const preset = INDIA_CITY_PRESETS.find((p) => p.id === activeSource.presetId);
          if (preset) offlineLabel = preset.name[language];
        } else {
          const cached = loadCachedOnlineHospitals(activeSource.lat, activeSource.lng);
          if (cached) {
            offlineLabel = cached.label;
          }
        }
        setCoords({ lat: activeSource.lat, lng: activeSource.lng, label: offlineLabel });
        if (activeSource.type !== 'preset') {
          const cached = loadCachedOnlineHospitals(activeSource.lat, activeSource.lng);
          if (cached && cached.hospitals.length > 0 && cached.language === language) {
            setHospitals(cached.hospitals);
            setProviderUsed('offline_directory');
            setSelectedHospitalId(null);
            setError(null);
            return;
          }
        }
        const presetId = activeSource.type === 'preset' ? activeSource.presetId : undefined;
        setHospitals(
          getOfflineHospitalsForCoords(activeSource.lat, activeSource.lng, language, presetId),
        );
        setProviderUsed('offline_directory');
        setSelectedHospitalId(null);
        setError(null);
        return;
      }

      let nextLabel = formatGpsLabel(activeSource.lat, activeSource.lng, language);
      if (activeSource.type === 'preset') {
        const preset = INDIA_CITY_PRESETS.find((p) => p.id === activeSource.presetId);
        if (preset) nextLabel = preset.name[language];
      } else if (activeSource.type === 'search') {
        try {
          const matches = await geocodeIndianLocation(activeSource.query, language);
          if (!cancelled && matches.length > 0) {
            setSearchMatches(matches);
            nextLabel =
              activeSource.chosenLabel && language === 'en'
                ? activeSource.chosenLabel
                : matches[0].label;
          }
        } catch {
          // Keep existing label if geocode refresh fails
        }
      } else {
        const reverseLabel = await reverseGeocodeLocation(
          activeSource.lat,
          activeSource.lng,
          language,
        );
        if (!cancelled && reverseLabel) {
          nextLabel = reverseLabel;
        }
      }

      if (cancelled) return;
      setCoords({ lat: activeSource.lat, lng: activeSource.lng, label: nextLabel });
      setLoading(true);
      try {
        const res = await fetchNearbyHospitals(
          activeSource.lat,
          activeSource.lng,
          radiusMeters,
          language,
        );
        if (!cancelled) {
          setHospitals(res.hospitals);
          setProviderUsed(res.provider);
          setSelectedHospitalId(null);
          setError(null);
          if (res.hospitals.length > 0) {
            saveCachedOnlineHospitals({
              lat: activeSource.lat,
              lng: activeSource.lng,
              label: nextLabel,
              radiusMeters,
              language,
              hospitals: res.hospitals,
              savedAt: Date.now(),
            });
          }
        }
      } catch {
        if (!cancelled) {
          const presetId = activeSource.type === 'preset' ? activeSource.presetId : undefined;
          setHospitals(
            getOfflineHospitalsForCoords(activeSource.lat, activeSource.lng, language, presetId),
          );
          setProviderUsed('offline_directory');
          setError(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void refreshInLanguageOrRadius();
    return () => {
      cancelled = true;
    };
  }, [language, activeSource, radiusMeters, isOnline]);

  const handleRequestDeviceLocation = () => {
    startLiveGpsTracking(true);
  };

  const handleManualSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = manualQuery.trim();
    if (!query) return;
    if (!isOnline) {
      setError(d.offlineWarning);
      return;
    }
    stopGpsWatch();
    setLoading(true);
    setError(null);
    setGpsAccuracyMeters(null);
    try {
      const matches = await geocodeIndianLocation(query, language);
      if (matches.length === 0) {
        setSearchMatches([]);
        setLoading(false);
        setError('No matching Indian location found. Try adding your city or pincode, or select a city below.');
        return;
      }
      setSearchMatches(matches);
      await loadHospitalsForCoords(
        matches[0].lat,
        matches[0].lng,
        matches[0].label,
        language,
        radiusMeters,
        {
          type: 'search',
          query,
          lat: matches[0].lat,
          lng: matches[0].lng,
          chosenLabel: matches[0].label,
        },
      );
    } catch (err) {
      setLoading(false);
      setError(err instanceof Error ? err.message : 'Could not search location.');
    }
  };

  const handleSelectDisambiguationMatch = (match: GeocodeResult) => {
    stopGpsWatch();
    setGpsAccuracyMeters(null);
    void loadHospitalsForCoords(match.lat, match.lng, match.label, language, radiusMeters, {
      type: 'search',
      query: manualQuery.trim() || match.label,
      lat: match.lat,
      lng: match.lng,
      chosenLabel: match.label,
    });
  };

  const handleRelocatePin = useCallback(
    async (lat: number, lng: number) => {
      if (!isOnline) return;
      stopGpsWatch();
      setGpsAccuracyMeters(null);
      setSearchMatches([]);
      const fallbackLabel = formatGpsLabel(lat, lng, language);
      const source: ActiveLocationSource = { type: 'pin', lat, lng };
      void loadHospitalsForCoords(lat, lng, fallbackLabel, language, radiusMeters, source);

      const resolvedArea = await reverseGeocodeLocation(lat, lng, language);
      if (resolvedArea) {
        setCoords((prev) =>
          prev && Math.abs(prev.lat - lat) < 0.0005 && Math.abs(prev.lng - lng) < 0.0005
            ? { ...prev, label: resolvedArea }
            : prev,
        );
      }
    },
    [isOnline, language, loadHospitalsForCoords, radiusMeters, stopGpsWatch],
  );

  const handleStopLocationSharing = () => {
    userStoppedRef.current = true;
    stopGpsWatch();
    lastLiveFixRef.current = null;
    setCoords(null);
    setActiveSource(null);
    setLocationConsentGiven(false);
    setSearchMatches([]);
    setGpsAccuracyMeters(null);
    setSelectedHospitalId(null);
    setHospitals([]);
    setProviderUsed(null);
    setError(null);
  };

  const coarseAccuracyKm =
    gpsAccuracyMeters !== null && gpsAccuracyMeters > 500
      ? (gpsAccuracyMeters / 1000).toFixed(1)
      : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{t.nearbyHospitals}</h1>
          <p className="text-sm text-slate-600">
            {d.subtitlePrefix} (
            {googlePlacesConfigured
              ? 'Google Places API'
              : language === 'kn'
                ? 'Google Maps ಕೀ ಸೆಟ್ ಆಗಿಲ್ಲ — OpenStreetMap'
                : language === 'hi'
                  ? 'Google Maps कुंजी सेट नहीं है — OpenStreetMap'
                  : 'Google Maps key not set — using OpenStreetMap'}
            ). {d.subtitleSuffix}
          </p>
        </div>

        {(coords || isLiveTracking) && (
          <button
            type="button"
            onClick={handleStopLocationSharing}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center gap-2 shrink-0"
          >
            <ShieldOff className="w-4 h-4 text-red-700" />
            <span>{d.stopSharing}</span>
          </button>
        )}
      </div>

      {!isOnline && (
        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 text-sm text-amber-950 flex items-start gap-2.5">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{d.offlineWarning}</span>
        </div>
      )}

      {/* Location Permission & Manual Entry Panel */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-1.5">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-teal-700" />
              <span>{d.whyNeededTitle}</span>
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">{d.whyNeededBody}</p>
          </div>
          {isLiveTracking && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold shrink-0">
              <span className="w-2 h-2 rounded-full bg-teal-600 animate-pulse" />
              {d.liveGpsActive}
            </span>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleRequestDeviceLocation}
            disabled={locatingGps}
            className="min-h-[52px] px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-400 text-white text-sm font-bold flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            {locatingGps ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Navigation className="w-4 h-4" />
            )}
            <span>{locationConsentGiven ? d.refreshGps : d.allowLocationBtn}</span>
          </button>

          <form onSubmit={handleManualSearch} className="flex-1 flex gap-2">
            <input
              type="text"
              value={manualQuery}
              onChange={(e) => setManualQuery(e.target.value)}
              placeholder={d.manualPlaceholder}
              className="flex-1 min-h-[52px] px-4 py-2 rounded-xl border border-slate-300 text-sm text-slate-900"
            />
            <button
              type="submit"
              disabled={loading || !manualQuery.trim()}
              className="min-h-[52px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white text-sm font-bold flex items-center gap-1.5 shrink-0"
            >
              <Search className="w-4 h-4" />
              <span>{d.searchBtn}</span>
            </button>
          </form>
        </div>

        {/* Radius Selector & City Quick Lookup */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500">{d.quickLookupLabel}</span>
            {INDIA_CITY_PRESETS.map((city) => (
              <button
                key={city.id}
                type="button"
                onClick={() => {
                  stopGpsWatch();
                  setGpsAccuracyMeters(null);
                  setSearchMatches([]);
                  void loadHospitalsForCoords(
                    city.lat,
                    city.lng,
                    city.name[language],
                    language,
                    radiusMeters,
                    {
                      type: 'preset',
                      presetId: city.id,
                      lat: city.lat,
                      lng: city.lng,
                    },
                  );
                }}
                className="min-h-[34px] px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold"
              >
                {city.name[language]}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs font-medium text-slate-500">{d.radiusLabel}</span>
            {RADIUS_OPTIONS.map((r) => {
              const active = radiusMeters === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRadiusMeters(r)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                    active
                      ? 'bg-teal-700 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {formatRadiusChip(r)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Area Match Disambiguation */}
        {searchMatches.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className="font-semibold text-slate-500">{d.matchingAreasLabel}</span>
            {searchMatches.map((match, idx) => {
              const isSelected =
                coords &&
                Math.abs(coords.lat - match.lat) < 0.001 &&
                Math.abs(coords.lng - match.lng) < 0.001;
              return (
                <button
                  key={`${match.lat}_${match.lng}_${idx}`}
                  type="button"
                  onClick={() => handleSelectDisambiguationMatch(match)}
                  className={`px-3 py-1.5 rounded-lg border text-left transition-colors ${
                    isSelected
                      ? 'border-teal-700 bg-teal-50 text-teal-900 font-bold'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {match.label}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {locatingGps && !coords && (
        <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 text-sm text-teal-950 flex items-center gap-2.5">
          <Loader2 className="w-5 h-5 animate-spin text-teal-700 shrink-0" />
          <span className="font-medium">{d.fetchingLiveGps}</span>
        </div>
      )}

      {coarseAccuracyKm && (
        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 text-sm text-amber-950 flex items-start gap-2.5">
          <Crosshair className="w-5 h-5 shrink-0 text-amber-800 mt-0.5" />
          <span>{d.coarseLocationWarning.replace('{km}', coarseAccuracyKm)}</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-900 flex items-start gap-2.5">
          <AlertTriangle className="w-5 h-5 shrink-0 text-red-700 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Interactive Map + Ranked Results */}
      {coords && (
        <section className="space-y-4">
          {isOnline ? (
            <HospitalOsmMap
              centerLat={coords.lat}
              centerLng={coords.lng}
              radiusMeters={radiusMeters}
              hospitals={hospitals}
              selectedHospitalId={selectedHospitalId}
              yourPinLabel={d.yourPinLabel}
              adjustPinHint={d.adjustPinHint}
              navigateLabel={d.navigateMaps}
              formatDistance={formatDistance}
              onSelectHospital={(id) => setSelectedHospitalId(id)}
              onRelocatePin={(lat, lng) => {
                void handleRelocatePin(lat, lng);
              }}
            />
          ) : (
            <div className="bg-slate-100 border border-slate-300 rounded-2xl p-4 text-xs sm:text-sm text-slate-700 flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-teal-700 shrink-0" />
              <span>
                {language === 'kn'
                  ? 'ಆಫ್‌ಲೈನ್ ನಕ್ಷೆ ಲಭ್ಯವಿಲ್ಲ — ಸ್ಥಳೀಯ ತುರ್ತು ಪಟ್ಟಿಯಿಂದ ಆಸ್ಪತ್ರೆಗಳು ಮತ್ತು ಕರೆ ಲಿಂಕ್‌ಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.'
                  : language === 'hi'
                    ? 'ऑफ़लाइन मानचित्र उपलब्ध नहीं है — स्थानीय आपातकालीन निर्देशिका से अस्पताल और कॉल लिंक दिखाए जा रहे हैं।'
                    : 'Offline map tiles unavailable — showing ranked hospitals from the local emergency directory with direct phone links.'}
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span className="flex flex-wrap items-center gap-2">
              <span>
                {d.showingNear} <strong>{coords.label}</strong>
              </span>
              {gpsAccuracyMeters !== null && (
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                  {d.gpsAccuracyLabel}: ±
                  {gpsAccuracyMeters >= 1000
                    ? `${(gpsAccuracyMeters / 1000).toFixed(1)} ${d.kmUnit}`
                    : `${gpsAccuracyMeters} ${d.meterUnit}`}
                </span>
              )}
            </span>
            <span className="flex flex-wrap items-center gap-2.5">
              <span>
                {d.sourceLabel}:{' '}
                {providerUsed === 'google_places'
                  ? 'Google Places API'
                  : providerUsed === 'offline_directory'
                    ? language === 'kn'
                      ? 'ಆಫ್‌ಲೈನ್ ತುರ್ತು ಆಸ್ಪತ್ರೆ ಪಟ್ಟಿ'
                      : language === 'hi'
                        ? 'ऑफ़लाइन आपातकालीन निर्देशिका'
                        : 'Offline Emergency Directory'
                    : 'OpenStreetMap'}{' '}
                · {d.foundLabel} {hospitals.length}
              </span>
              {isOnline && (
                <a
                  href={`https://www.google.com/maps/search/hospitals/@${coords.lat},${coords.lng},14z`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-teal-800 hover:underline"
                >
                  <span>
                    {language === 'kn'
                      ? 'Google Maps ನಲ್ಲಿ ನೋಡಿ'
                      : language === 'hi'
                        ? 'Google Maps में देखें'
                        : 'View in Google Maps'}
                  </span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </span>
          </div>

          {loading ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 flex items-center justify-center gap-2.5 text-sm font-semibold text-slate-600">
              <Loader2 className="w-5 h-5 animate-spin text-teal-700" />
              <span>{t.nearbyHospitals}…</span>
            </div>
          ) : !error && hospitals.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 text-sm text-slate-700">
              {d.noneFound}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {hospitals.map((h, index) => {
                const isSelected = h.id === selectedHospitalId;
                const isClosest = index === 0;
                return (
                  <div
                    key={h.id}
                    onClick={() => setSelectedHospitalId(h.id)}
                    className={`bg-white rounded-2xl p-5 flex flex-col justify-between gap-4 cursor-pointer transition-colors border ${
                      isSelected
                        ? 'border-slate-900 ring-2 ring-slate-900/10'
                        : isClosest
                          ? 'border-teal-300'
                          : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-base font-bold text-slate-900 flex items-start gap-2.5">
                          <span
                            className={`w-6 h-6 rounded-full text-xs font-extrabold text-white flex items-center justify-center shrink-0 mt-0.5 ${
                              h.facilityType === 'clinic' ? 'bg-teal-700' : 'bg-red-700'
                            }`}
                          >
                            {index + 1}
                          </span>
                          <span>{h.name}</span>
                        </h3>
                        <div className="flex flex-col items-end gap-1 shrink-0">
                          {h.distanceKm !== null && (
                            <span className="font-mono tabular-nums text-xs font-extrabold text-teal-800 whitespace-nowrap">
                              {formatDistance(h.distanceKm)}
                            </span>
                          )}
                          {isClosest && (
                            <span className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200">
                              {d.closestBadge}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pl-8">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          <Building2 className="w-3 h-3 text-slate-500" />
                          {h.facilityType === 'clinic' ? d.clinicTag : d.hospitalTag}
                        </span>
                      </div>

                      <p className="text-sm text-slate-600 pl-8">{h.address}</p>
                      <p className="text-xs text-slate-500 pl-8">
                        {d.phoneLabel}: {h.phone ? h.phone : d.notListed} · {d.erNotVerified}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                      {h.phone && (
                        <a
                          href={`tel:${h.phone.replace(/[^\d+]/g, '')}`}
                          onClick={(e) => e.stopPropagation()}
                          className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-900 text-xs font-bold flex items-center gap-1.5"
                        >
                          <PhoneCall className="w-4 h-4 text-teal-800" />
                          <span>{d.callBtn}</span>
                        </a>
                      )}
                      <a
                        href={h.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                      >
                        <span>{d.navigateMaps}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
