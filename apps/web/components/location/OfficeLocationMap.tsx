"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import "leaflet/dist/leaflet.css";

interface OfficeLocationMapProps {
  address?: string | null;
  coordinates?: { lat: number; lng: number } | null;
  businessName?: string;
}

// Default coordinates for Jl. Muara 2, Tanjung Barat, Jagakarsa, Jakarta Selatan
const DEFAULT_OFFICE_COORDS = { lat: -6.3062, lng: 106.8396 };

export function OfficeLocationMap({
  address = "Jl. Muara 2 RT02/03 No.24 Tanjung Barat, Jagakarsa, Jakarta Selatan",
  coordinates,
  businessName = "TJ Rentcar",
}: OfficeLocationMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  const coords =
    coordinates &&
    typeof coordinates.lat === "number" &&
    typeof coordinates.lng === "number"
      ? coordinates
      : DEFAULT_OFFICE_COORDS;

  const googleMapsUrl = coordinates
    ? `https://www.google.com/maps/search/?api=1&query=${coords.lat},${coords.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        address || "Jl. Muara 2 Tanjung Barat Jagakarsa Jakarta Selatan"
      )}`;

  useEffect(() => {
    if (!containerRef.current) return;
    let cancelled = false;

    const init = async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, {
        center: [coords.lat, coords.lng],
        zoom: 15,
        scrollWheelZoom: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      const pinIcon = L.divIcon({
        className: "tj-office-pin",
        html: `<div style="width:32px;height:32px;border-radius:9999px;background:#0b0c0e;border:3px solid #ba9135;box-shadow:0 4px 12px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;color:#e2c478;font-weight:700;font-size:11px;">TJ</div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      L.marker([coords.lat, coords.lng], { icon: pinIcon })
        .addTo(map)
        .bindPopup(
          `<strong>${businessName}</strong><br/>${address || "Tanjung Barat, Jagakarsa, Jakarta Selatan"}`
        );

      mapRef.current = map;
      setTimeout(() => {
        if (!cancelled) map.invalidateSize();
      }, 150);
    };

    void init();

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [coords.lat, coords.lng, address, businessName]);

  return (
    <div className="rounded-xl border border-brand-200 overflow-hidden bg-white">
      <div className="px-4 py-3 bg-brand-50 border-b border-brand-200 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-brand-950 font-semibold min-w-0">
          <MapPin className="w-4 h-4 text-gold-700 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {address || "Tanjung Barat, Jagakarsa, Jakarta Selatan"}
          </span>
        </div>
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-gold-700 hover:text-brand-950 shrink-0"
        >
          <span>Buka di Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
      <div
        ref={containerRef}
        className="w-full h-[280px] sm:h-[320px] bg-brand-100 z-0"
      />
    </div>
  );
}
