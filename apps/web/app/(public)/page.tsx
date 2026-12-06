import Link from "next/link";
import { Metadata } from "next";
import {
  ArrowRight,
  Car,
  MapPin,
  ShieldCheck,
  Clock,
  Plus,
  Star,
} from "lucide-react";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { RevealText } from "@/components/ui/RevealText";
import { OfficeLocationMap } from "@/components/location/OfficeLocationMap";
import { Vehicle, ServiceItem, FAQ, Article, SiteSettings } from "@/types";
import { buildWhatsAppLink, formatDate, formatRupiah } from "@/lib/formatters";
import { getAssetUrl } from "@/lib/asset-url";
import {
  GOOGLE_MAPS_PROFILE,
  GOOGLE_MAPS_REVIEWS,
} from "@/lib/google-reviews";

export const metadata: Metadata = {
  title: "Rental Mobil Jakarta | TJ Rentcar",
  description:
    "Rental mobil Jakarta dengan sopir dan lepas kunci. Paket harian, mingguan, bulanan, antar jemput bandara & luar kota.",
  alternates: {
    canonical: "/",
  },
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

interface PublicTestimonial {
  id: string;
  customerName: string;
  rating?: number | null;
  review: string;
}

async function getHomeData(): Promise<{
  vehicles: Vehicle[];
  services: ServiceItem[];
  faqs: FAQ[];
  articles: Article[];
  testimonials: PublicTestimonial[];
  settings: SiteSettings | null;
}> {
  try {
    const [
      vehiclesRes,
      servicesRes,
      faqsRes,
      articlesRes,
      testimonialsRes,
      settingsRes,
    ] = await Promise.all([
      fetch(`${API_BASE}/public/vehicles?limit=6`, {
        next: { revalidate: 60 },
      }).catch(() => null),
      fetch(`${API_BASE}/public/services`, {
        next: { revalidate: 300 },
      }).catch(() => null),
      fetch(`${API_BASE}/public/faqs`, {
        next: { revalidate: 300 },
      }).catch(() => null),
      fetch(`${API_BASE}/public/articles?limit=3`, {
        next: { revalidate: 120 },
      }).catch(() => null),
      fetch(`${API_BASE}/public/testimonials`, {
        next: { revalidate: 300 },
      }).catch(() => null),
      fetch(`${API_BASE}/public/settings`, {
        next: { revalidate: 300 },
      }).catch(() => null),
    ]);

    const vehiclesJson =
      vehiclesRes && vehiclesRes.ok ? await vehiclesRes.json() : null;
    const servicesJson =
      servicesRes && servicesRes.ok ? await servicesRes.json() : null;
    const faqsJson = faqsRes && faqsRes.ok ? await faqsRes.json() : null;
    const articlesJson =
      articlesRes && articlesRes.ok ? await articlesRes.json() : null;
    const testimonialsJson =
      testimonialsRes && testimonialsRes.ok ? await testimonialsRes.json() : null;
    const settingsJson =
      settingsRes && settingsRes.ok ? await settingsRes.json() : null;

    return {
      vehicles: vehiclesJson?.data || [],
      services: servicesJson?.data || [],
      faqs: faqsJson?.data || [],
      articles: articlesJson?.data || [],
      testimonials: testimonialsJson?.data || [],
      settings: settingsJson?.data || null,
    };
  } catch {
    return {
      vehicles: [],
      services: [],
      faqs: [],
      articles: [],
      testimonials: [],
      settings: null,
    };
  }
}

export default async function HomePage() {
  const { vehicles, services, faqs, articles, testimonials, settings } =
    await getHomeData();

  const featuredVehicle =
    vehicles.find((v) => v.primaryImage?.url || v.images?.[0]?.url) || null;
  const featuredPhotoUrl = featuredVehicle
    ? getAssetUrl(
        featuredVehicle.primaryImage?.url || featuredVehicle.images?.[0]?.url
      )
    : "";
  const heroBgUrl = featuredPhotoUrl || "/brand/hero-fleet.jpg";

  const waNumber = settings?.whatsappNumber || "6289655195880";
  const waLink = buildWhatsAppLink(
    waNumber,
    "Halo TJ Rentcar, saya ingin menanyakan ketersediaan mobil rental di Jakarta."
  );
  const officeAddress =
    settings?.publicAddress ||
    "Jl. Muara 2 RT02/03 No.24 Tanjung Barat, Jagakarsa, Jakarta Selatan";
  const officeEmail = settings?.email || "tjrentcarjakarta@gmail.com";

  return (
    <div>
      {/* 1. HERO SHOWROOM OTOMOTIF WITH STAGGERED TEXT REVEAL */}
      <section className="relative bg-brand-950 text-white border-b border-brand-800 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 tj-showroom-grid pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(186,145,53,0.18),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.05),transparent_50%)] pointer-events-none"
        />
        <img
          src={heroBgUrl}
          alt=""
          aria-hidden="true"
          width={1600}
          height={900}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/90 to-brand-950/75 pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Brand Proposition & Animated Headlines (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <RevealText as="div" immediate delayMs={0}>
                <div className="inline-flex items-center gap-2.5 text-xs font-semibold text-gold-300">
                  <MapPin
                    className="w-4 h-4 text-gold-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Jakarta Selatan • PT. TJB Nusantara Rental Car</span>
                </div>
              </RevealText>

              <RevealText
                as="h1"
                immediate
                delayMs={90}
                className="font-display tj-display-hero font-bold text-white"
              >
                Sewa Mobil Jakarta Siap Jalan, Dengan Sopir atau Lepas Kunci
              </RevealText>

              <RevealText
                as="p"
                immediate
                delayMs={180}
                className="text-sm sm:text-base text-brand-200 leading-relaxed max-w-2xl"
              >
                Pilihan unit matic terawat untuk sewa harian, mingguan, bulanan,
                antar jemput bandara Soekarno-Hatta &amp; Halim, hingga
                perjalanan luar kota.
              </RevealText>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <Link
                  href="/booking"
                  className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-brand-950 font-bold text-sm transition-colors"
                >
                  Booking Sekarang
                </Link>
                <Link
                  href="/mobil"
                  className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg bg-brand-900 hover:bg-brand-800 text-white font-semibold text-sm border border-brand-700 transition-colors"
                >
                  Lihat Semua Armada
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-brand-800 text-xs text-brand-200">
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    className="w-4 h-4 text-gold-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Unit bersih &amp; cek rutin</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock
                    className="w-4 h-4 text-gold-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Jadwal jemput tepat waktu</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin
                    className="w-4 h-4 text-gold-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Pin titik jemput lewat peta</span>
                </div>
              </div>
            </div>

            {/* Right: Featured Vehicle Showcase OR Quick-Booking Launcher (5 cols) */}
            <div className="lg:col-span-5">
              {featuredVehicle && featuredPhotoUrl ? (
                <div className="bg-brand-900 border border-brand-800 rounded-xl overflow-hidden shadow-lg">
                  <div className="relative aspect-[16/10] bg-brand-800">
                    <img
                      src={featuredPhotoUrl}
                      alt={
                        featuredVehicle.primaryImage?.altText ||
                        `Armada ${featuredVehicle.name} TJ Rentcar Jakarta`
                      }
                      width={960}
                      height={600}
                      loading="eager"
                      fetchPriority="high"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-brand-950/90 text-gold-300 border border-brand-700 text-xs font-semibold">
                      {featuredVehicle.category}
                    </span>
                  </div>
                  <div className="p-5 flex items-center justify-between gap-4 border-t border-brand-800">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-gold-300">
                        {featuredVehicle.brand}
                      </p>
                      <p className="font-display text-lg font-bold text-white truncate mt-0.5">
                        {featuredVehicle.name}
                      </p>
                      <p className="text-xs text-brand-200 tabular-nums mt-0.5">
                        {featuredVehicle.minRate
                          ? `Mulai ${formatRupiah(featuredVehicle.minRate)} /hari`
                          : "Hubungi admin untuk tarif"}
                      </p>
                    </div>
                    <Link
                      href={`/booking?vehicleId=${featuredVehicle.id}`}
                      className="shrink-0 inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg bg-gold-500 hover:bg-gold-400 text-brand-950 font-bold text-xs transition-colors"
                    >
                      Pesan Unit
                    </Link>
                  </div>
                </div>
              ) : (
                <form
                  action="/booking"
                  method="GET"
                  className="bg-brand-900 border border-brand-800 rounded-xl p-6 space-y-5"
                >
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-brand-800">
                    <BrandLogo surface="dark" size="md" />
                    <div className="text-right">
                      <p className="text-xs font-semibold text-gold-300">
                        Reservasi Cepat
                      </p>
                      <p className="font-display text-base font-bold text-white">
                        Mulai Pesan Mobil
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3.5">
                    <div>
                      <label
                        htmlFor="hero-service"
                        className="text-xs font-medium text-brand-200 block mb-1.5"
                      >
                        Pilihan layanan
                      </label>
                      <select
                        id="hero-service"
                        name="serviceType"
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-brand-950 border border-brand-700 text-sm text-white"
                      >
                        <option value="WITH_DRIVER">Rental dengan sopir</option>
                        <option value="SELF_DRIVE">Rental lepas kunci</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="hero-unit"
                        className="text-xs font-medium text-brand-200 block mb-1.5"
                      >
                        Paket durasi sewa
                      </label>
                      <select
                        id="hero-unit"
                        name="billingUnit"
                        className="w-full min-h-[44px] px-3.5 py-2 rounded-lg bg-brand-950 border border-brand-700 text-sm text-white"
                      >
                        <option value="DAILY">Sewa harian (24 jam)</option>
                        <option value="WEEKLY">Sewa mingguan (7 hari)</option>
                        <option value="MONTHLY">Sewa bulanan (30 hari)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] px-5 rounded-lg bg-gold-500 hover:bg-gold-400 active:bg-gold-600 text-brand-950 font-bold text-sm transition-colors"
                  >
                    Lanjut Pilih Mobil &amp; Titik Jemput
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Integrated Fleet Search Bar */}
          <form
            action="/mobil"
            method="GET"
            aria-label="Pencarian cepat armada"
            className="mt-10 bg-white text-brand-950 rounded-xl border border-brand-200 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
          >
            <div>
              <label
                htmlFor="quick-category"
                className="text-xs font-semibold text-brand-700 block mb-1.5"
              >
                Tipe kendaraan
              </label>
              <select
                id="quick-category"
                name="category"
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-brand-200 bg-brand-50 text-sm text-brand-950 focus:bg-white focus:border-brand-950"
              >
                <option value="">Semua tipe</option>
                <option value="City Car">City Car</option>
                <option value="MPV">MPV</option>
                <option value="Medium MPV">Medium MPV</option>
                <option value="SUV">SUV</option>
                <option value="Sedan">Sedan</option>
                <option value="Luxury">Luxury / Mewah</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="quick-transmission"
                className="text-xs font-semibold text-brand-700 block mb-1.5"
              >
                Transmisi
              </label>
              <select
                id="quick-transmission"
                name="transmission"
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-brand-200 bg-brand-50 text-sm text-brand-950 focus:bg-white focus:border-brand-950"
              >
                <option value="">Semua transmisi</option>
                <option value="AUTOMATIC">Matic (Otomatis)</option>
                <option value="MANUAL">Manual</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="quick-service"
                className="text-xs font-semibold text-brand-700 block mb-1.5"
              >
                Layanan
              </label>
              <select
                id="quick-service"
                name="serviceType"
                className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-brand-200 bg-brand-50 text-sm text-brand-950 focus:bg-white focus:border-brand-950"
              >
                <option value="">Semua layanan</option>
                <option value="WITH_DRIVER">Dengan sopir</option>
                <option value="SELF_DRIVE">Lepas kunci</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full min-h-[44px] px-5 py-2 rounded-lg bg-brand-950 hover:bg-brand-800 active:bg-brand-900 text-white font-semibold text-sm transition-colors"
              >
                Cari Armada
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 2. KATALOG ARMADA + KATEGORI CEPAT */}
      <section className="relative bg-brand-950 py-14 sm:py-16 overflow-hidden border-b border-brand-800">
        <img
          src="/brand/hero-fleet.jpg"
          alt=""
          aria-hidden="true"
          width={1600}
          height={900}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-brand-950/90 via-brand-950/80 to-brand-950/95 pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-6 mb-6 border-b border-brand-800">
            <div>
              <RevealText
                as="h2"
                className="font-display tj-display-section font-bold text-white"
              >
                Pilihan Mobil Rental Jakarta
              </RevealText>
              <p className="text-sm text-brand-200 mt-1.5">
                Bandingkan kapasitas, transmisi, dan tarif awal per hari.
              </p>
            </div>
            <Link
              href="/mobil"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg border border-brand-700 bg-brand-900/80 hover:border-gold-400 text-xs sm:text-sm font-semibold text-white transition-colors tabular-nums shrink-0"
            >
              <span>Semua armada ({vehicles.length})</span>
              <ArrowRight className="w-4 h-4 text-gold-400" aria-hidden="true" />
            </Link>
          </div>

          {/* Quick Category Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {[
              { label: "Semua Kategori", href: "/mobil" },
              { label: "City Car (Brio / Agya)", href: "/mobil?category=City%20Car" },
              { label: "MPV Keluarga", href: "/mobil?category=MPV" },
              { label: "Medium MPV (Innova)", href: "/mobil?category=Medium%20MPV" },
              { label: "SUV (Terios)", href: "/mobil?category=SUV" },
            ].map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                className="inline-flex items-center min-h-[38px] px-3.5 rounded-lg border border-brand-700 bg-brand-900/80 hover:border-gold-400 hover:bg-brand-800 text-xs font-semibold text-brand-100 transition-colors"
              >
                {cat.label}
              </Link>
            ))}
          </div>

          {vehicles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {vehicles.map((v) => (
                <VehicleCard key={v.id} vehicle={v} />
              ))}
            </div>
          ) : (
            <div className="bg-brand-50 rounded-xl border border-brand-200 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-brand-950 text-gold-400 flex items-center justify-center shrink-0">
                  <Car className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-brand-950">
                    Katalog armada sedang diperbarui
                  </h3>
                  <p className="text-sm text-brand-600 mt-1 max-w-xl">
                    Unit yang siap jalan untuk hari ini bisa ditanyakan langsung
                    ke admin atau langsung ajukan jadwal melalui formulir
                    booking.
                  </p>
                </div>
              </div>
              <Link
                href="/kontak"
                className="shrink-0 inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-brand-950 hover:bg-brand-800 text-white text-xs font-semibold transition-colors"
              >
                Hubungi Admin
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 3. TENTANG KAMI DI BERANDA */}
      <section className="bg-brand-50 border-y border-brand-200 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-brand-200 bg-white shadow-sm">
                <div className="aspect-[4/3] bg-brand-100 overflow-hidden">
                  <img
                    src="/brand/direktur-utama.jpg"
                    alt="Direktur Utama TJ Rentcar - PT. TJB Nusantara Rental Car"
                    width={960}
                    height={720}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-4 sm:p-5 border-t border-brand-200 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-sm font-bold text-brand-950">
                      Direktur Utama
                    </p>
                    <p className="text-xs text-brand-600 mt-0.5">
                      PT. TJB Nusantara Rental Car &bull; Tanjung Barat, Jakarta Selatan
                    </p>
                  </div>
                  <BrandLogo surface="light" size="sm" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-gold-700">
                Tentang TJ Rentcar
              </p>
              <RevealText
                as="h2"
                className="font-display tj-display-section font-bold text-brand-950"
              >
                Mitra Sewa Mobil Jakarta dengan Tarif Jelas dan Unit Terawat
              </RevealText>
              <p className="text-sm sm:text-base text-brand-600 leading-relaxed">
                Berlokasi di Tanjung Barat, Jagakarsa, Jakarta Selatan, TJ
                Rentcar melayani kebutuhan sewa mobil pribadi, keluarga, antar
                jemput bandara, hingga operasional perusahaan di area
                Jabodetabek dan luar kota.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="bg-white rounded-xl border border-brand-200 p-4">
                  <h3 className="font-display text-sm font-bold text-brand-950">
                    Armada Matic Tahun Muda
                  </h3>
                  <p className="text-xs text-brand-600 mt-1 leading-relaxed">
                    Pilihan City Car, MPV, Medium MPV, hingga SUV yang dirawat
                    berkala sebelum serah terima.
                  </p>
                </div>
                <div className="bg-white rounded-xl border border-brand-200 p-4">
                  <h3 className="font-display text-sm font-bold text-brand-950">
                    Fleksibel Sopir atau Lepas Kunci
                  </h3>
                  <p className="text-xs text-brand-600 mt-1 leading-relaxed">
                    Tersedia paket harian, mingguan, dan bulanan, serta jasa
                    driver dalam kota maupun luar kota.
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <Link
                  href="/tentang-kami"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-brand-950 hover:bg-brand-800 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  Selengkapnya Tentang Kami
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PILIHAN LAYANAN */}
      {services.length > 0 && (
        <section className="bg-white py-14 sm:py-16 border-b border-brand-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
              <div>
                <RevealText
                  as="h2"
                  className="font-display tj-display-section font-bold text-brand-950"
                >
                  Layanan Rental Sesuai Kebutuhan
                </RevealText>
                <p className="text-sm text-brand-600 mt-1.5 max-w-2xl">
                  Tersedia skema dengan sopir, lepas kunci, antar jemput
                  bandara, hingga sewa bulanan untuk perusahaan.
                </p>
              </div>
              <Link
                href="/layanan"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg bg-brand-50 border border-brand-200 hover:border-brand-950 text-xs font-semibold text-brand-950 transition-colors shrink-0"
              >
                Lihat Semua Layanan
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/layanan/${service.slug}`}
                  className="bg-brand-50 rounded-xl border border-brand-200 hover:border-brand-950 hover:bg-white p-6 flex flex-col justify-between gap-4 transition-colors group"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-950 text-gold-400 flex items-center justify-center">
                      <ServiceIcon slug={service.slug} className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-brand-950 group-hover:text-gold-700 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-brand-600 leading-relaxed line-clamp-2">
                      {service.shortDescription ||
                        (service.description
                          ? service.description.substring(0, 120)
                          : "")}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-brand-950 underline decoration-gold-500 underline-offset-4 group-hover:text-gold-700">
                    Detail &amp; syarat
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. TESTIMONI PELANGGAN & ULASAN GOOGLE MAPS */}
      <section className="bg-brand-50 border-b border-brand-200 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-gold-700 mb-2">
                <Star className="w-4 h-4 fill-gold-500 text-gold-500" aria-hidden="true" />
                <span>
                  Rating {GOOGLE_MAPS_PROFILE.rating} / 5 ({GOOGLE_MAPS_PROFILE.totalReviews} Ulasan Google Maps)
                </span>
              </div>
              <RevealText
                as="h2"
                className="font-display tj-display-section font-bold text-brand-950"
              >
                Ulasan Pelanggan TJ Rentcar
              </RevealText>
              <p className="text-sm text-brand-600 mt-1.5">
                Ulasan asli penyewa dari profil Google Maps resmi TJ Rent Car
                Tanjung Barat, Jakarta Selatan.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={GOOGLE_MAPS_PROFILE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-gold-500 hover:bg-gold-400 text-brand-950 text-xs font-bold transition-colors"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                Lihat Semua di Google Maps
              </a>
              <Link
                href="/ulasan"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-white hover:bg-brand-100 text-brand-950 border border-brand-200 text-xs font-semibold transition-colors"
              >
                Halaman Ulasan
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(testimonials.length > 0
              ? [
                  ...testimonials.map((t) => ({
                    id: t.id,
                    customerName: t.customerName,
                    rating: t.rating ?? 5,
                    review: t.review,
                    meta: "Pelanggan TJ Rentcar",
                  })),
                  ...GOOGLE_MAPS_REVIEWS.map((g) => ({
                    id: g.id,
                    customerName: g.customerName,
                    rating: g.rating,
                    review: g.review,
                    meta: `Google Maps • ${g.relativeTime}`,
                  })),
                ]
              : GOOGLE_MAPS_REVIEWS.map((g) => ({
                  id: g.id,
                  customerName: g.customerName,
                  rating: g.rating,
                  review: g.review,
                  meta: `Google Maps • ${g.relativeTime}`,
                }))
            )
              .slice(0, 6)
              .map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-xl border border-brand-200 hover:border-gold-500 transition-colors p-6 flex flex-col justify-between gap-4 shadow-sm"
                >
                  <div className="space-y-3">
                    {item.rating && item.rating > 0 ? (
                      <div
                        className="flex items-center gap-1 text-gold-500"
                        aria-label={`Rating ${item.rating} dari 5`}
                      >
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-4 h-4 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    ) : null}
                    <p className="text-sm text-brand-700 leading-relaxed">
                      &ldquo;{item.review}&rdquo;
                    </p>
                  </div>
                  <div className="pt-3 border-t border-brand-100 flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-brand-950">
                      {item.customerName}
                    </p>
                    <span className="text-[11px] font-medium text-brand-500">
                      {item.meta}
                    </span>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* 6. CARA SEWA CEPAT */}
      <section className="bg-white py-14 sm:py-16 border-b border-brand-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <RevealText
                as="h2"
                className="font-display tj-display-section font-bold text-brand-950"
              >
                Alur Booking TJ Rentcar
              </RevealText>
              <p className="text-sm text-brand-600 mt-1.5">
                Dari pilih unit sampai konfirmasi jadwal oleh admin.
              </p>
            </div>
            <Link
              href="/booking"
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-gold-500 hover:bg-gold-400 text-brand-950 text-xs sm:text-sm font-bold transition-colors shrink-0"
            >
              Isi Formulir Booking
            </Link>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: "1",
                title: "Pilih Mobil & Skema",
                desc: "Tentukan unit dan layanan dengan sopir atau lepas kunci.",
              },
              {
                num: "2",
                title: "Tentukan Titik di Peta",
                desc: "Pilih tanggal sewa dan tandai lokasi jemput lewat peta.",
              },
              {
                num: "3",
                title: "Status Pending Tercatat",
                desc: "Sistem menyimpan pengajuan Anda dengan kode booking resmi.",
              },
              {
                num: "4",
                title: "Konfirmasi Admin",
                desc: "Admin cek ketersediaan unit (serta KTP/SIM jika lepas kunci) lalu konfirmasi.",
              },
            ].map((step) => (
              <li
                key={step.num}
                className="bg-brand-50 rounded-xl border border-brand-200 p-5 space-y-2.5"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-brand-950 text-gold-300 text-xs font-bold tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-display text-base font-bold text-brand-950">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-600 leading-relaxed">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. ARTIKEL & BLOG TERBARU */}
      {articles.length > 0 && (
        <section className="bg-brand-50 border-b border-brand-200 py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
              <div>
                <RevealText
                  as="h2"
                  className="font-display tj-display-section font-bold text-brand-950"
                >
                  Artikel &amp; Panduan Perjalanan
                </RevealText>
                <p className="text-sm text-brand-600 mt-1.5">
                  Tips sewa mobil di Jakarta, persiapan dokumen, dan panduan
                  rute luar kota.
                </p>
              </div>
              <Link
                href="/artikel"
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg bg-white border border-brand-200 hover:border-brand-950 text-xs font-semibold text-brand-950 transition-colors shrink-0"
              >
                Lihat Semua Artikel
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {articles.map((art) => (
                <article
                  key={art.slug}
                  className="bg-white rounded-xl border border-brand-200 hover:border-brand-950 overflow-hidden flex flex-col justify-between group transition-colors"
                >
                  <div>
                    {art.featuredImageUrl && (
                      <Link
                        href={`/artikel/${art.slug}`}
                        tabIndex={-1}
                        aria-hidden="true"
                        className="block aspect-[16/10] bg-brand-100 overflow-hidden border-b border-brand-200"
                      >
                        <img
                          src={getAssetUrl(art.featuredImageUrl)}
                          alt={art.featuredImageAlt || art.title}
                          width={640}
                          height={400}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </Link>
                    )}
                    <div className="p-5 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-brand-500">
                        {art.category && (
                          <span className="font-semibold text-gold-700">
                            {art.category}
                          </span>
                        )}
                        {art.publishedAt && (
                          <time dateTime={art.publishedAt}>
                            {formatDate(art.publishedAt)}
                          </time>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-bold text-brand-950 group-hover:text-gold-700 transition-colors leading-snug">
                        <Link href={`/artikel/${art.slug}`}>{art.title}</Link>
                      </h3>
                      {art.excerpt && (
                        <p className="text-xs sm:text-sm text-brand-600 line-clamp-2 leading-relaxed">
                          {art.excerpt}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2">
                    <Link
                      href={`/artikel/${art.slug}`}
                      className="text-xs font-semibold text-brand-950 underline decoration-gold-500 underline-offset-4 hover:text-gold-700"
                    >
                      Baca Artikel
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. MAPS LOKASI KANTOR TJ RENTCAR */}
      <section className="bg-white py-14 sm:py-16 border-b border-brand-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <RevealText
              as="h2"
              className="font-display tj-display-section font-bold text-brand-950"
            >
              Lokasi Pool &amp; Kantor TJ Rentcar
            </RevealText>
            <p className="text-sm text-brand-600 mt-1.5">
              Kunjungi pool kami atau hubungi admin untuk penjemputan langsung
              ke alamat Anda di Jakarta.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 bg-brand-950 text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4 text-sm">
                <div>
                  <span className="text-xs text-brand-300 block">
                    Alamat Kantor
                  </span>
                  <p className="font-semibold text-white mt-1 leading-relaxed">
                    {officeAddress}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-800">
                  <span className="text-xs text-brand-300 block">
                    WhatsApp Reservasi
                  </span>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-gold-300 hover:text-white mt-1 inline-block tabular-nums"
                  >
                    +{waNumber.replace(/\D/g, "")}
                  </a>
                </div>

                <div className="pt-4 border-t border-brand-800">
                  <span className="text-xs text-brand-300 block">Email</span>
                  <a
                    href={`mailto:${officeEmail}`}
                    className="text-white hover:text-gold-300 mt-1 inline-block break-all"
                  >
                    {officeEmail}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-gold-500 hover:bg-gold-400 text-brand-950 font-bold text-xs transition-colors"
                >
                  Chat WhatsApp Admin
                </a>
                <Link
                  href="/kontak"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-brand-900 hover:bg-brand-800 text-white font-semibold text-xs border border-brand-700 transition-colors"
                >
                  Kirim Pesan
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <OfficeLocationMap
                address={officeAddress}
                coordinates={settings?.publicCoordinates}
                businessName={settings?.businessName || "TJ Rentcar"}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ (ONLY WHEN REAL DATA EXISTS) */}
      {faqs.length > 0 && (
        <section className="bg-brand-50 border-b border-brand-200 py-14 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealText
              as="h2"
              className="font-display tj-display-section font-bold text-brand-950 mb-6"
            >
              Pertanyaan Umum
            </RevealText>

            <div className="bg-white rounded-xl border border-brand-200 divide-y divide-brand-200 px-5 sm:px-6">
              {faqs.map((faq, idx) => (
                <details key={faq.id || idx} className="group py-4">
                  <summary className="flex justify-between items-center gap-4 min-h-[44px] font-semibold text-sm sm:text-base text-brand-950 list-none">
                    <span>{faq.question}</span>
                    <Plus
                      className="w-4 h-4 text-brand-600 shrink-0 transition-transform group-open:rotate-45 group-open:text-gold-700"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="text-sm text-brand-600 leading-relaxed pt-2 pb-1 pr-6">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. CLOSING RESERVATION BAR */}
      <section className="relative bg-brand-950 text-white py-12 sm:py-14 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 tj-showroom-grid pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_50%_100%,rgba(186,145,53,0.20),transparent_70%)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Siap atur jadwal penjemputan di Jakarta?
            </h2>
            <p className="text-sm text-brand-300 mt-1.5">
              Ajukan pemesanan online atau konsultasikan kebutuhan armada Anda
              dengan admin TJ Rentcar.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg bg-gold-500 hover:bg-gold-400 text-brand-950 font-bold text-sm transition-colors"
            >
              Booking Sekarang
            </Link>
            <Link
              href="/kontak"
              className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg bg-brand-900 hover:bg-brand-800 text-white font-semibold text-sm border border-brand-700 transition-colors"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
