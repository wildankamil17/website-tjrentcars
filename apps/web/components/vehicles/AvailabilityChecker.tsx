"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { api, ApiClientError } from "@/lib/api-client";
import { formatRupiah } from "@/lib/formatters";
import { ServiceType, BillingUnit } from "@/types";

interface AvailabilityCheckerProps {
  vehicleId: string;
  vehicleName: string;
}

export function AvailabilityChecker({
  vehicleId,
  vehicleName,
}: AvailabilityCheckerProps) {
  const router = useRouter();

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(9, 0, 0, 0);

  const dayAfter = new Date(tomorrow);
  dayAfter.setDate(dayAfter.getDate() + 1);

  const formatInputDateTime = (d: Date) => {
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
      d.getHours()
    )}:${pad(d.getMinutes())}`;
  };

  const [pickupAt, setPickupAt] = useState(formatInputDateTime(tomorrow));
  const [returnAt, setReturnAt] = useState(formatInputDateTime(dayAfter));
  const [serviceType, setServiceType] = useState<ServiceType>("WITH_DRIVER");
  const [billingUnit, setBillingUnit] = useState<BillingUnit>("DAILY");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setResult(null);

    try {
      const pickupIso = new Date(pickupAt).toISOString();
      const returnIso = new Date(returnAt).toISOString();

      if (new Date(returnIso) <= new Date(pickupIso)) {
        setErrorMsg(
          "Tanggal dan jam pengembalian harus lebih besar dari tanggal penjemputan."
        );
        setLoading(false);
        return;
      }

      const res = await api.checkAvailability(vehicleId, {
        pickupAt: pickupIso,
        returnAt: returnIso,
        serviceType,
        billingUnit,
      });

      setResult(res);
    } catch (err: any) {
      if (err instanceof ApiClientError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg(
          "Gagal memeriksa ketersediaan. Periksa koneksi internet Anda."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleProceedBooking = () => {
    const query = new URLSearchParams({
      vehicleId,
      pickupAt: new Date(pickupAt).toISOString(),
      returnAt: new Date(returnAt).toISOString(),
      serviceType,
      billingUnit,
    });
    router.push(`/booking?${query.toString()}`);
  };

  return (
    <div className="bg-white rounded-xl border border-brand-200 p-6">
      <h2 className="font-display text-xl font-bold text-brand-950">
        Cek Ketersediaan &amp; Estimasi Tarif
      </h2>
      <p className="text-xs text-brand-600 mt-1 mb-5 leading-relaxed">
        Pilih tanggal sewa untuk memeriksa jadwal unit {vehicleName}.
      </p>

      <form onSubmit={handleCheck} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="avail-pickup"
              className="text-xs font-semibold text-brand-700 block mb-1.5"
            >
              Jadwal penjemputan
            </label>
            <input
              id="avail-pickup"
              type="datetime-local"
              value={pickupAt}
              onChange={(e) => setPickupAt(e.target.value)}
              required
              className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-brand-200 bg-brand-50 focus:bg-white text-xs sm:text-sm text-brand-950 focus:border-brand-950"
            />
          </div>

          <div>
            <label
              htmlFor="avail-return"
              className="text-xs font-semibold text-brand-700 block mb-1.5"
            >
              Jadwal pengembalian
            </label>
            <input
              id="avail-return"
              type="datetime-local"
              value={returnAt}
              onChange={(e) => setReturnAt(e.target.value)}
              required
              className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-brand-200 bg-brand-50 focus:bg-white text-xs sm:text-sm text-brand-950 focus:border-brand-950"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="avail-service"
              className="text-xs font-semibold text-brand-700 block mb-1.5"
            >
              Pilihan layanan
            </label>
            <select
              id="avail-service"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value as ServiceType)}
              className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-brand-200 bg-brand-50 focus:bg-white text-xs sm:text-sm text-brand-950 focus:border-brand-950"
            >
              <option value="WITH_DRIVER">Rental dengan sopir</option>
              <option value="SELF_DRIVE">Rental lepas kunci</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="avail-unit"
              className="text-xs font-semibold text-brand-700 block mb-1.5"
            >
              Paket durasi
            </label>
            <select
              id="avail-unit"
              value={billingUnit}
              onChange={(e) => setBillingUnit(e.target.value as BillingUnit)}
              className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-brand-200 bg-brand-50 focus:bg-white text-xs sm:text-sm text-brand-950 focus:border-brand-950"
            >
              <option value="DAILY">Sewa harian (per 24 jam)</option>
              <option value="WEEKLY">Sewa mingguan (per 7 hari)</option>
              <option value="MONTHLY">Sewa bulanan (per 30 hari)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-brand-950 hover:bg-brand-800 active:bg-brand-900 text-white font-semibold text-sm transition-colors disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-gold-300" aria-hidden="true" />
              <span>Memeriksa jadwal unit...</span>
            </>
          ) : (
            <span>Periksa Ketersediaan</span>
          )}
        </button>
      </form>

      {/* Error Message */}
      {errorMsg && (
        <div
          role="alert"
          className="mt-4 p-3.5 bg-red-50 border border-red-300 text-red-900 text-xs flex items-start gap-2.5"
        >
          <AlertTriangle
            className="w-4 h-4 text-red-700 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Result Display */}
      {result && (
        <div className="mt-5 pt-5 border-t border-brand-200" aria-live="polite">
          {result.available ? (
            <div className="space-y-4">
              <div className="p-3.5 bg-emerald-50 border border-emerald-300 text-emerald-950 flex items-start gap-2.5">
                <CheckCircle2
                  className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-sm block">
                    Unit tersedia untuk jadwal ini
                  </span>
                  <span className="text-xs text-emerald-900 block mt-0.5 leading-relaxed">
                    Booking baru masuk dengan status Pending sampai dikonfirmasi admin TJ Rentcar.
                  </span>
                </div>
              </div>

              <dl className="bg-brand-50 p-4 border border-brand-200 space-y-2 text-xs text-brand-700 tabular-nums">
                <div className="flex justify-between py-1 border-b border-brand-200">
                  <dt className="text-brand-600">Durasi sewa</dt>
                  <dd className="font-semibold text-brand-950">
                    {result.durationDays} hari ({result.durationUnits}{" "}
                    {result.unitName})
                  </dd>
                </div>
                <div className="flex justify-between py-1 border-b border-brand-200">
                  <dt className="text-brand-600">Tarif per {result.unitName}</dt>
                  <dd className="font-semibold text-brand-950">
                    {result.unitAmount
                      ? formatRupiah(result.unitAmount)
                      : "Perlu penawaran"}
                  </dd>
                </div>
                <div className="flex justify-between pt-2 text-sm font-bold text-brand-950">
                  <dt>Estimasi total</dt>
                  <dd>
                    {result.estimatedTotal
                      ? formatRupiah(result.estimatedTotal)
                      : "Sesuai penawaran"}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleProceedBooking}
                className="w-full min-h-[44px] flex items-center justify-center py-3 px-4 rounded-lg bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-brand-950 font-bold text-sm transition-colors"
              >
                Lanjutkan ke Formulir Booking
              </button>
            </div>
          ) : (
            <div className="p-4 bg-amber-50 border border-amber-300 text-amber-950">
              <div className="flex items-start gap-2.5">
                <AlertTriangle
                  className="w-4 h-4 text-amber-800 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-sm block">
                    Unit tidak tersedia pada jadwal ini
                  </span>
                  <span className="text-xs text-amber-900 block mt-1 leading-relaxed">
                    {result.conflictReason ||
                      "Unit sedang dipesan pada tanggal tersebut atau dalam jadwal pemeliharaan."}
                  </span>
                  <p className="text-xs text-brand-700 mt-2">
                    Silakan ubah tanggal sewa atau hubungi admin untuk rekomendasi unit sekelas.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
