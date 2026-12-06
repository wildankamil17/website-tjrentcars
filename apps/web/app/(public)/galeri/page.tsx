import Link from "next/link";
import { Metadata } from "next";
import { Camera, CheckCircle2, ExternalLink, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RevealText } from "@/components/ui/RevealText";

export const metadata: Metadata = {
  title: "Galeri Dokumentasi Serah Terima Unit | TJ Rentcar Jakarta",
  description:
    "Dokumentasi serah terima unit rental mobil TJ Rentcar di Jakarta Selatan, standar pengecekan unit sebelum jalan, dan profil pool resmi.",
  alternates: {
    canonical: "/galeri",
  },
};

const HANDOVER_STANDARDS = [
  {
    step: "01",
    title: "Pengecekan Kebersihan & Kabin",
    description:
      "Setiap unit dibersihkan interior dan eksteriornya sebelum diserahkan agar nyaman digunakan pelanggan.",
  },
  {
    step: "02",
    title: "Pemeriksaan Kondisi & Kelengkapan",
    description:
      "Pengecekan mesin, ban, AC, BBM awal, serta kelengkapan surat kendaraan (STNK) dicatat bersama sebelum berangkat.",
  },
  {
    step: "03",
    title: "Dokumentasi Foto Serah Terima",
    description:
      "Foto kondisi unit dan momen serah terima diambil di pool Tanjung Barat atau titik antar untuk transparansi kedua pihak.",
  },
];

export default function GaleriPage() {
  const breadcrumbs = [{ name: "Galeri Serah Terima", item: "/galeri" }];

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
              Transparansi &amp; Standar Operasional
            </p>
            <RevealText
              as="h1"
              immediate
              className="font-display tj-display-page font-bold text-white"
            >
              Dokumentasi Serah Terima Unit
            </RevealText>
            <p className="text-sm sm:text-base text-brand-200 mt-3 leading-relaxed">
              Setiap penyerahan unit lepas kunci maupun dengan sopir di TJ
              Rentcar melalui proses pengecekan dan dokumentasi serah terima
              yang jelas di pool Tanjung Barat maupun lokasi jemput Jakarta.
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
        {/* Highlight Pool & Leadership */}
        <section className="space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-gold-700">
            <Camera className="w-4 h-4" aria-hidden="true" />
            <span>Kesiapan Armada &amp; Manajemen Pool</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <figure className="md:col-span-7 bg-white rounded-xl border border-brand-200 overflow-hidden shadow-sm">
              <div className="aspect-[16/9] bg-brand-950 overflow-hidden">
                <img
                  src="/brand/hero-fleet.jpg"
                  alt="Barisan unit armada siap serah terima TJ Rentcar Jakarta"
                  width={1280}
                  height={720}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 border-t border-brand-100">
                <p className="font-display text-sm font-bold text-brand-950">
                  Kesiapan Armada Sebelum Serah Terima
                </p>
                <p className="text-xs text-brand-600 mt-0.5">
                  Unit City Car, MPV, dan SUV matic diperiksa sebelum jadwal
                  penjemputan atau pengambilan di pool.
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
                  Pengawasan langsung standar layanan di Tanjung Barat, Jakarta
                  Selatan.
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Handover Checklist Standards */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-brand-950">
              Prosedur Dokumentasi Serah Terima
            </h2>
            <p className="text-sm text-brand-600 mt-1">
              Tiga tahapan yang dilakukan tim operasional saat menyerahkan unit
              kepada penyewa.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HANDOVER_STANDARDS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-xl border border-brand-200 p-6 space-y-3 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gold-700">
                    Tahap {item.step}
                  </span>
                  <CheckCircle2
                    className="w-4 h-4 text-gold-600"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-base font-bold text-brand-950">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Official Social Feeds for Live Handover Stories/Reels */}
        <section className="rounded-xl border border-brand-200 bg-brand-50 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-gold-700">
              Arsip Dokumentasi Harian
            </p>
            <h2 className="font-display text-xl font-bold text-brand-950">
              Lihat Dokumentasi Serah Terima Terbaru di Media Sosial Resmi
            </h2>
            <p className="text-sm text-brand-600 leading-relaxed">
              Momen serah terima harian unit lepas kunci dan dengan sopir juga
              dibagikan secara berkala di akun Instagram dan TikTok resmi TJ
              Rentcar.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://www.instagram.com/tjrentcar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-brand-950 hover:bg-brand-800 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              Instagram @tjrentcar
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://www.tiktok.com/@tjrentcar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-white hover:bg-brand-100 text-brand-950 border border-brand-300 text-xs sm:text-sm font-semibold transition-colors"
            >
              TikTok @tjrentcar
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Pool Info Strip */}
        <section className="rounded-xl border border-brand-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <MapPin
              className="w-5 h-5 text-gold-700 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p className="font-display text-sm font-bold text-brand-950">
                Lokasi Pool Serah Terima Unit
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
            className="inline-flex items-center justify-center min-h-[42px] px-4 rounded-lg bg-brand-50 border border-brand-300 hover:border-brand-950 text-xs font-semibold text-brand-950 shrink-0"
          >
            Buka Google Maps
          </a>
        </section>
      </div>
    </div>
  );
}
