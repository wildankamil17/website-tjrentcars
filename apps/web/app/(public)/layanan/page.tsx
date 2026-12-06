import { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ServiceItem } from "@/types";

export const metadata: Metadata = {
  title: "Layanan Rental Mobil Jakarta | TJ Rentcar",
  description:
    "Pilihan layanan rental mobil di Jakarta: dengan sopir, lepas kunci, sewa harian, mingguan, bulanan, antar jemput bandara, dan perjalanan luar kota.",
  alternates: {
    canonical: "/layanan",
  },
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

async function getServices(): Promise<ServiceItem[]> {
  try {
    const res = await fetch(`${API_BASE}/public/services`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export default async function ServicesPage() {
  const services = await getServices();

  const breadcrumbs = [{ name: "Layanan Rental", item: "/layanan" }];

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-brand-950 text-white border-b border-brand-800 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display tj-display-page font-bold text-white max-w-3xl">
            Layanan Rental Mobil Jakarta
          </h1>
          <p className="text-sm sm:text-base text-brand-200 mt-3 max-w-2xl leading-relaxed">
            Pilih skema sewa berdasarkan durasi dan kebutuhan perjalanan Anda di
            DKI Jakarta, akses bandara, maupun perjalanan luar kota.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {services.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.slug}
                className="bg-white rounded-xl border border-brand-200 hover:border-brand-950 p-6 flex flex-col justify-between gap-5 transition-colors"
              >
                <div className="space-y-3">
                  <h2 className="font-display text-xl font-bold text-brand-950">
                    <Link
                      href={`/layanan/${service.slug}`}
                      className="hover:text-gold-700 transition-colors"
                    >
                      {service.title}
                    </Link>
                  </h2>
                  {service.totalVehicles ? (
                    <p className="text-xs font-semibold text-gold-700 tabular-nums">
                      {service.totalVehicles} pilihan unit tersedia
                    </p>
                  ) : null}
                  <p className="text-sm text-brand-600 leading-relaxed">
                    {service.shortDescription ||
                      (service.description
                        ? service.description.substring(0, 160)
                        : "")}
                  </p>
                </div>
                <div className="pt-4 border-t border-brand-100">
                  <Link
                    href={`/layanan/${service.slug}`}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-brand-950 text-brand-950 hover:bg-brand-950 hover:text-white text-xs font-semibold transition-colors"
                  >
                    Lihat Ketentuan
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-brand-50 rounded-xl border border-brand-200 p-10 text-center max-w-lg mx-auto">
            <h2 className="font-display text-lg font-bold text-brand-950">
              Daftar layanan sedang diperbarui
            </h2>
            <p className="text-sm text-brand-600 mt-2 mb-5">
              Hubungi admin kami untuk menanyakan paket harian, mingguan,
              bulanan, atau antar jemput bandara.
            </p>
            <Link
              href="/kontak"
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-brand-950 text-white text-xs font-semibold hover:bg-brand-800 transition-colors"
            >
              Hubungi Admin
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
