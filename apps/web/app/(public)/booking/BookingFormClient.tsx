"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, Loader2 } from "lucide-react";
import { api, ApiClientError } from "@/lib/api-client";
import { formatRupiah } from "@/lib/formatters";
import { trackBeginBooking, trackBookingSubmit } from "@/lib/analytics";
import type { FieldErrors } from "@/lib/validation";
import {
  LOCATION_MAX,
  LOCATION_MIN,
  NOTE_MAX,
  PHONE_HINT,
  mapApiFieldErrors,
  validateOptionalEmail,
  validateOptionalText,
  validatePersonName,
  validateRequiredText,
  validateWhatsAppNumber,
} from "@/lib/validation";
import { Vehicle, ServiceType, BillingUnit } from "@/types";
import {
  PickupLocationPicker,
  PickupLocationCoords,
} from "@/components/booking/PickupLocationPicker";

const CUSTOMER_FIELDS = [
  "pickupLocation",
  "returnLocation",
  "customerName",
  "customerPhone",
  "customerEmail",
  "customerNote",
] as const;

type CustomerField = (typeof CUSTOMER_FIELDS)[number];

interface Props {
  vehicles: Vehicle[];
  initialVehicleId?: string;
  initialPickupAt?: string;
  initialReturnAt?: string;
  initialServiceType?: string;
  initialBillingUnit?: string;
}

