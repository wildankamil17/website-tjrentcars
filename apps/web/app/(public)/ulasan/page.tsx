import Link from "next/link";
import { Metadata } from "next";
import { ExternalLink, MapPin, MessageSquarePlus, Star } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RevealText } from "@/components/ui/RevealText";
import {
  GOOGLE_MAPS_PROFILE,
  GOOGLE_MAPS_REVIEWS,
} from "@/lib/google-reviews";

export const metadata: Metadata = {
  title: "Ulasan Pelanggan & Google Maps | TJ Rentcar Jakarta",
  description:
    "Baca pengalaman pelanggan TJ Rentcar di Jakarta dan lihat profil serta ulasan resmi kami di Google Maps.",
  alternates: {
    canonical: "/ulasan",
  },
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";
const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/z2ZCKKCKM9ZP64tQ9";

interface PublicTestimonial {
  id: string;
  customerName: string;
  rating?: number | null;
  review: string;
}

async function getTestimonials(): Promise<PublicTestimonial[]> {
  try {
    const res = await fetch(`${API_BASE}/public/testimonials`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data || [];
  } catch {
    return [];
  }
}

export default async function UlasanPage() {
  const testimonials = await getTestimonials();
  const breadcrumbs = [{ name: "Ulasan Pelanggan", item: "/ulasan" }];

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      <section className="relative bg-brand-950 text-white border-b border-brand-800 py-10 sm:py-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 tj-showroom-grid pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(186,145,53,0.18),transparent_55%)] pointer-events-none"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-gold-300 mb-2">
              Testimoni &amp; Profil Google Maps
            </p>
            <RevealText
              as="h1"
              immediate
              className="font-display tj-display-page font-bold text-white"
            >
              Ulasan Pelanggan TJ Rentcar
            </RevealText>
            <p className="text-sm sm:text-base text-brand-200 mt-3 leading-relaxed">
              Lihat ulasan pelanggan langsung di profil Google Maps resmi TJ
              Rentcar (Tanjung Barat, Jagakarsa, Jakarta Selatan) maupun catatan
              pengalaman penyewa yang tercatat di sistem kami.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-lg bg-gold-500 hover:bg-gold-400 text-brand-950 text-xs sm:text-sm font-bold transition-colors"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Buka Ulasan Google Maps
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Google Maps Official Review Card */}
        <section className="rounded-xl border border-brand-200 bg-brand-50 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-gold-700">
              <Star className="w-4 h-4 fill-gold-500 text-gold-500" aria-hidden="true" />
              Rating {GOOGLE_MAPS_PROFILE.rating} / 5 ({GOOGLE_MAPS_PROFILE.totalReviews} Ulasan Google Maps)
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-brand-950">
              {GOOGLE_MAPS_PROFILE.name} &mdash; Ulasan Google Maps Resmi
            </h2>
            <p className="text-sm text-brand-600 leading-relaxed">
              {GOOGLE_MAPS_PROFILE.address}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={GOOGLE_MAPS_PROFILE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-brand-950 hover:bg-brand-800 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              Lihat Semua ({GOOGLE_MAPS_PROFILE.totalReviews} Ulasan)
            </a>
            <a
              href={GOOGLE_MAPS_PROFILE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-white hover:bg-brand-100 text-brand-950 border border-brand-300 text-xs sm:text-sm font-semibold transition-colors"
            >
              <MessageSquarePlus className="w-4 h-4 text-gold-700" aria-hidden="true" />
              Tulis Ulasan
            </a>
          </div>
        </section>

        {/* Google Maps Reviews */}
        <section className="space-y-6">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-brand-950">
              Ulasan Pelanggan dari Google Maps
            </h2>
            <p className="text-sm text-brand-600 mt-1">
              Kutipan ulasan asli dari pelanggan TJ Rent Car di Google Maps.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GOOGLE_MAPS_REVIEWS.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-xl border border-brand-200 hover:border-gold-500 transition-colors p-6 flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="space-y-3">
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
                  <p className="text-sm text-brand-700 leading-relaxed">
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-brand-100 flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-brand-950">
                    {item.customerName}
                  </p>
                  <span className="text-[11px] font-medium text-brand-500">
                    {item.source} &bull; {item.relativeTime}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Real Testimonials from Database (if any) */}
        {testimonials.length > 0 && (
          <section className="space-y-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-brand-950">
                Ulasan Terpublikasi Lainnya
              </h2>
              <p className="text-sm text-brand-600 mt-1">
                Ulasan pelanggan yang dicatat dan dipublikasikan oleh tim TJ
                Rentcar.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-xl border border-brand-200 p-6 flex flex-col justify-between gap-4 shadow-sm"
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
                  <p className="text-xs font-bold text-brand-950 pt-3 border-t border-brand-100">
                    {item.customerName}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Booking CTA */}
        <section className="rounded-xl bg-brand-950 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold">
              Ingin menjadwalkan sewa mobil di Jakarta?
            </h2>
            <p className="text-xs sm:text-sm text-brand-300 mt-1">
              Pilih unit matic pilihan Anda dan ajukan pemesanan langsung.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/mobil"
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-brand-900 hover:bg-brand-800 border border-brand-700 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              Lihat Armada
            </Link>
            <Link
              href="/booking"
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-gold-500 hover:bg-gold-400 text-brand-950 text-xs sm:text-sm font-bold transition-colors"
            >
              Booking Sekarang
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
