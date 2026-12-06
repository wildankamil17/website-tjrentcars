import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { getAssetUrl } from "@/lib/asset-url";

interface Props {
  params: { slug: string };
}

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

const SEO_CONFIG: Record<
  string,
  { title: string; description: string; h1: string; targetKeyword: string }
> = {
  "dengan-sopir": {
    title: "Rental Mobil dengan Sopir Jakarta | TJ Rentcar",
    description:
      "Cari rental mobil dengan sopir di Jakarta untuk perjalanan pribadi, keluarga, atau bisnis. Lihat pilihan armada, ketentuan, dan ajukan booking ke TJ Rentcar.",
    h1: "Rental mobil dengan sopir di Jakarta",
    targetKeyword: "rental mobil dengan sopir Jakarta",
  },
  "lepas-kunci": {
    title: "Rental Mobil Lepas Kunci Jakarta | TJ Rentcar",
    description:
      "Butuh mobil tanpa sopir di Jakarta? Pelajari pilihan armada, persyaratan, durasi sewa, dan proses booking lepas kunci TJ Rentcar.",
    h1: "Rental mobil lepas kunci di Jakarta",
    targetKeyword: "rental mobil lepas kunci Jakarta",
  },
  "sewa-harian": {
    title: "Sewa Mobil Harian Jakarta | TJ Rentcar",
    description:
      "Temukan pilihan sewa mobil harian di Jakarta dari TJ Rentcar. Cek tarif, durasi, pilihan layanan, dan ketersediaan kendaraan.",
    h1: "Sewa mobil harian di Jakarta",
    targetKeyword: "sewa mobil harian Jakarta",
  },
  "sewa-mingguan": {
    title: "Rental Mobil Mingguan Jakarta | TJ Rentcar",
    description:
      "Butuh kendaraan selama beberapa hari? Lihat pilihan rental mobil mingguan TJ Rentcar di Jakarta, ketentuan sewa, dan cara pemesanannya.",
    h1: "Rental mobil mingguan di Jakarta",
    targetKeyword: "rental mobil mingguan Jakarta",
  },
  "sewa-bulanan": {
    title: "Rental Mobil Bulanan Jakarta | TJ Rentcar",
    description:
      "Cari rental mobil bulanan di Jakarta untuk kebutuhan kerja atau operasional. Tinjau pilihan armada, tarif, dan ketentuan dari TJ Rentcar.",
    h1: "Rental mobil bulanan di Jakarta",
    targetKeyword: "rental mobil bulanan Jakarta",
  },
  "antar-jemput-bandara": {
    title: "Antar Jemput Bandara dari Jakarta | TJ Rentcar",
    description:
      "Atur perjalanan menuju atau dari bandara dengan TJ Rentcar. Periksa bandara yang dilayani, area penjemputan, tarif, dan cara booking.",
    h1: "Layanan antar jemput bandara dari Jakarta",
    targetKeyword: "antar jemput bandara dari Jakarta",
  },
  "perjalanan-luar-kota": {
    title: "Rental Mobil Perjalanan Luar Kota dari Jakarta | TJ Rentcar",
    description:
      "Rencanakan perjalanan luar kota dengan keberangkatan dari Jakarta. Tanyakan rute yang dilayani, pilihan mobil, ketentuan perjalanan, dan estimasi biaya.",
    h1: "Rental mobil untuk perjalanan luar kota dari Jakarta",
    targetKeyword: "rental mobil luar kota dari Jakarta",
  },
};

