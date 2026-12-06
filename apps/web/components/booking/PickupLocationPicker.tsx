"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Crosshair, ExternalLink, Loader2, Map as MapIcon } from "lucide-react";

declare global {
  interface Window {
    google?: any;
    __tjGoogleMapsPromise?: Promise<void>;
  }
}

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

function loadGoogleMapsScript(apiKey: string): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Browser only"));
  }
  if (window.google?.maps?.places) {
    return Promise.resolve();
  }
  if (window.__tjGoogleMapsPromise) {
    return window.__tjGoogleMapsPromise;
  }

  window.__tjGoogleMapsPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-tj-google-maps="true"]'
    );
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () =>
        reject(new Error("Gagal memuat Google Maps"))
      );
      return;
    }

    const script = document.createElement("script");
    script.dataset.tjGoogleMaps = "true";
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey
    )}&libraries=places&language=id&region=ID`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Gagal memuat Google Maps"));
    document.head.appendChild(script);
  });

  return window.__tjGoogleMapsPromise;
}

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
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim() || "";
  const [showMap, setShowMap] = useState(false);
  const [mapsReady, setMapsReady] = useState(false);
  const [mapsError, setMapsError] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const geocoderRef = useRef<any>(null);

  const reverseGeocode = (pos: PickupLocationCoords) => {
    if (!geocoderRef.current) return;
    geocoderRef.current.geocode({ location: pos }, (results: any, status: string) => {
      if (status === "OK" && Array.isArray(results) && results[0]?.formatted_address) {
        onChange(clampAddress(results[0].formatted_address));
      }
    });
  };

  const movePinTo = (pos: PickupLocationCoords, shouldReverseGeocode: boolean) => {
    onCoordsChange(pos);
    if (mapInstanceRef.current && markerRef.current) {
      mapInstanceRef.current.panTo(pos);
      mapInstanceRef.current.setZoom(16);
      markerRef.current.setPosition(pos);
    }
    if (shouldReverseGeocode) {
      reverseGeocode(pos);
    }
  };

  // Load Google Maps Places Autocomplete on the address input when API key exists
  useEffect(() => {
    if (!apiKey) return;
    let cancelled = false;

    loadGoogleMapsScript(apiKey)
      .then(() => {
        if (cancelled || !window.google?.maps) return;
        setMapsReady(true);
        setMapsError(null);

        if (!geocoderRef.current) {
          geocoderRef.current = new window.google.maps.Geocoder();
        }

        if (inputRef.current && window.google.maps.places) {
          const autocomplete = new window.google.maps.places.Autocomplete(
            inputRef.current,
            {
              componentRestrictions: { country: "id" },
              fields: ["formatted_address", "geometry", "name"],
            }
          );

          autocomplete.addListener("place_changed", () => {
            const place = autocomplete.getPlace();
            const addressText =
              place?.formatted_address || place?.name || inputRef.current?.value || "";
            if (addressText) {
              onChange(clampAddress(addressText));
            }
            const loc = place?.geometry?.location;
            if (loc) {
              const nextCoords = { lat: loc.lat(), lng: loc.lng() };
              movePinTo(nextCoords, false);
            }
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMapsError(
            "Google Maps gagal dimuat. Periksa API Key atau koneksi internet Anda."
          );
        }
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiKey]);

  // Initialize interactive map when drawer is opened and Google Maps script is ready
  useEffect(() => {
    if (!showMap || !mapsReady || !mapContainerRef.current || !window.google?.maps) {
      return;
    }

    const startPos = coords || JAKARTA_CENTER;

    if (!mapInstanceRef.current) {
      const map = new window.google.maps.Map(mapContainerRef.current, {
        center: startPos,
        zoom: coords ? 16 : 12,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
      });

      const marker = new window.google.maps.Marker({
        position: startPos,
        map,
        draggable: true,
        title: "Titik Penjemputan TJ Rentcar",
      });

      map.addListener("click", (e: any) => {
        if (!e?.latLng) return;
        const pos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
        movePinTo(pos, true);
      });

      marker.addListener("dragend", (e: any) => {
        if (!e?.latLng) return;
        const pos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
        movePinTo(pos, true);
      });

      mapInstanceRef.current = map;
      markerRef.current = marker;
    } else if (coords) {
      mapInstanceRef.current.panTo(coords);
      markerRef.current?.setPosition(coords);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showMap, mapsReady]);

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setMapsError("Browser Anda tidak mendukung deteksi lokasi GPS.");
      return;
    }

    setLocating(true);
    setMapsError(null);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const nextPos = {
          lat: Number(position.coords.latitude.toFixed(6)),
          lng: Number(position.coords.longitude.toFixed(6)),
        };
        setShowMap(true);
        movePinTo(nextPos, true);
        if (!apiKey) {
          onChange(
            clampAddress(`Titik GPS (${nextPos.lat}, ${nextPos.lng}), Jakarta`)
          );
        }
        setLocating(false);
      },
      () => {
        setMapsError(
          "Izin lokasi ditolak atau tidak tersedia. Silakan ketik alamat atau pilih titik di peta."
        );
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handlePresetClick = (preset: (typeof JAKARTA_PRESETS)[number]) => {
    onChange(preset.address);
    movePinTo(preset.coords, false);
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
              <Loader2 className="w-3.5 h-3.5 animate-spin text-gold-600" aria-hidden="true" />
            ) : (
              <Crosshair className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" />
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
            <span>{showMap ? "Tutup Peta" : "Pilih Lewat Google Maps"}</span>
          </button>
        </div>
      </div>

      <input
        ref={inputRef}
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
        placeholder="Cari nama hotel, gedung, stasiun, atau jalan di Jakarta..."
        className={inputClass}
      />

      {error ? (
        <p
          id="pickupLocation-error"
          className="text-xs font-medium text-red-700"
        >
          {error}
        </p>
      ) : (
        <p id="pickupLocation-hint" className="text-xs text-brand-500">
          {apiKey
            ? "Ketik untuk saran alamat otomatis dari Google Maps, atau pilih langsung titik pin di peta."
            : "Ketik alamat lengkap atau pilih titik penjemputan populer Jakarta di bawah."}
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
            <MapPin className="w-3 h-3 text-gold-700 shrink-0" aria-hidden="true" />
            <span>{preset.label}</span>
          </button>
        ))}
      </div>

      {/* Selected Coordinates Preview */}
      {coords && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
          <div className="flex items-center gap-2 tabular-nums">
            <MapPin className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>
              Titik peta tersimpan:{" "}
              <strong>
                {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
              </strong>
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

      {/* Interactive Google Maps Panel */}
      {showMap && (
        <div className="rounded-xl border border-brand-200 overflow-hidden bg-brand-50">
          {!apiKey ? (
            <div className="p-5 text-xs text-brand-700 space-y-2">
              <p className="font-semibold text-brand-950">
                API Key Google Maps belum dikonfigurasi
              </p>
              <p className="leading-relaxed">
                Tambahkan{" "}
                <code className="px-1.5 py-0.5 rounded bg-white border border-brand-200 font-mono text-[11px]">
                  NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
                </code>{" "}
                di <code className="font-mono text-[11px]">apps/web/.env.local</code>{" "}
                (dengan Maps JavaScript API &amp; Places API aktif) agar peta
                interaktif dan autocomplete Google tampil langsung di sini.
              </p>
            </div>
          ) : mapsError ? (
            <div className="p-5 text-xs text-red-800 bg-red-50">
              {mapsError}
            </div>
          ) : (
            <div>
              <div className="px-4 py-2.5 bg-brand-950 text-white text-xs flex flex-wrap items-center justify-between gap-2">
                <span>
                  Klik pada peta atau geser pin merah untuk menentukan titik
                  jemput.
                </span>
                <span className="text-gold-300 font-medium">Google Maps</span>
              </div>
              <div
                ref={mapContainerRef}
                className="w-full h-[280px] sm:h-[320px] bg-brand-100"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
