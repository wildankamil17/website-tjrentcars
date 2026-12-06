import Link from "next/link";
import { Metadata } from "next";
import { Camera, Car, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RevealText } from "@/components/ui/RevealText";
import { Vehicle } from "@/types";
import { getAssetUrl } from "@/lib/asset-url";

export const metadata: Metadata = {
  title: "Galeri Armada & Operasional | TJ Rentcar Jakarta",
  description:
    "Galeri foto armada matic dan dokumentasi operasional pool TJ Rentcar di Tanjung Barat, Jagakarsa, Jakarta Selatan.",
  alternates: {
    canonical: "/galeri",
  },
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

async function getVehicles(): Promise<Vehicle[]> {
  try {
    const res = await fetch(`${API_BASE}/public/vehicles?limit=24`, {
      next: { revalidate: 120 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data || [];
  } catch {
    return [];
  }
}

export default async function GaleriPage() {
  const vehicles = await getVehicles();
  const vehiclePhotos = vehicles
    .map((v) => {
      const rawUrl = v.primaryImage?.url || v.images?.[0]?.url || "";
      const url = getAssetUrl(rawUrl);
      if (!url) return null;
      return {
        id: v.id,
        slug: v.slug,
        name: v.name,
        category: v.category || "Armada",
        url,
        alt: v.primaryImage?.altText || `Armada ${v.name} TJ Rentcar Jakarta`,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const breadcrumbs = [{ name: "Galeri", item: "/galeri" }];

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      <section className="relative bg-brand-950 text-white border-b border-brand-800 py-10 sm:py-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 tj-showroom-grid pointer-events-none"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-gold-300 mb-2">
              Dokumentasi &amp; Armada Resmi
            </p>
            <RevealText
              as="h1"
              immediate
              className="font-display tj-display-page font-bold text-white"
            >
              Galeri Armada TJ Rentcar
            </RevealText>
            <p className="text-sm sm:text-base text-brand-200 mt-3 leading-relaxed">
              Potret unit matic, operasional pool Tanjung Barat, Jagakarsa,
              serta kesiapan kendaraan sebelum serah terima kepada pelanggan.
            </p>
          </div>
          <Link
            href="/booking"
            className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-lg bg-gold-500 hover:bg-gold-400 text-brand-950 text-xs sm:text-sm font-bold transition-colors shrink-0"
          >
            Booking Unit Sekarang
          </Link>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Highlight Showroom & Leadership Photos */}
        <section className="space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-gold-700">
            <Camera className="w-4 h-4" aria-hidden="true" />
            <span>Sorotan Pool &amp; Manajemen</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <figure className="md:col-span-7 bg-white rounded-xl border border-brand-200 overflow-hidden shadow-sm">
              <div className="aspect-[16/9] bg-brand-950 overflow-hidden">
                <img
                  src="/brand/hero-fleet.jpg"
                  alt="Deretan armada rental mobil TJ Rentcar Jakarta"
                  width={1280}
                  height={720}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 border-t border-brand-100">
                <p className="font-display text-sm font-bold text-brand-950">
                  Lineup Armada TJ Rentcar Jakarta
                </p>
                <p className="text-xs text-brand-600 mt-0.5">
                  Pilihan City Car, MPV, hingga SUV matic untuk sewa harian,
                  mingguan, dan bulanan.
                </p>
              </figcaption>
            </figure>

            <figure className="md:col-span-5 bg-white rounded-xl border border-brand-200 overflow-hidden shadow-sm">
              <div className="aspect-[4/3] md:aspect-[16/11] bg-brand-100 overflow-hidden">
                <img
                  src="/brand/direktur-utama.jpg"
                  alt="Direktur Utama TJ Rentcar PT. TJB Nusantara Rental Car"
                  width={960}
                  height={720}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="p-4 border-t border-brand-100">
                <p className="font-display text-sm font-bold text-brand-950">
                  Direktur Utama &mdash; PT. TJB Nusantara Rental Car
                </p>
                <p className="text-xs text-brand-600 mt-0.5">
                  Pool Tanjung Barat, Jagakarsa, Jakarta Selatan.
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Vehicle Photos from Database */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-brand-950">
                Foto Unit Katalog
              </h2>
              <p className="text-sm text-brand-600 mt-1">
                Klik foto unit untuk melihat detail spesifikasi dan tarif sewa.
              </p>
            </div>
            <Link
              href="/mobil"
              className="text-xs font-semibold text-brand-950 hover:text-gold-700"
            >
              Lihat Semua Katalog &rarr;
            </Link>
          </div>

          {vehiclePhotos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {vehiclePhotos.map((item) => (
                <Link
                  key={item.id}
                  href={`/mobil/${item.slug}`}
                  className="group bg-white rounded-xl border border-brand-200 hover:border-gold-500 overflow-hidden shadow-sm transition-all"
                >
                  <div className="aspect-[16/10] bg-brand-50 overflow-hidden border-b border-brand-100">
                    <img
                      src={item.url}
                      alt={item.alt}
                      width={800}
                      height={500}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-bold text-brand-950">
                        {item.name}
                      </p>
                      <p className="text-xs text-brand-600">{item.category}</p>
                    </div>
                    <span className="text-xs font-semibold text-gold-700">
                      Detail &rarr;
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-brand-200 bg-brand-50 p-8 text-center space-y-3">
              <Car
                className="w-8 h-8 text-brand-600 mx-auto"
                aria-hidden="true"
              />
              <p className="font-display text-base font-bold text-brand-950">
                Foto Unit Katalog Dapat Diunggah Melalui Admin
              </p>
              <p className="text-xs sm:text-sm text-brand-600 max-w-lg mx-auto">
                Seluruh daftar unit Katalog 2026 beserta tarif harian, mingguan,
                dan bulanan tetap tersedia di halaman katalog armada.
              </p>
              <div className="pt-1">
                <Link
                  href="/mobil"
                  className="inline-flex items-center justify-center min-h-[42px] px-5 rounded-lg bg-brand-950 text-white text-xs font-semibold"
                >
                  Buka Katalog Armada
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* Pool Info Strip */}
        <section className="rounded-xl border border-brand-200 bg-brand-50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <MapPin
              className="w-5 h-5 text-gold-700 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p className="font-display text-sm font-bold text-brand-950">
                Kunjungi Pool TJ Rentcar
              </p>
              <p className="text-xs text-brand-600 mt-0.5">
                Jl. Muara 2 RT02/03 No.24 Tanjung Barat, Jagakarsa, Jakarta
                Selatan
              </p>
            </div>
          </div>
          <a
            href="https://maps.app.goo.gl/z2ZCKKCKM9ZP64tQ9"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[42px] px-4 rounded-lg bg-white border border-brand-300 hover:border-brand-950 text-xs font-semibold text-brand-950 shrink-0"
          >
            Buka Google Maps
          </a>
        </section>
      </div>
    </div>
  );
}
