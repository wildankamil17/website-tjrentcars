import Link from "next/link";
import { Car } from "lucide-react";
import { Vehicle } from "@/types";
import { formatRupiah } from "@/lib/formatters";
import { getAssetUrl } from "@/lib/asset-url";

interface VehicleCardProps {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const rawPhotoUrl =
    vehicle.primaryImage?.url ||
    (vehicle.images && vehicle.images[0]?.url) ||
    "";
  const photoUrl = getAssetUrl(rawPhotoUrl);

  const altText =
    vehicle.primaryImage?.altText ||
    `Unit armada ${vehicle.name} TJ Rentcar Jakarta`;

  const transmissionLabel =
    vehicle.transmission === "AUTOMATIC"
      ? "Matic"
      : vehicle.transmission === "MANUAL"
      ? "Manual"
      : "-";

  return (
    <article className="bg-white rounded-xl border border-brand-200 hover:border-gold-500 overflow-hidden transition-all duration-200 shadow-sm hover:shadow-md flex flex-col group">
      {/* Showroom Studio Photo Container */}
      <Link
        href={`/mobil/${vehicle.slug}`}
        className="relative block aspect-[16/10] bg-gradient-to-b from-brand-100/80 to-brand-50 overflow-hidden border-b border-brand-200"
        tabIndex={-1}
        aria-hidden="true"
      >
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={altText}
            width={800}
            height={500}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-brand-500 px-4 text-center">
            <div className="w-14 h-14 rounded-full bg-white border border-brand-200 flex items-center justify-center mb-2.5 shadow-xs">
              <Car className="w-7 h-7 text-brand-700" aria-hidden="true" />
            </div>
            <span className="text-xs font-semibold text-brand-700">
              {vehicle.name}
            </span>
            <span className="text-[11px] text-brand-500 mt-0.5">
              Foto unit segera diperbarui
            </span>
          </div>
        )}

        <div className="absolute top-3 left-3 bg-brand-950 text-gold-300 text-[11px] font-semibold px-2.5 py-1 rounded-md">
          {vehicle.category}
        </div>
        {vehicle.year && (
          <div className="absolute top-3 right-3 bg-white text-brand-950 border border-brand-200 text-[11px] font-bold px-2 py-0.5 rounded-md tabular-nums">
            {vehicle.year}
          </div>
        )}
      </Link>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-5">
        <div>
          <p className="text-xs font-semibold text-gold-700 mb-1">
            {vehicle.brand}
          </p>
          <h3 className="font-display text-xl font-bold text-brand-950 group-hover:text-gold-700 transition-colors leading-snug">
            <Link href={`/mobil/${vehicle.slug}`}>{vehicle.name}</Link>
          </h3>

          {/* Spec Strip */}
          <dl className="grid grid-cols-3 gap-2 py-3 mt-4 border-y border-brand-100 text-xs tabular-nums">
            <div>
              <dt className="text-[11px] text-brand-500">Kapasitas</dt>
              <dd className="font-semibold text-brand-950 mt-0.5 truncate">
                {vehicle.seats ? `${vehicle.seats} kursi` : "-"}
              </dd>
            </div>
            <div className="border-l border-brand-100 pl-2.5">
              <dt className="text-[11px] text-brand-500">Transmisi</dt>
              <dd className="font-semibold text-brand-950 mt-0.5 truncate">
                {transmissionLabel}
              </dd>
            </div>
            <div className="border-l border-brand-100 pl-2.5">
              <dt className="text-[11px] text-brand-500">BBM</dt>
              <dd className="font-semibold text-brand-950 mt-0.5 truncate">
                {vehicle.fuelType || "Bensin"}
              </dd>
            </div>
          </dl>
        </div>

        {/* Pricing & Actions */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[11px] text-brand-500 block">
              Mulai dari
            </span>
            <div className="text-base font-bold text-brand-950 tabular-nums mt-0.5">
              {vehicle.minRate ? formatRupiah(vehicle.minRate) : "Hubungi admin"}
              {vehicle.minRate ? (
                <span className="text-xs font-normal text-brand-500"> /hari</span>
              ) : null}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/mobil/${vehicle.slug}`}
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg border border-brand-200 text-brand-950 hover:border-brand-950 hover:bg-brand-50 active:bg-brand-100 transition-colors text-xs font-semibold"
            >
              Detail
            </Link>
            <Link
              href={`/booking?vehicleId=${vehicle.id}`}
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-brand-950 text-xs font-bold transition-colors"
            >
              Sewa
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