async function getServiceDetail(slug: string) {
  try {
    const res = await fetch(`${API_BASE}/public/services/${slug}`, {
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
  const service = await getServiceDetail(params.slug);
  const fallbackSeo = SEO_CONFIG[params.slug] || {
    title: `${service?.title || "Layanan Rental"} Jakarta | TJ Rentcar`,
    description:
      service?.shortDescription || "Layanan rental mobil di Jakarta.",
  };

  const title = service?.metaTitle || fallbackSeo.title;
  const description = service?.metaDescription || fallbackSeo.description;

  return {
    title,
    description,
    alternates: {
      canonical: `/layanan/${params.slug}`,
    },
    openGraph: {
      title,
      description,
      images: service?.ogImageUrl
        ? [{ url: getAssetUrl(service.ogImageUrl) }]
        : undefined,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const service = await getServiceDetail(params.slug);

  if (!service) {
    notFound();
  }

  const seo = SEO_CONFIG[params.slug] || {
    h1: service.title,
    targetKeyword: service.title,
  };

  const breadcrumbs = [
    { name: "Layanan", item: "/layanan" },
    { name: service.title, item: `/layanan/${service.slug}` },
  ];

  const isSelfDrive = service.slug === "lepas-kunci";

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      {/* Showroom Header */}
      <section className="bg-brand-950 text-white border-b border-brand-800 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold text-gold-300">
              Layanan TJ Rentcar Jakarta
            </p>
            <h1 className="font-display tj-display-page font-bold text-white">
              {seo.h1}
            </h1>
            <p className="text-sm sm:text-base text-brand-200 leading-relaxed">
              {service.shortDescription || service.description}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-10">
            <div className="bg-white rounded-xl border border-brand-200 p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-xl font-semibold text-brand-950 pb-3 border-b border-brand-200">
                Rincian layanan
              </h2>
              <div className="text-sm text-brand-700 leading-relaxed space-y-4 whitespace-pre-line">
                {service.description}
              </div>

              <div className="pt-5 border-t border-brand-200">
                <h3 className="text-sm font-semibold text-brand-950 mb-3">
                  Ketentuan dan standar layanan
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-brand-700">
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 bg-gold-500 mt-2 shrink-0"
                    />
                    <span>Unit dibersihkan dan diperiksa sebelum jalan.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 bg-gold-500 mt-2 shrink-0"
                    />
                    <span>
                      {isSelfDrive
                        ? "Wajib verifikasi dokumen KTP dan SIM aktif oleh admin."
                        : "Pengemudi menguasai rute Jakarta dan akses bandara."}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 bg-gold-500 mt-2 shrink-0"
                    />
                    <span>Koordinasi unit pengganti bila terjadi kendala teknis.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 bg-gold-500 mt-2 shrink-0"
                    />
                    <span>Jadwal dan tarif dikonfirmasi resmi oleh admin.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Available Vehicles */}
            {service.vehicles && service.vehicles.length > 0 && (
              <div className="space-y-5">
                <div className="flex justify-between items-end border-b border-brand-200 pb-4">
                  <h2 className="font-display text-2xl font-semibold text-brand-950">
                    Unit untuk {service.title}
                  </h2>
                  <Link
                    href="/mobil"
                    className="text-xs font-semibold text-brand-950 underline decoration-gold-500 underline-offset-4 hover:text-gold-700"
                  >
                    Semua armada
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {service.vehicles.map((v: any) => (
                    <VehicleCard key={v.id} vehicle={v} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar CTA */}
          <div className="lg:col-span-4">
            <div className="bg-brand-50 rounded-xl border border-brand-200 p-6 space-y-5 lg:sticky lg:top-24">
              <h2 className="font-display text-xl font-semibold text-brand-950">
                Pesan {service.title}
              </h2>
              <p className="text-xs sm:text-sm text-brand-600 leading-relaxed">
                Pilih unit kendaraan dan tentukan jadwal penjemputan melalui
                formulir pemesanan online.
              </p>

              <Link
                href={
                  isSelfDrive
                    ? "/booking?serviceType=SELF_DRIVE"
                    : "/booking?serviceType=WITH_DRIVER"
                }
                className="w-full min-h-[48px] flex items-center justify-center py-3 px-4 rounded-lg bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-brand-950 font-bold text-sm transition-colors"
              >
                Ajukan Booking Online
              </Link>

              <div className="pt-4 border-t border-brand-200 text-xs text-brand-600 leading-relaxed">
                Setiap reservasi baru tercatat dengan status{" "}
                <strong className="text-brand-950">Pending</strong> dan
                diperiksa ketersediaannya oleh admin sebelum dikonfirmasi.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
