import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { List, Map as MapIcon, MapPin } from 'lucide-react';
import { VERIFIED_MAP_LOCATIONS } from '../data/sriPadaData';
import type { Language, TranslationDictionary } from '../i18n/translations';

interface InteractiveMapProps {
  lang: Language;
  t: TranslationDictionary;
}

export default function InteractiveMap({ lang, t }: InteractiveMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());
  const [selectedLocId, setSelectedLocId] = useState('summit');
  const [listMode, setListMode] = useState(false);

  useEffect(() => {
    if (listMode) return;
    const container = mapContainerRef.current;
    if (!container) return;

    const map = L.map(container, {
      center: [6.8096, 80.4994],
      zoom: 11,
      scrollWheelZoom: false,
    });
    mapInstanceRef.current = map;

    // Self-contained Topographic Grid Layer (never fails offline / sandboxed)
    const TopoGridLayer = L.GridLayer.extend({
      createTile(coords: L.Coords) {
        const tile = document.createElement('canvas');
        const size = this.getTileSize();
        tile.width = size.x;
        tile.height = size.y;
        const ctx = tile.getContext('2d')!;
        ctx.fillStyle = '#081829';
        ctx.fillRect(0, 0, size.x, size.y);

        // Subtle coordinate grid lines
        ctx.strokeStyle = 'rgba(135, 206, 235, 0.12)';
        ctx.lineWidth = 1;
        ctx.strokeRect(0, 0, size.x, size.y);
        ctx.beginPath();
        ctx.moveTo(size.x / 2, 0);
        ctx.lineTo(size.x / 2, size.y);
        ctx.moveTo(0, size.y / 2);
        ctx.lineTo(size.x, size.y / 2);
        ctx.stroke();

        // Topographic contour accents
        ctx.strokeStyle = 'rgba(212, 175, 55, 0.08)';
        ctx.beginPath();
        ctx.arc(size.x * 0.5, size.y * 0.5, ((coords.x + coords.y) % 3 + 1) * 32, 0, Math.PI * 2);
        ctx.stroke();
        return tile;
      },
    });
    new (TopoGridLayer as unknown as new () => L.GridLayer)().addTo(map);

    // Optional OpenStreetMap layer (gracefully degrades if network tiles are blocked)
    const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 17,
      opacity: 0.42,
    });
    osmLayer.addTo(map);

    // Pilgrimage approach lines to Sri Pada Summit
    const summitCoord: [number, number] = [6.8096, 80.4994];
    const approaches: Array<{ pts: [number, number][]; color: string }> = [
      {
        pts: [
          [6.8916, 80.5955], // Hatton
          [6.8294, 80.5242], // Nallathanniya
          summitCoord,
        ],
        color: '#FFB65C',
      },
      {
        pts: [
          [6.6828, 80.3992], // Ratnapura
          [6.7875, 80.4536], // Palabaddala
          summitCoord,
        ],
        color: '#D4AF37',
      },
      {
        pts: [
          [6.8142, 80.3711], // Erathna / Kuruwita
          [6.802, 80.458],
          summitCoord,
        ],
        color: '#87CEEB',
      },
      {
        pts: [
          [6.842, 80.502], // Murraywatte
          summitCoord,
        ],
        color: '#4ADE80',
      },
    ];

    approaches.forEach((line) => {
      L.polyline(line.pts, {
        color: line.color,
        weight: 3,
        dashArray: '6 6',
        opacity: 0.85,
      }).addTo(map);
    });

    // Markers
    const mapMarkers = new Map<string, L.CircleMarker>();
    VERIFIED_MAP_LOCATIONS.forEach((loc) => {
      const isSummit = loc.id === 'summit';
      const marker = L.circleMarker([loc.lat, loc.lng], {
        radius: isSummit ? 9 : 6,
        color: isSummit ? '#FFF4D2' : '#F4F8FF',
        weight: 2,
        fillColor: isSummit ? '#D4AF37' : '#87CEEB',
        fillOpacity: 0.95,
      }).addTo(map);

      const label = lang === 'si' ? loc.nameSi : loc.nameEn;
      const role = lang === 'si' ? loc.roleSi : loc.roleEn;
      marker.bindPopup(
        `<div style="min-width:160px"><strong>${label}</strong><br/><span style="font-size:12px;opacity:0.85">${role}</span><br/><span style="font-size:11px;color:#FFB65C">${loc.lat.toFixed(4)}° N, ${loc.lng.toFixed(4)}° E</span></div>`
      );
      marker.on('click', () => setSelectedLocId(loc.id));
      mapMarkers.set(loc.id, marker);
    });
    markersRef.current = mapMarkers;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current.clear();
    };
  }, [listMode, lang]);

  const handleSelectLocation = (id: string) => {
    setSelectedLocId(id);
    const loc = VERIFIED_MAP_LOCATIONS.find((l) => l.id === id);
    if (loc && mapInstanceRef.current && !listMode) {
      mapInstanceRef.current.setView([loc.lat, loc.lng], 12, { animate: true });
      markersRef.current.get(id)?.openPopup();
    }
  };

  return (
    <section
      id="location-map"
      className="bg-gradient-to-b from-[#071525] to-[#0B1E33] py-20 sm:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              {t.mapEyebrow}
            </p>
            <h2
              className={`mt-3 text-balance text-3xl sm:text-5xl font-semibold text-[#F4F8FF] ${
                lang === 'si' ? 'font-sinhala' : 'font-display'
              }`}
            >
              {t.mapTitle}
            </h2>
            <p className={`mt-3 text-xs text-[#F4F8FF]/70 ${lang === 'si' ? 'font-sinhala' : ''}`}>
              {t.mapTileNote}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setListMode((prev) => !prev)}
            className="liquid-btn inline-flex items-center gap-2 self-start rounded-xl px-4 py-2.5 text-xs font-medium text-[#F4F8FF] whitespace-nowrap shrink-0"
          >
            {listMode ? (
              <>
                <MapIcon className="h-4 w-4 text-[#FFB65C]" aria-hidden="true" />
                <span>{t.mapViewToggle}</span>
              </>
            ) : (
              <>
                <List className="h-4 w-4 text-[#87CEEB]" aria-hidden="true" />
                <span>{t.mapListToggle}</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Map or Accessible Full List */}
          <div className="lg:col-span-8">
            {listMode ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {VERIFIED_MAP_LOCATIONS.map((loc) => (
                  <div
                    key={loc.id}
                    className="rounded-2xl border border-white/15 bg-[#071525] p-5"
                  >
                    <p className="text-xs font-semibold tabular-nums text-[#FFB65C]">
                      {loc.lat.toFixed(4)}° N, {loc.lng.toFixed(4)}° E · {loc.elevation}
                    </p>
                    <h3
                      className={`mt-1.5 text-lg font-semibold text-[#F4F8FF] ${
                        lang === 'si' ? 'font-sinhala' : 'font-display'
                      }`}
                    >
                      {lang === 'si' ? loc.nameSi : loc.nameEn}
                    </h3>
                    <p className={`mt-1.5 text-sm text-[#F4F8FF]/80 ${lang === 'si' ? 'font-sinhala' : ''}`}>
                      {lang === 'si' ? loc.roleSi : loc.roleEn}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div
                ref={mapContainerRef}
                data-testid="sri-pada-leaflet-map"
                aria-label={t.mapTitle}
                className="h-[420px] sm:h-[480px] w-full overflow-hidden rounded-3xl border border-white/15"
              />
            )}
          </div>

          {/* Location Selector Sidebar (Mobile & Keyboard Accessible) */}
          <div className="lg:col-span-4 space-y-2.5">
            {VERIFIED_MAP_LOCATIONS.map((loc) => {
              const active = loc.id === selectedLocId;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => handleSelectLocation(loc.id)}
                  className={`w-full text-left rounded-2xl border p-3.5 transition-colors ${
                    active
                      ? 'border-[#D4AF37]/60 bg-[#102C46]'
                      : 'border-white/10 bg-[#071525]/80 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MapPin
                        className={`h-4 w-4 shrink-0 ${
                          loc.id === 'summit' ? 'text-[#D4AF37]' : 'text-[#87CEEB]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`text-sm font-semibold text-[#F4F8FF] ${
                          lang === 'si' ? 'font-sinhala' : ''
                        }`}
                      >
                        {lang === 'si' ? loc.nameSi : loc.nameEn}
                      </span>
                    </div>
                    <span className="text-xs tabular-nums text-[#FFB65C] shrink-0">
                      {loc.elevation}
                    </span>
                  </div>
                  <p className="mt-1 pl-6 text-xs text-[#F4F8FF]/65 tabular-nums">
                    {loc.lat.toFixed(4)}° N, {loc.lng.toFixed(4)}° E
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
