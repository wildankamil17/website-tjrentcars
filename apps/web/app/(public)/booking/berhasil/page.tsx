import { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import {
  formatRupiah,
  formatDateTime,
  buildWhatsAppLink,
} from "@/lib/formatters";

export const metadata: Metadata = {
  title: "Permintaan Booking Berhasil | TJ Rentcar Jakarta",
  description:
    "Permintaan booking rental mobil Anda telah tercatat dan sedang menunggu konfirmasi admin TJ Rentcar.",
  robots: {
    index: false,
    follow: true,
  },
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

async function getSettings() {
  try {
    const res = await fetch(`${API_BASE}/public/settings`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch {
    return null;
  }
}

export default async function BookingSuccessPage({
  searchParams,
}: {
  searchParams: {
    code?: string;
    vehicle?: string;
    pickup?: string;
    return?: string;
    total?: string;
  };
}) {
  const settings = await getSettings();
  const bookingCode = searchParams.code || "TJ-PENDING";
  const vehicleName = searchParams.vehicle || "Armada TJ Rentcar";
  const pickupAt = searchParams.pickup
    ? formatDateTime(searchParams.pickup)
    : "-";
  const returnAt = searchParams.return
    ? formatDateTime(searchParams.return)
    : "-";
  const totalAmount = searchParams.total
    ? parseInt(searchParams.total, 10)
    : null;

  const waNumber = settings?.whatsappNumber || "6289655195880";
  const totalText =
    totalAmount !== null && !Number.isNaN(totalAmount)
      ? `\nEstimasi Total: ${formatRupiah(totalAmount)}`
      : "";
  const waMessage = `Halo Admin TJ Rentcar, saya baru saja mengajukan booking melalui website.\nKode Booking: ${bookingCode}\nUnit: ${vehicleName}\nJadwal Jemput: ${pickupAt}\nJadwal Selesai: ${returnAt}${totalText}\nMohon konfirmasi ketersediaan unitnya.`;
  const waLink = buildWhatsAppLink(waNumber, waMessage);

  return (
    <div className="bg-brand-50 py-12 sm:py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-xl border border-brand-200 p-6 sm:p-10 space-y-6">
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-brand-200">
            <BrandLogo logoUrl={settings?.logoUrl} surface="light" size="sm" />
            <span className="px-3 py-1 bg-amber-50 border border-amber-300 text-amber-950 text-xs font-semibold">
              Status: Menunggu Konfirmasi (Pending)
            </span>
          </div>

          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-brand-950">
              Permintaan booking telah dicatat
            </h1>
            <p className="text-sm text-brand-600 mt-2 leading-relaxed">
              Terima kasih. Data reservasi Anda telah tersimpan. Admin TJ
              Rentcar akan memeriksa ketersediaan fisik kendaraan dan
              menghubungi Anda.
            </p>
          </div>

          {/* Booking Receipt Ledger */}
          <dl className="bg-brand-50 rounded-xl border border-brand-200 p-5 space-y-3 text-xs sm:text-sm tabular-nums">
            <div className="flex justify-between items-baseline pb-3 border-b border-brand-200">
              <dt className="font-semibold text-brand-700">Kode booking</dt>
              <dd className="text-base font-bold text-brand-950 font-mono tracking-wider">
                {bookingCode}
              </dd>
            </div>

            <div className="flex justify-between gap-4">
              <dt className="text-brand-600">Armada</dt>
              <dd className="font-semibold text-brand-950 text-right">
                {vehicleName}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-brand-600">Jadwal jemput</dt>
              <dd className="font-semibold text-brand-950 text-right">
                {pickupAt}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-brand-600">Jadwal selesai</dt>
              <dd className="font-semibold text-brand-950 text-right">
                {returnAt}
              </dd>
            </div>
            {totalAmount !== null && !Number.isNaN(totalAmount) && (
              <div className="flex justify-between pt-3 border-t border-brand-200 text-sm sm:text-base font-bold text-brand-950">
                <dt>Estimasi biaya</dt>
                <dd>{formatRupiah(totalAmount)}</dd>
              </div>
            )}
          </dl>

          {/* Actions */}
          <div className="space-y-3 pt-1">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] flex items-center justify-center py-3 px-6 rounded-lg bg-wa-600 hover:bg-wa-700 text-white font-semibold text-sm transition-colors"
            >
              Kirim Ringkasan ke WhatsApp Admin
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href="/"
                className="flex items-center justify-center min-h-[44px] py-2.5 px-4 rounded-lg border border-brand-200 text-brand-950 hover:border-brand-950 hover:bg-brand-50 text-xs font-semibold transition-colors"
              >
                Kembali ke Beranda
              </Link>
              <Link
                href="/mobil"
                className="flex items-center justify-center min-h-[44px] py-2.5 px-4 rounded-lg bg-brand-950 hover:bg-brand-800 text-white text-xs font-semibold transition-colors"
              >
                Lihat Katalog Mobil
              </Link>
            </div>
          </div>

          <p className="text-xs text-brand-500 leading-relaxed pt-2 border-t border-brand-100">
            Catatan: Permintaan booking baru belum mengunci kendaraan secara
            permanen sampai admin memverifikasi ketersediaan dan menyetujui
            jadwal.
          </p>
        </div>
      </div>
    </div>
  );
}
