import { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { BrandLogo } from "@/components/brand/BrandLogo";

export const metadata: Metadata = {
  title: "Tentang TJ Rentcar | Rental Mobil Jakarta",
  description:
    "Kenali TJ Rentcar, layanan rental mobil yang beroperasi di Jakarta. Pelajari informasi usaha, layanan, dan cara menghubungi tim kami.",
  alternates: {
    canonical: "/tentang-kami",
  },
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

async function getPageData() {
  try {
    const res = await fetch(`${API_BASE}/public/pages/tentang-kami`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch {
    return null;
  }
}

function renderStructuredContent(raw: string) {
  return raw
    .trim()
    .split(/\n{2,}/)
    .map((block, i) => {
      const trimmed = block.trim();
      if (trimmed.startsWith("### ")) {
        const lines = trimmed.split("\n");
        const heading = lines[0].replace(/^###\s+/, "");
        const rest = lines.slice(1).join("\n").trim();
        return (
          <section key={i} className="space-y-2.5">
            <h2 className="font-display text-xl font-semibold text-brand-950">
              {heading}
            </h2>
            {rest ? (
              <p className="text-sm sm:text-base text-brand-700 leading-relaxed whitespace-pre-line">
                {rest}
              </p>
            ) : null}
          </section>
        );
      }
      return (
        <p
          key={i}
          className="text-sm sm:text-base text-brand-700 leading-relaxed whitespace-pre-line"
        >
          {trimmed}
        </p>
      );
    });
}

export default async function AboutPage() {
  const page = await getPageData();

  const breadcrumbs = [{ name: "Tentang Kami", item: "/tentang-kami" }];

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-brand-950 text-white border-b border-brand-800 py-10 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-gold-300 mb-2">
              PT. TJB Nusantara Rental Car
            </p>
            <h1 className="font-display tj-display-page font-bold text-white">
              Tentang TJ Rentcar
            </h1>
            <p className="text-sm sm:text-base text-brand-200 mt-3 leading-relaxed">
              Layanan rental mobil yang beroperasi di Jakarta dengan pilihan
              sewa dengan sopir, lepas kunci, harian, mingguan, bulanan, antar
              jemput bandara, serta perjalanan luar kota.
            </p>
          </div>
          <BrandLogo surface="dark" size="lg" />
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="bg-white rounded-xl border border-brand-200 p-6 sm:p-10 space-y-8">
          {page?.content ? (
            <div className="space-y-6">{renderStructuredContent(page.content)}</div>
          ) : (
            <div className="space-y-6">
              <section className="space-y-2">
                <h2 className="font-display text-xl font-semibold text-brand-950">
                  Profil usaha
                </h2>
                <p className="text-sm sm:text-base text-brand-700 leading-relaxed">
                  TJ Rentcar beroperasi di wilayah Jakarta untuk kebutuhan
                  perjalanan personal, keluarga, antar jemput bandara, maupun
                  operasional perusahaan.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-xl font-semibold text-brand-950">
                  Fokus layanan
                </h2>
                <p className="text-sm sm:text-base text-brand-700 leading-relaxed">
                  Setiap reservasi ditangani langsung oleh admin operasional
                  agar kondisi unit, jadwal penjemputan, dan rincian biaya
                  disampaikan jelas sebelum keberangkatan.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-xl font-semibold text-brand-950">
                  Prinsip kerja
                </h2>
                <ul className="list-disc list-inside space-y-1.5 text-sm sm:text-base text-brand-700 leading-relaxed">
                  <li>
                    Pemeriksaan kondisi kabin dan mesin sebelum unit diserahkan.
                  </li>
                  <li>
                    Rincian tarif dan syarat verifikasi lepas kunci dijelaskan
                    sebelum konfirmasi.
                  </li>
                  <li>
                    Pengemudi yang memahami rute Jakarta, ganjil-genap, dan
                    akses bandara.
                  </li>
                </ul>
              </section>
            </div>
          )}

          <div className="rounded-xl border border-brand-200 bg-brand-50 p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6">
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-xl overflow-hidden border border-brand-200 bg-white shrink-0">
              <img
                src="/brand/direktur-utama.jpg"
                alt="Direktur Utama TJ Rentcar - PT. TJB Nusantara Rental Car"
                width={400}
                height={400}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <p className="text-xs font-semibold text-gold-700">
                Pimpinan Operasional
              </p>
              <h2 className="font-display text-lg sm:text-xl font-bold text-brand-950">
                Direktur Utama &mdash; PT. TJB Nusantara Rental Car
              </h2>
              <p className="text-xs sm:text-sm text-brand-600 leading-relaxed max-w-xl">
                Memastikan seluruh unit sewa di pool Tanjung Barat, Jagakarsa,
                Jakarta Selatan selalu dalam kondisi bersih, terawat, dan siap
                melayani perjalanan harian, mingguan, bulanan, maupun antar
                jemput bandara.
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-brand-200">
            <div>
              <dt className="text-xs font-semibold text-gold-700">01</dt>
              <dd className="mt-1">
                <h3 className="font-semibold text-sm text-brand-950">
                  Legalitas kendaraan lengkap
                </h3>
                <p className="text-xs text-brand-600 mt-1 leading-relaxed">
                  Seluruh unit beroperasi dengan dokumen kendaraan yang sah dan
                  berlaku.
                </p>
              </dd>
            </div>

            <div className="sm:border-l sm:border-brand-200 sm:pl-6">
              <dt className="text-xs font-semibold text-gold-700">02</dt>
              <dd className="mt-1">
                <h3 className="font-semibold text-sm text-brand-950">
                  Pengecekan sebelum jalan
                </h3>
                <p className="text-xs text-brand-600 mt-1 leading-relaxed">
                  Kebersihan kabin serta kondisi mesin diperiksa secara berkala
                  sebelum serah terima.
                </p>
              </dd>
            </div>

            <div className="sm:border-l sm:border-brand-200 sm:pl-6">
              <dt className="text-xs font-semibold text-gold-700">03</dt>
              <dd className="mt-1">
                <h3 className="font-semibold text-sm text-brand-950">
                  Konfirmasi resmi admin
                </h3>
                <p className="text-xs text-brand-600 mt-1 leading-relaxed">
                  Setiap jadwal diperiksa ketersediaannya secara langsung agar
                  tidak terjadi bentrok unit.
                </p>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
