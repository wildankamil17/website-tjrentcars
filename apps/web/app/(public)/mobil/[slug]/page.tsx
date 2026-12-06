import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Car } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { AvailabilityChecker } from "@/components/vehicles/AvailabilityChecker";
import { Vehicle } from "@/types";
import { formatRupiah } from "@/lib/formatters";
import { getAssetUrl } from "@/lib/asset-url";

interface Props {
  params: { slug: string };
}

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

async function getVehicle(slug: string): Promise<Vehicle | null> {
  try {
    const res = await fetch(`${API_BASE}/public/vehicles/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const vehicle = await getVehicle(params.slug);
  if (!vehicle) {
    return { title: "Mobil Tidak Ditemukan | TJ Rentcar" };
  }

  const title =
    vehicle.metaTitle ||
    `${vehicle.name} Jakarta | Harga dan Spesifikasi - TJ Rentcar`;
  const description =
    vehicle.metaDescription ||
    `Sewa mobil ${vehicle.name} di Jakarta. Cek tarif harian, mingguan, bulanan, ketersediaan unit, dan ajukan pemesanan di TJ Rentcar.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/mobil/${vehicle.slug}`,
    },
    openGraph: {
      title,
      description,
      images: vehicle.ogImageUrl
        ? [{ url: getAssetUrl(vehicle.ogImageUrl) }]
        : undefined,
    },
  };
}

export default async function VehicleDetailPage({ params }: Props) {
  const vehicle = await getVehicle(params.slug);

  if (!vehicle) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Pilihan Mobil", item: "/mobil" },
    { name: vehicle.name, item: `/mobil/${vehicle.slug}` },
  ];

  const rawPrimaryPhoto = vehicle.primaryImage?.url || vehicle.images?.[0]?.url;
  const primaryPhoto = getAssetUrl(rawPrimaryPhoto);

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="pb-5 border-b border-brand-200">
              <p className="text-xs font-semibold text-gold-700 mb-1.5">
                {vehicle.brand}, {vehicle.category}
              </p>
              <h1 className="font-display tj-display-page font-semibold text-brand-950">
                {vehicle.name}
              </h1>
            </div>

            {/* Main Photo */}
            <div className="rounded-xl border border-brand-200 bg-brand-50 aspect-[16/10] overflow-hidden relative">
              {primaryPhoto ? (
                <img
                  src={primaryPhoto}
                  alt={
                    vehicle.primaryImage?.altText ||
                    `Tampak armada ${vehicle.name} TJ Rentcar`
                  }
                  width={960}
                  height={600}
                  className="w-full h-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-brand-500 px-6 text-center">
                  <Car
                    className="w-10 h-10 text-brand-400 mb-2.5"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium">
                    Foto unit sedang diperbarui admin
                  </span>
                </div>
              )}
            </div>

            {/* Additional Photo Gallery */}
            {vehicle.images && vehicle.images.length > 1 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {vehicle.images.map((img) => (
                  <div
                    key={img.id}
                    className="overflow-hidden border border-brand-200 aspect-[4/3] bg-brand-50"
                  >
                    <img
                      src={getAssetUrl(img.url)}
                      alt={img.altText || vehicle.name}
                      width={480}
                      height={360}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Specifications Ledger */}
            <div className="bg-brand-50 rounded-xl border border-brand-200 p-6">
              <h2 className="font-display text-lg font-semibold text-brand-950 mb-4 pb-3 border-b border-brand-200">
                Spesifikasi kendaraan
              </h2>
              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6 text-sm tabular-nums">
                <div>
                  <dt className="text-xs text-brand-500">Kapasitas</dt>
                  <dd className="font-semibold text-brand-950 mt-0.5">
                    {vehicle.seats ? `${vehicle.seats} penumpang` : "-"}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-brand-500">Transmisi</dt>
                  <dd className="font-semibold text-brand-950 mt-0.5">
                    {vehicle.transmission === "AUTOMATIC"
                      ? "Otomatis (Matic)"
                      : vehicle.transmission === "MANUAL"
                      ? "Manual"
                      : "-"}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-brand-500">Bahan bakar</dt>
                  <dd className="font-semibold text-brand-950 mt-0.5">
                    {vehicle.fuelType || "Bensin"}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-brand-500">Jumlah pintu</dt>
                  <dd className="font-semibold text-brand-950 mt-0.5">
                    {vehicle.doors ? `${vehicle.doors} pintu` : "-"}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-brand-500">Kapasitas bagasi</dt>
                  <dd className="font-semibold text-brand-950 mt-0.5">
                    {vehicle.luggageCapacity || "-"}
                  </dd>
                </div>

                {vehicle.year && (
                  <div>
                    <dt className="text-xs text-brand-500">Tahun unit</dt>
                    <dd className="font-semibold text-brand-950 mt-0.5">
                      {vehicle.year}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Features */}
            {vehicle.features && vehicle.features.length > 0 && (
              <div>
                <h2 className="font-display text-lg font-semibold text-brand-950 mb-3">
                  Fitur dan fasilitas
                </h2>
                <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {vehicle.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-xs sm:text-sm text-brand-800 bg-white border border-brand-200 px-3 py-2"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 bg-gold-500 shrink-0"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Description */}
            {vehicle.description && (
              <div>
                <h2 className="font-display text-lg font-semibold text-brand-950 mb-2">
                  Deskripsi unit
                </h2>
                <p className="text-sm text-brand-600 leading-relaxed whitespace-pre-line">
                  {vehicle.description}
                </p>
              </div>
            )}

            {/* Rates Table */}
            {vehicle.rates && vehicle.rates.length > 0 && (
              <div>
                <h2 className="font-display text-lg font-semibold text-brand-950 mb-3">
                  Daftar tarif sewa resmi
                </h2>
                <div className="overflow-x-auto rounded-xl border border-brand-200">
                  <table className="w-full text-left text-xs sm:text-sm tabular-nums">
                    <thead className="bg-brand-950 text-white font-semibold">
                      <tr>
                        <th className="p-3.5">Layanan</th>
                        <th className="p-3.5">Durasi</th>
                        <th className="p-3.5">Tarif (IDR)</th>
                        <th className="p-3.5">Keterangan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brand-200 bg-white">
                      {vehicle.rates.map((rate) => (
                        <tr key={rate.id} className="hover:bg-brand-50">
                          <td className="p-3.5 font-semibold text-brand-950">
                            {rate.serviceType === "WITH_DRIVER"
                              ? "Dengan sopir"
                              : "Lepas kunci"}
                          </td>
                          <td className="p-3.5 text-brand-600">
                            {rate.billingUnit === "DAILY"
                              ? "Harian (24 jam)"
                              : rate.billingUnit === "WEEKLY"
                              ? "Mingguan (7 hari)"
                              : "Bulanan (30 hari)"}
                          </td>
                          <td className="p-3.5 font-bold text-brand-950">
                            {formatRupiah(rate.amount)}
                          </td>
                          <td className="p-3.5 text-brand-600 text-xs">
                            {rate.notes || "Sesuai ketentuan"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-5">
              <AvailabilityChecker
                vehicleId={vehicle.id}
                vehicleName={vehicle.name}
              />

              <div className="bg-brand-50 rounded-xl border border-brand-200 p-5 text-xs text-brand-700 space-y-3">
                <h2 className="font-semibold text-sm text-brand-950">
                  Ketentuan reservasi TJ Rentcar
                </h2>
                <ul className="space-y-1.5 list-disc list-inside text-brand-600 leading-relaxed">
                  <li>
                    Booking baru dicatat dengan status Pending sampai
                    dikonfirmasi admin.
                  </li>
                  <li>
                    Sewa lepas kunci mewajibkan verifikasi KTP dan SIM aktif.
                  </li>
                  <li>
                    Kabin dan kondisi kendaraan diperiksa sebelum serah terima.
                  </li>
                </ul>
                <div className="pt-2 border-t border-brand-200">
                  <Link
                    href={`/booking?vehicleId=${vehicle.id}`}
                    className="inline-flex items-center min-h-[44px] text-xs font-semibold text-brand-950 underline decoration-gold-500 underline-offset-4 hover:text-gold-700"
                  >
                    Langsung ke formulir booking
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
