"use client";

import { useEffect, useRef, useState } from "react";
import {
  MapPin,
  Crosshair,
  ExternalLink,
  Loader2,
  Map as MapIcon,
  Search,
} from "lucide-react";
import "leaflet/dist/leaflet.css";

export interface PickupLocationCoords {
  lat: number;
  lng: number;
}

interface PickupLocationPickerProps {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  coords: PickupLocationCoords | null;
  onCoordsChange: (coords: PickupLocationCoords | null) => void;
}

interface NominatimResult {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

const JAKARTA_CENTER: PickupLocationCoords = { lat: -6.2088, lng: 106.8456 };

const JAKARTA_PRESETS: Array<{
  label: string;
  address: string;
  coords: PickupLocationCoords;
}> = [
  {
    label: "Bandara CGK T3",
    address: "Bandara Internasional Soekarno-Hatta Terminal 3, Tangerang",
    coords: { lat: -6.1214, lng: 106.6596 },
  },
  {
    label: "Bandara Halim",
    address: "Bandara Halim Perdanakusuma, Jakarta Timur",
    coords: { lat: -6.2666, lng: 106.891 },
  },
  {
    label: "Stasiun Gambir",
    address: "Stasiun Gambir, Jakarta Pusat",
    coords: { lat: -6.1767, lng: 106.8306 },
  },
  {
    label: "SCBD Sudirman",
    address: "Kawasan SCBD Jl. Jend. Sudirman, Jakarta Selatan",
    coords: { lat: -6.2253, lng: 106.8097 },
  },
];

function clampAddress(text: string): string {
  const cleaned = text.replace(/\s+/g, " ").trim();
  return cleaned.length > 200 ? cleaned.slice(0, 197).trim() + "..." : cleaned;
}

export function PickupLocationPicker({
  value,
  onChange,
  onBlur,
  error,
  coords,
  onCoordsChange,
}: PickupLocationPickerProps) {
  const [showMap, setShowMap] = useState(false);
  const [locating, setLocating] = useState(false);
  const [geocoding, setGeocoding] = useState(false);
  const [mapNotice, setMapNotice] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<NominatimResult[]>([]);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  const onChangeRef = useRef(onChange);
  const onCoordsChangeRef = useRef(onCoordsChange);
  onChangeRef.current = onChange;
  onCoordsChangeRef.current = onCoordsChange;

  const reverseGeocode = async (pos: PickupLocationCoords) => {
    setGeocoding(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${pos.lat}&lon=${pos.lng}&accept-language=id`
      );
      if (!res.ok) return;
      const data = await res.json();
      if (data?.display_name) {
        onChangeRef.current(clampAddress(data.display_name));
      }
    } catch {
      // Keep manual address editable if geocoding request fails
    } finally {
      setGeocoding(false);
    }
  };

  const movePinTo = (pos: PickupLocationCoords, shouldReverseGeocode: boolean) => {
    onCoordsChangeRef.current(pos);
    if (mapInstanceRef.current && markerRef.current) {
      mapInstanceRef.current.setView([pos.lat, pos.lng], 16, { animate: true });
      markerRef.current.setLatLng([pos.lat, pos.lng]);
    }
    if (shouldReverseGeocode) {
      void reverseGeocode(pos);
    }
  };

  // Initialize Leaflet map lazily when the drawer opens
  useEffect(() => {
    if (!showMap || !mapContainerRef.current) return;
    let cancelled = false;

    const initMap = async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !mapContainerRef.current) return;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
        return;
      }

      const startPos = coords || JAKARTA_CENTER;

      const map = L.map(mapContainerRef.current, {
        center: [startPos.lat, startPos.lng],
        zoom: coords ? 16 : 12,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      const pinIcon = L.divIcon({
        className: "tj-map-pin",
        html: `<div style="width:28px;height:28px;border-radius:9999px;background:#0b0c0e;border:3px solid #ba9135;box-shadow:0 3px 10px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;"><div style="width:8px;height:8px;border-radius:9999px;background:#ffffff;"></div></div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const marker = L.marker([startPos.lat, startPos.lng], {
        draggable: true,
        icon: pinIcon,
      }).addTo(map);

      map.on("click", (e: any) => {
        const pos = {
          lat: Number(e.latlng.lat.toFixed(6)),
          lng: Number(e.latlng.lng.toFixed(6)),
        };
        setMapNotice(null);
        movePinTo(pos, true);
      });

      marker.on("dragend", () => {
        const ll = marker.getLatLng();
        const pos = {
          lat: Number(ll.lat.toFixed(6)),
          lng: Number(ll.lng.toFixed(6)),
        };
        setMapNotice(null);
        movePinTo(pos, true);
      });

      mapInstanceRef.current = map;
      markerRef.current = marker;

      setTimeout(() => {
        if (!cancelled) map.invalidateSize();
      }, 150);
    };

    void initMap();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showMap]);

