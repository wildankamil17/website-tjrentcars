import { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = {
  title: "Kebijakan Privasi | TJ Rentcar Jakarta",
  description:
    "Kebijakan privasi TJ Rentcar Jakarta menjelaskan bagaimana data pribadi Anda dikumpulkan, digunakan, dan dilindungi.",
  alternates: {
    canonical: "/kebijakan-privasi",
  },
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

async function getPageData() {
  try {
    const res = await fetch(`${API_BASE}/public/pages/kebijakan-privasi`, {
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

export default async function PrivacyPolicyPage() {
  const page = await getPageData();

  const breadcrumbs = [
    { name: "Kebijakan Privasi", item: "/kebijakan-privasi" },
  ];

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-brand-950 text-white border-b border-brand-800 py-10 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display tj-display-page font-bold text-white">
            Kebijakan Privasi
          </h1>
          <p className="text-sm text-brand-200 mt-2.5 leading-relaxed max-w-2xl">
            Penjelasan mengenai pengumpulan, penggunaan, dan perlindungan data
            pelanggan TJ Rentcar Jakarta.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl border border-brand-200 p-6 sm:p-10">
          {page?.content ? (
            <div className="space-y-6">{renderStructuredContent(page.content)}</div>
          ) : (
            <div className="space-y-8">
              <section className="space-y-2.5">
                <h2 className="font-display text-xl font-semibold text-brand-950">
                  Perlindungan data pribadi
                </h2>
                <p className="text-sm sm:text-base text-brand-700 leading-relaxed">
                  TJ Rentcar menghargai dan melindungi privasi data pelanggan.
                  Informasi yang dikumpulkan saat Anda mengajukan booking (nama
                  lengkap, nomor telepon/WhatsApp, email, dan alamat
                  penjemputan) hanya digunakan untuk:
                </p>
                <ol className="list-decimal list-inside space-y-2 text-sm sm:text-base text-brand-700 leading-relaxed">
                  <li>
                    Memproses dan mengonfirmasi reservasi kendaraan yang Anda
                    pilih.
                  </li>
                  <li>
                    Menghubungi Anda terkait jadwal, penjemputan, dan koordinasi
                    armada.
                  </li>
                  <li>
                    Kebutuhan verifikasi dokumen identitas khusus layanan lepas
                    kunci.
                  </li>
                </ol>
              </section>

              <section className="space-y-2.5 pt-6 border-t border-brand-200">
                <h2 className="font-display text-xl font-semibold text-brand-950">
                  Penyimpanan dan keamanan data
                </h2>
                <p className="text-sm sm:text-base text-brand-700 leading-relaxed">
                  Data pribadi Anda disimpan secara aman dan tidak
                  diperjualbelikan kepada pihak ketiga untuk periklanan atau
                  spam. Pembatasan akses diterapkan pada sistem backend sehingga
                  hanya admin berwenang yang dapat melihat data pemesanan.
                </p>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
