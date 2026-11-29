import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { HospitalResult } from '../types/emergency';

interface HospitalOsmMapProps {
  centerLat: number;
  centerLng: number;
  radiusMeters: number;
  hospitals: HospitalResult[];
  selectedHospitalId: string | null;
  yourPinLabel: string;
  adjustPinHint: string;
  navigateLabel: string;
  formatDistance: (distanceKm: number | null) => string;
  onSelectHospital: (id: string) => void;
  onRelocatePin: (lat: number, lng: number) => void;
}

export const HospitalOsmMap: React.FC<HospitalOsmMapProps> = ({
  centerLat,
  centerLng,
  radiusMeters,
  hospitals,
  selectedHospitalId,
  yourPinLabel,
  adjustPinHint,
  navigateLabel,
  formatDistance,
  onSelectHospital,
  onRelocatePin,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const markerMapRef = useRef<Map<string, L.Marker>>(new Map());
  const relocateCallbackRef = useRef(onRelocatePin);
  const selectHospitalCallbackRef = useRef(onSelectHospital);

  relocateCallbackRef.current = onRelocatePin;
  selectHospitalCallbackRef.current = onSelectHospital;

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [centerLat, centerLng],
      zoom: 14,
      zoomControl: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    map.on('click', (evt: L.LeafletMouseEvent) => {
      relocateCallbackRef.current(evt.latlng.lat, evt.latlng.lng);
    });

    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
      markerMapRef.current.clear();
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();
    markerMapRef.current.clear();

    // Subtle radius ring around user's pin
    L.circle([centerLat, centerLng], {
      radius: radiusMeters,
      color: '#0f766e',
      weight: 1.5,
      dashArray: '6 6',
      fillColor: '#14b8a6',
      fillOpacity: 0.06,
      interactive: false,
    }).addTo(group);

    // User's house / search center pin (draggable)
    const userIcon = L.divIcon({
      className: '',
      html: `<div style="display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:9999px;background:#0f766e;border:3px solid #ffffff;box-shadow:0 3px 10px rgba(15,118,110,0.45);"><div style="width:8px;height:8px;border-radius:9999px;background:#ffffff;"></div></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });

    const userPopupEl = document.createElement('div');
    userPopupEl.style.fontSize = '12px';
    userPopupEl.style.fontWeight = '700';
    userPopupEl.style.color = '#0f172a';
    userPopupEl.textContent = yourPinLabel;

    const userMarker = L.marker([centerLat, centerLng], {
      icon: userIcon,
      draggable: true,
      zIndexOffset: 500,
    }).addTo(group);
    userMarker.bindPopup(userPopupEl);
    userMarker.on('dragend', () => {
      const pos = userMarker.getLatLng();
      relocateCallbackRef.current(pos.lat, pos.lng);
    });

    const bounds = L.latLngBounds([[centerLat, centerLng]]);

    hospitals.forEach((h, idx) => {
      const isSelected = h.id === selectedHospitalId;
      const rank = idx + 1;
      const bg = isSelected ? '#0f172a' : h.facilityType === 'clinic' ? '#0f766e' : '#b91c1c';
      const size = isSelected ? 32 : 26;

      const icon = L.divIcon({
        className: '',
        html: `<div style="display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:9999px;background:${bg};color:#ffffff;font-weight:800;font-size:12px;border:2px solid #ffffff;box-shadow:0 2px 8px rgba(15,23,42,0.35);">${rank}</div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });

      const popupContainer = document.createElement('div');
      popupContainer.style.minWidth = '170px';
      popupContainer.style.maxWidth = '230px';

      const titleEl = document.createElement('div');
      titleEl.style.fontWeight = '700';
      titleEl.style.fontSize = '13px';
      titleEl.style.color = '#0f172a';
      titleEl.textContent = `${rank}. ${h.name}`;
      popupContainer.appendChild(titleEl);

      if (h.distanceKm !== null) {
        const distEl = document.createElement('div');
        distEl.style.fontSize = '12px';
        distEl.style.fontWeight = '700';
        distEl.style.color = '#0f766e';
        distEl.style.marginTop = '2px';
        distEl.textContent = formatDistance(h.distanceKm);
        popupContainer.appendChild(distEl);
      }

      const linkEl = document.createElement('a');
      linkEl.href = h.mapsUrl;
      linkEl.target = '_blank';
      linkEl.rel = 'noopener noreferrer';
      linkEl.style.display = 'inline-block';
      linkEl.style.marginTop = '6px';
      linkEl.style.fontSize = '11px';
      linkEl.style.fontWeight = '700';
      linkEl.style.color = '#b91c1c';
      linkEl.textContent = `${navigateLabel} →`;
      popupContainer.appendChild(linkEl);

      const marker = L.marker([h.lat, h.lng], {
        icon,
        zIndexOffset: isSelected ? 400 : 100 - idx,
      }).addTo(group);
      marker.bindPopup(popupContainer);
      marker.on('click', () => {
        selectHospitalCallbackRef.current(h.id);
      });

      markerMapRef.current.set(h.id, marker);
      if (idx < 6) {
        bounds.extend([h.lat, h.lng]);
      }
    });

    if (hospitals.length > 0 && !selectedHospitalId) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
    } else if (hospitals.length === 0) {
      map.setView([centerLat, centerLng], radiusMeters <= 2500 ? 15 : 13);
    }
  }, [centerLat, centerLng, radiusMeters, hospitals, selectedHospitalId, yourPinLabel, navigateLabel, formatDistance]);

  useEffect(() => {
    if (!selectedHospitalId || !mapRef.current) return;
    const marker = markerMapRef.current.get(selectedHospitalId);
    if (marker) {
      mapRef.current.panTo(marker.getLatLng(), { animate: true });
      marker.openPopup();
    }
  }, [selectedHospitalId]);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span className="font-medium text-slate-700">{adjustPinHint}</span>
        <div className="flex items-center gap-3 font-semibold">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-teal-700 inline-block border border-white shadow-xs" />
            {yourPinLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-700 inline-block border border-white shadow-xs" />
            #1–{Math.min(hospitals.length, 25)}
          </span>
        </div>
      </div>
      <div ref={containerRef} className="w-full h-64 sm:h-72 z-0" />
    </div>
  );
};
