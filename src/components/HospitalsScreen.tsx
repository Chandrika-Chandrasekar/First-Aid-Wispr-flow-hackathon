import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  Building2,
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
  fetchNearbyHospitals,
  geocodeIndianLocation,
} from '../services/hospitalService';
import { UI_STRINGS } from '../data/uiStrings';
import type { HospitalResult, LanguageCode } from '../types/emergency';

interface HospitalsScreenProps {
  language: LanguageCode;
  isOnline: boolean;
  googlePlacesConfigured: boolean;
}

type ActiveLocationSource =
  | { type: 'preset'; presetId: string; lat: number; lng: number }
  | { type: 'gps'; lat: number; lng: number }
  | { type: 'search'; query: string; lat: number; lng: number };

function formatGpsLabel(lat: number, lng: number, lang: LanguageCode): string {
  const prefix = lang === 'kn' ? 'ಜಿಪಿಎಸ್' : lang === 'hi' ? 'जीपीएस' : 'GPS';
  return `${prefix} (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
}

export const HospitalsScreen: React.FC<HospitalsScreenProps> = ({
  language,
  isOnline,
  googlePlacesConfigured,
}) => {
  const [coords, setCoords] = useState<{ lat: number; lng: number; label: string } | null>(null);
  const [activeSource, setActiveSource] = useState<ActiveLocationSource | null>(null);
  const [locationConsentGiven, setLocationConsentGiven] = useState(false);
  const [manualQuery, setManualQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hospitals, setHospitals] = useState<HospitalResult[]>([]);
  const [providerUsed, setProviderUsed] = useState<string | null>(null);
  const t = UI_STRINGS[language];
  const d = DASHBOARD_STRINGS[language].hospitals;

  const loadHospitalsForCoords = useCallback(
    async (
      lat: number,
      lng: number,
      label: string,
      targetLang: LanguageCode,
      source?: ActiveLocationSource,
    ) => {
      setCoords({ lat, lng, label });
      if (source) setActiveSource(source);
      setLoading(true);
      setError(null);
      try {
        const res = await fetchNearbyHospitals(lat, lng, 8000, targetLang);
        setHospitals(res.hospitals);
        setProviderUsed(res.provider);
      } catch (err) {
        setHospitals([]);
        setError(err instanceof Error ? err.message : 'Unable to load nearby hospitals.');
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  // Re-localize active place label and hospital names when dashboard language changes
  useEffect(() => {
    if (!activeSource || !isOnline) return;
    let cancelled = false;

    const refreshInLanguage = async () => {
      let nextLabel = formatGpsLabel(activeSource.lat, activeSource.lng, language);
      if (activeSource.type === 'preset') {
        const preset = INDIA_CITY_PRESETS.find((p) => p.id === activeSource.presetId);
        if (preset) nextLabel = preset.name[language];
      } else if (activeSource.type === 'search') {
        try {
          const matches = await geocodeIndianLocation(activeSource.query, language);
          if (!cancelled && matches[0]?.label) {
            nextLabel = matches[0].label;
          }
        } catch {
          // Keep existing label if geocode refresh fails
        }
      }

      if (cancelled) return;
      setCoords({ lat: activeSource.lat, lng: activeSource.lng, label: nextLabel });
      setLoading(true);
      try {
        const res = await fetchNearbyHospitals(
          activeSource.lat,
          activeSource.lng,
          8000,
          language,
        );
        if (!cancelled) {
          setHospitals(res.hospitals);
          setProviderUsed(res.provider);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load nearby hospitals.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void refreshInLanguage();
    return () => {
      cancelled = true;
    };
  }, [language, activeSource, isOnline]);

  const handleRequestDeviceLocation = () => {
    if (!isOnline) {
      setError(d.offlineWarning);
      return;
    }
    if (!('geolocation' in navigator)) {
      setError('GPS location is not available in this browser. Please enter your city or area manually below.');
      return;
    }
    setLocationConsentGiven(true);
    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        void loadHospitalsForCoords(
          latitude,
          longitude,
          formatGpsLabel(latitude, longitude, language),
          language,
          { type: 'gps', lat: latitude, lng: longitude },
        );
      },
      (geoErr) => {
        setLoading(false);
        if (geoErr.code === geoErr.PERMISSION_DENIED) {
          setError(
            'Location permission was denied. You can enter your city or area manually below instead.',
          );
        } else {
          setError(
            'Could not determine your GPS coordinates. Please enter your city or area manually below.',
          );
        }
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const handleManualSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = manualQuery.trim();
    if (!query) return;
    if (!isOnline) {
      setError(d.offlineWarning);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const matches = await geocodeIndianLocation(query, language);
      if (matches.length === 0) {
        setLoading(false);
        setError('No matching Indian location found. Try a broader city/district name or select a city below.');
        return;
      }
      await loadHospitalsForCoords(
        matches[0].lat,
        matches[0].lng,
        matches[0].label,
        language,
        { type: 'search', query, lat: matches[0].lat, lng: matches[0].lng },
      );
    } catch (err) {
      setLoading(false);
      setError(err instanceof Error ? err.message : 'Could not search location.');
    }
  };

  const handleStopLocationSharing = () => {
    setCoords(null);
    setActiveSource(null);
    setLocationConsentGiven(false);
    setHospitals([]);
    setProviderUsed(null);
    setError(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{t.nearbyHospitals}</h1>
          <p className="text-sm text-slate-600">
            {d.subtitlePrefix} ({googlePlacesConfigured ? 'Google Places API' : 'OpenStreetMap'}).{' '}
            {d.subtitleSuffix}
          </p>
        </div>

        {coords && (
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
        <div className="space-y-1.5">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-teal-700" />
            <span>{d.whyNeededTitle}</span>
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">{d.whyNeededBody}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleRequestDeviceLocation}
            disabled={loading}
            className="min-h-[52px] px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-400 text-white text-sm font-bold flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Navigation className="w-4 h-4" />}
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

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-medium text-slate-500">{d.quickLookupLabel}</span>
          {INDIA_CITY_PRESETS.map((city) => (
            <button
              key={city.id}
              type="button"
              onClick={() =>
                void loadHospitalsForCoords(city.lat, city.lng, city.name[language], language, {
                  type: 'preset',
                  presetId: city.id,
                  lat: city.lat,
                  lng: city.lng,
                })
              }
              className="min-h-[36px] px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold"
            >
              {city.name[language]}
            </button>
          ))}
        </div>
      </section>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-900 flex items-start gap-2.5">
          <AlertTriangle className="w-5 h-5 shrink-0 text-red-700 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Results List */}
      {coords && !loading && !error && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              {d.showingNear} <strong>{coords.label}</strong>
            </span>
            <span>
              {d.sourceLabel}: {providerUsed === 'google_places' ? 'Google Places API' : 'OpenStreetMap'} ·{' '}
              {d.foundLabel} {hospitals.length}
            </span>
          </div>

          {hospitals.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 text-sm text-slate-700">
              {d.noneFound}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {hospitals.map((h) => (
                <div
                  key={h.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-bold text-slate-900 flex items-start gap-2">
                        <Building2 className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                        <span>{h.name}</span>
                      </h3>
                      {h.distanceKm !== null && (
                        <span className="font-mono tabular-nums text-xs font-bold text-teal-800 whitespace-nowrap shrink-0">
                          {h.distanceKm} km
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600">{h.address}</p>
                    <p className="text-xs text-slate-500">
                      {d.phoneLabel}: {h.phone ? h.phone : d.notListed} · {d.erNotVerified}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    {h.phone && (
                      <a
                        href={`tel:${h.phone.replace(/[^\d+]/g, '')}`}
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
                      className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <span>{d.navigateMaps}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