  // Cleanup map instance on component unmount
  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markerRef.current = null;
      }
    };
  }, []);

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setMapNotice("Browser Anda tidak mendukung deteksi lokasi GPS.");
      return;
    }

    setLocating(true);
    setMapNotice(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const nextPos = {
          lat: Number(position.coords.latitude.toFixed(6)),
          lng: Number(position.coords.longitude.toFixed(6)),
        };
        setShowMap(true);
        movePinTo(nextPos, true);
        setLocating(false);
      },
      () => {
        setMapNotice(
          "Izin lokasi ditolak atau tidak tersedia. Silakan cari alamat atau klik langsung di peta."
        );
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleMapSearch = async () => {
    const q = searchQuery.trim();
    if (q.length < 3) {
      setMapNotice("Masukkan minimal 3 huruf untuk mencari lokasi di peta.");
      return;
    }

    setSearching(true);
    setMapNotice(null);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=id&limit=5&accept-language=id&q=${encodeURIComponent(
          q
        )}`
      );
      if (!res.ok) throw new Error("Search failed");
      const data: NominatimResult[] = await res.json();
      setSearchResults(data);
      if (data.length === 0) {
        setMapNotice(
          "Lokasi tidak ditemukan. Coba tambah nama jalan atau wilayah Jakarta."
        );
      }
    } catch {
      setMapNotice("Pencarian peta gagal. Silakan klik titik langsung di peta.");
    } finally {
      setSearching(false);
    }
  };

  const handleSelectSearchResult = (item: NominatimResult) => {
    const pos = {
      lat: Number(parseFloat(item.lat).toFixed(6)),
      lng: Number(parseFloat(item.lon).toFixed(6)),
    };
    onChange(clampAddress(item.display_name));
    movePinTo(pos, false);
    setSearchResults([]);
  };

  const handlePresetClick = (preset: (typeof JAKARTA_PRESETS)[number]) => {
    onChange(preset.address);
    movePinTo(preset.coords, false);
    setMapNotice(null);
  };

  const inputClass = `w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm text-brand-950 bg-brand-50 focus:bg-white placeholder:text-brand-400 transition-colors ${
    error
      ? "border-red-600 focus:border-red-700"
      : "border-brand-200 focus:border-brand-950"
  }`;

  return (
    <div className="sm:col-span-2 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor="pickupLocation"
          className="text-xs font-semibold text-brand-700"
        >
          Alamat / titik penjemputan di Jakarta *
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={locating}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg border border-brand-200 bg-white hover:border-brand-950 hover:bg-brand-50 text-xs font-semibold text-brand-950 transition-colors disabled:opacity-50"
          >
            {locating ? (
              <Loader2
                className="w-3.5 h-3.5 animate-spin text-gold-600"
                aria-hidden="true"
              />
            ) : (
              <Crosshair
                className="w-3.5 h-3.5 text-gold-700"
                aria-hidden="true"
              />
            )}
            <span>Lokasi Saya</span>
          </button>

          <button
            type="button"
            onClick={() => setShowMap((prev) => !prev)}
            aria-expanded={showMap}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg border text-xs font-semibold transition-colors ${
              showMap
                ? "bg-brand-950 text-white border-brand-950"
                : "bg-gold-50 text-gold-800 border-gold-300 hover:bg-gold-100"
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{showMap ? "Tutup Peta" : "Pilih Lewat Peta"}</span>
          </button>
        </div>
      </div>

      <input
        id="pickupLocation"
        name="pickupLocation"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        required
        autoComplete="street-address"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "pickupLocation-error" : "pickupLocation-hint"}
        placeholder="Tulis alamat penjemputan, nama hotel, atau gedung di Jakarta..."
        className={inputClass}
      />

      {error ? (
        <p id="pickupLocation-error" className="text-xs font-medium text-red-700">
          {error}
        </p>
      ) : (
        <p id="pickupLocation-hint" className="text-xs text-brand-500">
          Ketik alamat lengkap, pilih titik populer, atau buka peta untuk menandai
          lokasi jemput.
        </p>
      )}

      {/* Quick Jakarta Presets */}
      <div className="flex flex-wrap items-center gap-2 pt-0.5">
        <span className="text-[11px] font-medium text-brand-500">
          Titik populer:
        </span>
        {JAKARTA_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => handlePresetClick(preset)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-brand-200 bg-brand-50 hover:border-brand-950 hover:bg-white text-xs font-medium text-brand-800 transition-colors"
          >
            <MapPin
              className="w-3 h-3 text-gold-700 shrink-0"
              aria-hidden="true"
            />
            <span>{preset.label}</span>
          </button>
        ))}
      </div>

      {/* Selected Coordinates Preview */}
      {coords && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
          <div className="flex items-center gap-2 tabular-nums">
            <MapPin
              className="w-4 h-4 text-emerald-700 shrink-0"
              aria-hidden="true"
            />
            <span>
              Titik peta tersimpan:{" "}
              <strong>
                {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
              </strong>
              {geocoding ? " (mengambil alamat...)" : ""}
            </span>
          </div>
          <a
            href={`https://maps.google.com/?q=${coords.lat},${coords.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-emerald-900 underline underline-offset-2 hover:text-brand-950"
          >
            <span>Lihat di Google Maps</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      )}

      {/* Interactive OpenStreetMap + Leaflet Drawer */}
      {showMap && (
        <div className="rounded-xl border border-brand-200 overflow-hidden bg-white">
          <div className="p-3 bg-brand-950 text-white space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span>
                Klik pada peta atau geser pin untuk menentukan titik penjemputan.
              </span>
              <span className="text-gold-300 font-medium">Peta Interaktif</span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    void handleMapSearch();
                  }
                }}
                placeholder="Cari hotel, jalan, stasiun, atau area di Jakarta..."
                aria-label="Cari lokasi di peta"
                className="flex-1 min-h-[38px] px-3 py-1.5 rounded-lg bg-brand-900 border border-brand-700 text-xs text-white placeholder:text-brand-400 focus:border-gold-400"
              />
              <button
                type="button"
                onClick={() => void handleMapSearch()}
                disabled={searching}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-brand-950 text-xs font-bold transition-colors disabled:opacity-50"
              >
                {searching ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Search className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>Cari</span>
              </button>
            </div>
          </div>

          {mapNotice && (
            <div className="px-3.5 py-2 bg-amber-50 border-b border-amber-200 text-xs text-amber-950">
              {mapNotice}
            </div>
          )}

          {searchResults.length > 0 && (
            <ul className="divide-y divide-brand-100 border-b border-brand-200 bg-brand-50 max-h-44 overflow-y-auto">
              {searchResults.map((item) => (
                <li key={item.place_id}>
                  <button
                    type="button"
                    onClick={() => handleSelectSearchResult(item)}
                    className="w-full text-left px-3.5 py-2.5 text-xs text-brand-900 hover:bg-white flex items-start gap-2 transition-colors"
                  >
                    <MapPin
                      className="w-3.5 h-3.5 text-gold-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="line-clamp-2">{item.display_name}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div
            ref={mapContainerRef}
            className="w-full h-[290px] sm:h-[330px] bg-brand-100 z-0"
          />
        </div>
      )}
    </div>
  );
}