export function BookingFormClient({
  vehicles,
  initialVehicleId,
  initialPickupAt,
  initialReturnAt,
  initialServiceType,
  initialBillingUnit,
}: Props) {
  const router = useRouter();

  // Helper date defaults
  const formatInput = (d: Date) => {
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(
      d.getDate()
    )}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  const defaultPickup = initialPickupAt
    ? new Date(initialPickupAt)
    : new Date(Date.now() + 24 * 60 * 60 * 1000);
  const defaultReturn = initialReturnAt
    ? new Date(initialReturnAt)
    : new Date(Date.now() + 48 * 60 * 60 * 1000);

  const [vehicleId, setVehicleId] = useState(
    initialVehicleId || vehicles[0]?.id || ""
  );
  const [serviceType, setServiceType] = useState<ServiceType>(
    (initialServiceType as ServiceType) || "WITH_DRIVER"
  );
  const [billingUnit, setBillingUnit] = useState<BillingUnit>(
    (initialBillingUnit as BillingUnit) || "DAILY"
  );
  const [pickupAt, setPickupAt] = useState(formatInput(defaultPickup));
  const [returnAt, setReturnAt] = useState(formatInput(defaultReturn));
  const [pickupLocation, setPickupLocation] = useState("");
  const [pickupCoords, setPickupCoords] = useState<PickupLocationCoords | null>(null);
  const [returnLocation, setReturnLocation] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  const [website, setWebsite] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // Availability / Price state
  const [pricingInfo, setPricingInfo] = useState<any | null>(null);
  const [pricingLoading, setPricingLoading] = useState(false);
  const [pricingError, setPricingError] = useState<string | null>(null);

  // Form submit state
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Inline field validation state
  const [errors, setErrors] = useState<FieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  const getFieldValue = (field: CustomerField): string => {
    switch (field) {
      case "customerName":
        return customerName;
      case "customerPhone":
        return customerPhone;
      case "customerEmail":
        return customerEmail;
      case "pickupLocation":
        return pickupLocation;
      case "returnLocation":
        return returnLocation;
      case "customerNote":
        return customerNote;
    }
  };

  const validateField = (
    field: CustomerField,
    value: string
  ): string | null => {
    switch (field) {
      case "customerName":
        return validatePersonName(value);
      case "customerPhone":
        return validateWhatsAppNumber(value);
      case "customerEmail":
        return validateOptionalEmail(value);
      case "pickupLocation":
        return validateRequiredText(
          value,
          "Alamat penjemputan",
          LOCATION_MIN,
          LOCATION_MAX
        );
      case "returnLocation":
        return validateOptionalText(
          value,
          "Lokasi pengembalian",
          LOCATION_MAX
        );
      case "customerNote":
        return validateOptionalText(value, "Catatan tambahan", NOTE_MAX);
      default:
        return null;
    }
  };

  const collectErrors = (): FieldErrors => {
    const next: FieldErrors = {};
    for (const field of CUSTOMER_FIELDS) {
      const message = validateField(field, getFieldValue(field));
      if (message) next[field] = message;
    }
    return next;
  };

  const focusFirstError = (next: FieldErrors) => {
    const first = CUSTOMER_FIELDS.find((field) => next[field]);
    if (!first) return;
    const element = formRef.current?.querySelector<HTMLElement>(
      `[name="${first}"]`
    );
    element?.focus();
    element?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleBlur = (field: CustomerField) => {
    const message = validateField(field, getFieldValue(field));
    setErrors((prev) => ({ ...prev, [field]: message || "" }));
  };

  const handleFieldChange = (field: CustomerField, value: string) => {
    const setter: Record<CustomerField, (value: string) => void> = {
      customerName: setCustomerName,
      customerPhone: setCustomerPhone,
      customerEmail: setCustomerEmail,
      pickupLocation: setPickupLocation,
      returnLocation: setReturnLocation,
      customerNote: setCustomerNote,
    };
    setter[field](value);

    // Only re-validate fields that already show an error.
    if (errors[field]) {
      const message = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: message || "" }));
    }
  };

  const fieldClass = (field: CustomerField) =>
    `w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm text-brand-950 bg-brand-50 focus:bg-white placeholder:text-brand-500 transition-colors ${
      errors[field]
        ? "border-red-600 focus:border-red-700"
        : "border-brand-200 focus:border-brand-950"
    }`;

  // Selected vehicle object
  const selectedVehicle = vehicles.find((v) => v.id === vehicleId);

  // Check price estimate when schedule/vehicle/service changes
  useEffect(() => {
    if (!vehicleId || !pickupAt || !returnAt) return;

    const pDate = new Date(pickupAt);
    const rDate = new Date(returnAt);

    if (rDate <= pDate) {
      setPricingError(
        "Tanggal pengembalian harus setelah tanggal penjemputan."
      );
      setPricingInfo(null);
      return;
    }

    setPricingLoading(true);
    setPricingError(null);

    api
      .checkAvailability(vehicleId, {
        pickupAt: pDate.toISOString(),
        returnAt: rDate.toISOString(),
        serviceType,
        billingUnit,
      })
      .then((res) => {
        setPricingInfo(res);
        if (!res.available) {
          setPricingError(
            res.conflictReason || "Unit tidak tersedia pada jadwal ini."
          );
        }
      })
      .catch((err) => {
        setPricingError(err.message || "Gagal menghitung tarif.");
      })
      .finally(() => {
        setPricingLoading(false);
      });
  }, [vehicleId, pickupAt, returnAt, serviceType, billingUnit]);

  // Track begin booking on mount
  useEffect(() => {
    if (vehicleId) {
      trackBeginBooking(vehicleId, serviceType);
    }
  }, [vehicleId, serviceType]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const nextErrors = collectErrors();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitError("Periksa kembali data pemesan yang Anda isi.");
      focusFirstError(nextErrors);
      return;
    }
    setErrors({});

    if (!acceptedTerms) {
      setSubmitError(
        "Anda harus menyetujui syarat & ketentuan serta kebijakan privasi."
      );
      return;
    }

    setSubmitting(true);

    try {
      const mapPinNote = pickupCoords
        ? `[Titik Jemput Google Maps: https://maps.google.com/?q=${pickupCoords.lat},${pickupCoords.lng}]`
        : "";
      const combinedNote = [customerNote.trim(), mapPinNote]
        .filter(Boolean)
        .join("\n");

      const payload = {
        vehicleId,
        serviceType,
        billingUnit,
        pickupAt: new Date(pickupAt).toISOString(),
        returnAt: new Date(returnAt).toISOString(),
        pickupLocation,
        returnLocation: returnLocation || null,
        customerName,
        customerPhone,
        customerEmail: customerEmail || null,
        customerNote: combinedNote ? combinedNote.slice(0, NOTE_MAX) : null,
        website,
        acceptedTerms: true,
      };

      const res = await api.createBooking(payload);

      // Track conversion in GA4 without PII
      trackBookingSubmit(serviceType, billingUnit, res.durationUnits || 1);

      // Redirect to success page
      const q = new URLSearchParams({
        code: res.bookingCode,
        vehicle: res.vehicleName,
        pickup: res.pickupAt,
        return: res.returnAt,
        total: res.estimatedTotal ? String(res.estimatedTotal) : "",
      });

      router.push(`/booking/berhasil?${q.toString()}`);
    } catch (err: any) {
      if (err instanceof ApiClientError) {
        const fieldErrors = mapApiFieldErrors(err.details, [
          ...CUSTOMER_FIELDS,
        ]);
        if (Object.keys(fieldErrors).length > 0) {
          setErrors(fieldErrors);
          focusFirstError(fieldErrors);
        }
        setSubmitError(err.message);
      } else {
        setSubmitError(
          "Terjadi kesalahan saat mengirim booking. Silakan coba kembali."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-8">
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="booking-website">Website</label>
        <input
          id="booking-website"
          name="website"
          type="text"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {submitError && (
        <div
          role="alert"
          className="p-4 bg-red-50 border border-red-300 text-red-900 text-xs sm:text-sm flex items-start gap-3"
        >
          <AlertCircle
            className="w-5 h-5 text-red-700 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>{submitError}</span>
        </div>
      )}

      {/* 1. KENDARAAN & PAKET */}
      <fieldset className="bg-white rounded-xl border border-brand-200 p-6 sm:p-8 space-y-6">
        <legend className="sr-only">Pilih Armada dan Layanan</legend>
        <div className="pb-4 border-b border-brand-200 flex items-baseline gap-3">
          <span className="text-xs font-semibold text-gold-700 tabular-nums">
            01
          </span>
          <h2 className="font-display text-xl font-semibold text-brand-950">
            Pilih armada dan layanan
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="sm:col-span-3">
            <label
              htmlFor="booking-vehicle"
              className="text-xs font-semibold text-brand-700 block mb-2"
            >
              Pilih unit kendaraan *
            </label>
            <select
              id="booking-vehicle"
              value={vehicleId}
              onChange={(e) => setVehicleId(e.target.value)}
              required
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-brand-200 text-sm font-medium text-brand-950 bg-brand-50 focus:bg-white focus:border-brand-950"
            >
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.brand}, {v.category}):{" "}
                  {v.minRate ? formatRupiah(v.minRate) : "Harga hubungi admin"}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="booking-service"
              className="text-xs font-semibold text-brand-700 block mb-2"
            >
              Pilihan layanan *
            </label>
            <select
              id="booking-service"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value as ServiceType)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-brand-200 text-sm text-brand-950 bg-brand-50 focus:bg-white focus:border-brand-950"
            >
              <option value="WITH_DRIVER">Rental dengan sopir</option>
              <option value="SELF_DRIVE">Rental lepas kunci</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="booking-unit"
              className="text-xs font-semibold text-brand-700 block mb-2"
            >
              Paket durasi sewa *
            </label>
            <select
              id="booking-unit"
              value={billingUnit}
              onChange={(e) => setBillingUnit(e.target.value as BillingUnit)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-brand-200 text-sm text-brand-950 bg-brand-50 focus:bg-white focus:border-brand-950"
            >
              <option value="DAILY">Sewa harian (dihitung per 24 jam)</option>
              <option value="WEEKLY">Sewa mingguan (dihitung per 7 hari)</option>
              <option value="MONTHLY">
                Sewa bulanan (dihitung per 30 hari)
              </option>
            </select>
          </div>
        </div>
      </fieldset>

      {/* 2. JADWAL & LOKASI */}
      <fieldset className="bg-white rounded-xl border border-brand-200 p-6 sm:p-8 space-y-6">
        <legend className="sr-only">Jadwal dan Lokasi Penjemputan</legend>
        <div className="pb-4 border-b border-brand-200 flex items-baseline gap-3">
          <span className="text-xs font-semibold text-gold-700 tabular-nums">
            02
          </span>
          <h2 className="font-display text-xl font-semibold text-brand-950">
            Jadwal dan lokasi penjemputan
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="booking-pickupAt"
              className="text-xs font-semibold text-brand-700 block mb-2"
            >
              Tanggal dan waktu penjemputan *
            </label>
            <input
              id="booking-pickupAt"
              type="datetime-local"
              value={pickupAt}
              onChange={(e) => setPickupAt(e.target.value)}
              required
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-brand-200 text-sm text-brand-950 bg-brand-50 focus:bg-white focus:border-brand-950"
            />
          </div>

          <div>
            <label
              htmlFor="booking-returnAt"
              className="text-xs font-semibold text-brand-700 block mb-2"
            >
              Tanggal dan waktu pengembalian *
            </label>
            <input
              id="booking-returnAt"
              type="datetime-local"
              value={returnAt}
              onChange={(e) => setReturnAt(e.target.value)}
              required
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-brand-200 text-sm text-brand-950 bg-brand-50 focus:bg-white focus:border-brand-950"
            />
          </div>

          <PickupLocationPicker
            value={pickupLocation}
            onChange={(val) => handleFieldChange("pickupLocation", val)}
            onBlur={() => handleBlur("pickupLocation")}
            error={errors.pickupLocation}
            coords={pickupCoords}
            onCoordsChange={setPickupCoords}
          />

          <div className="sm:col-span-2">
            <label
              htmlFor="returnLocation"
              className="text-xs font-semibold text-brand-700 block mb-2"
            >
              Lokasi pengembalian (opsional)
            </label>
            <input
              id="returnLocation"
              name="returnLocation"
              type="text"
              value={returnLocation}
              onChange={(e) =>
                handleFieldChange("returnLocation", e.target.value)
              }
              onBlur={() => handleBlur("returnLocation")}
              autoComplete="off"
              aria-invalid={Boolean(errors.returnLocation)}
              aria-describedby={
                errors.returnLocation ? "returnLocation-error" : undefined
              }
              placeholder="Kosongkan jika sama dengan lokasi penjemputan"
              className={fieldClass("returnLocation")}
            />
            {errors.returnLocation && (
              <p
                id="returnLocation-error"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.returnLocation}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      {/* 3. DATA PENYEWA */}
      <fieldset className="bg-white rounded-xl border border-brand-200 p-6 sm:p-8 space-y-6">
        <legend className="sr-only">Data Kontak Pemesan</legend>
        <div className="pb-4 border-b border-brand-200 flex items-baseline gap-3">
          <span className="text-xs font-semibold text-gold-700 tabular-nums">
            03
          </span>
          <h2 className="font-display text-xl font-semibold text-brand-950">
            Data kontak pemesan
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="customerName"
              className="text-xs font-semibold text-brand-700 block mb-2"
            >
              Nama lengkap pemesan *
            </label>
            <input
              id="customerName"
              name="customerName"
              type="text"
              value={customerName}
              onChange={(e) =>
                handleFieldChange("customerName", e.target.value)
              }
              onBlur={() => handleBlur("customerName")}
              required
              autoComplete="name"
              inputMode="text"
              aria-invalid={Boolean(errors.customerName)}
              aria-describedby={
                errors.customerName ? "customerName-error" : undefined
              }
              placeholder="Sesuai KTP / Paspor"
              className={fieldClass("customerName")}
            />
            {errors.customerName && (
              <p
                id="customerName-error"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.customerName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="customerPhone"
              className="text-xs font-semibold text-brand-700 block mb-2"
            >
              Nomor WhatsApp aktif *
            </label>
            <input
              id="customerPhone"
              name="customerPhone"
              type="tel"
              value={customerPhone}
              onChange={(e) =>
                handleFieldChange("customerPhone", e.target.value)
              }
              onBlur={() => handleBlur("customerPhone")}
              required
              autoComplete="tel"
              inputMode="tel"
              aria-invalid={Boolean(errors.customerPhone)}
              aria-describedby={
                errors.customerPhone
                  ? "customerPhone-error"
                  : "customerPhone-hint"
              }
              placeholder="Contoh: 081234567890"
              className={fieldClass("customerPhone")}
            />
            {errors.customerPhone ? (
              <p
                id="customerPhone-error"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.customerPhone}
              </p>
            ) : (
              <span
                id="customerPhone-hint"
                className="text-xs text-brand-500 mt-1.5 block leading-relaxed"
              >
                {PHONE_HINT} Admin mengirim konfirmasi ketersediaan unit ke
                nomor ini.
              </span>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="customerEmail"
              className="text-xs font-semibold text-brand-700 block mb-2"
            >
              Email (opsional)
            </label>
            <input
              id="customerEmail"
              name="customerEmail"
              type="email"
              value={customerEmail}
              onChange={(e) =>
                handleFieldChange("customerEmail", e.target.value)
              }
              onBlur={() => handleBlur("customerEmail")}
              autoComplete="email"
              inputMode="email"
              aria-invalid={Boolean(errors.customerEmail)}
              aria-describedby={
                errors.customerEmail ? "customerEmail-error" : undefined
              }
              placeholder="nama@email.com (untuk salinan invoice jika diperlukan)"
              className={fieldClass("customerEmail")}
            />
            {errors.customerEmail && (
              <p
                id="customerEmail-error"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.customerEmail}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="customerNote"
              className="text-xs font-semibold text-brand-700 block mb-2"
            >
              Catatan khusus / rute perjalanan (opsional)
            </label>
            <textarea
              id="customerNote"
              name="customerNote"
              rows={3}
              value={customerNote}
              onChange={(e) =>
                handleFieldChange("customerNote", e.target.value)
              }
              onBlur={() => handleBlur("customerNote")}
              aria-invalid={Boolean(errors.customerNote)}
              aria-describedby={
                errors.customerNote ? "customerNote-error" : undefined
              }
              placeholder="Tuliskan kebutuhan rute khusus, nomor penerbangan, atau permintaan tambahan"
              className={fieldClass("customerNote")}
            />
            {errors.customerNote && (
              <p
                id="customerNote-error"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.customerNote}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      {/* 4. RINGKASAN BIAYA & PERSETUJUAN */}
      <div className="bg-brand-950 text-white rounded-xl p-6 sm:p-8 border border-brand-800 space-y-6">
        <h2 className="font-display text-xl font-semibold text-white pb-3 border-b border-brand-800">
          Ringkasan pemesanan
        </h2>

        {pricingLoading ? (
          <div className="flex items-center gap-2 text-xs text-brand-200 py-3">
            <Loader2
              className="w-4 h-4 animate-spin text-gold-300"
              aria-hidden="true"
            />
            <span>Menghitung durasi dan estimasi tarif...</span>
          </div>
        ) : pricingInfo ? (
          <dl className="space-y-3 text-xs sm:text-sm text-brand-200 tabular-nums">
            <div className="flex justify-between gap-4 py-1.5 border-b border-brand-800">
              <dt>Unit armada</dt>
              <dd className="font-semibold text-white text-right">
                {selectedVehicle?.name}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-1.5 border-b border-brand-800">
              <dt>Layanan</dt>
              <dd className="text-white text-right">
                {serviceType === "WITH_DRIVER"
                  ? "Rental dengan sopir"
                  : "Rental lepas kunci"}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-1.5 border-b border-brand-800">
              <dt>Durasi rental</dt>
              <dd className="text-white text-right">
                {pricingInfo.durationDays} hari ({pricingInfo.durationUnits}{" "}
                {pricingInfo.unitName})
              </dd>
            </div>
            <div className="flex justify-between gap-4 pt-2 text-base sm:text-lg font-bold">
              <dt className="text-gold-300">Estimasi total biaya</dt>
              <dd className="text-gold-300 text-right">
                {pricingInfo.estimatedTotal
                  ? formatRupiah(pricingInfo.estimatedTotal)
                  : "Sesuai penawaran admin"}
              </dd>
            </div>
          </dl>
        ) : null}

        {pricingError && (
          <div
            role="alert"
            className="p-3.5 bg-amber-950 border border-amber-500 text-amber-100 text-xs"
          >
            {pricingError}
          </div>
        )}

        {/* Checkbox Terms Agreement */}
        <div className="pt-2">
          <label
            htmlFor="acceptedTerms"
            className="flex items-start gap-3 select-none"
          >
            <input
              id="acceptedTerms"
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              required
              className="w-4 h-4 mt-1 accent-gold-500 bg-brand-900 border-brand-600 shrink-0"
            />
            <span className="text-xs text-brand-200 leading-relaxed">
              Saya telah membaca dan menyetujui{" "}
              <Link
                href="/syarat-ketentuan"
                target="_blank"
                className="text-gold-300 underline hover:text-white"
              >
                Syarat &amp; Ketentuan Rental
              </Link>{" "}
              serta{" "}
              <Link
                href="/kebijakan-privasi"
                target="_blank"
                className="text-gold-300 underline hover:text-white"
              >
                Kebijakan Privasi
              </Link>{" "}
              TJ Rentcar. Saya memahami booking ini berstatus{" "}
              <strong>Pending</strong> sampai diverifikasi admin.
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={submitting || (pricingInfo && !pricingInfo.available)}
          className="w-full min-h-[48px] py-3.5 px-6 rounded-lg bg-gold-500 hover:bg-gold-400 active:bg-gold-600 disabled:opacity-50 text-brand-950 font-bold text-sm sm:text-base transition-colors flex items-center justify-center gap-2"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Memproses permintaan booking...</span>
            </>
          ) : (
            <span>Kirim Permintaan Booking</span>
          )}
        </button>
      </div>
    </form>
  );
}
