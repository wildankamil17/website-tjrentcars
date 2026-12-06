import { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = {
  title: "Syarat dan Ketentuan Rental Mobil | TJ Rentcar",
  description:
    "Ketahui syarat dan ketentuan sewa mobil lepas kunci dan dengan sopir di TJ Rentcar Jakarta.",
  alternates: {
    canonical: "/syarat-ketentuan",
  },
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

async function getPageData() {
  try {
    const res = await fetch(`${API_BASE}/public/pages/syarat-ketentuan`, {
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

export default async function TermsPage() {
  const page = await getPageData();

  const breadcrumbs = [
    { name: "Syarat & Ketentuan", item: "/syarat-ketentuan" },
  ];

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-brand-950 text-white border-b border-brand-800 py-10 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display tj-display-page font-bold text-white">
            Syarat dan Ketentuan Rental
          </h1>
          <p className="text-sm text-brand-200 mt-2.5 leading-relaxed max-w-2xl">
            Harap membaca ketentuan berikut sebelum mengajukan reservasi
            kendaraan di TJ Rentcar Jakarta.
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
                  Ketentuan umum
                </h2>
                <ol className="list-decimal list-inside space-y-2 text-sm sm:text-base text-brand-700 leading-relaxed">
                  <li>
                    Seluruh pemesanan melalui website berstatus permintaan
                    reservasi (Pending) dan baru sah setelah dikonfirmasi oleh
                    Admin TJ Rentcar.
                  </li>
                  <li>
                    Penggunaan kendaraan hanya berlaku untuk wilayah yang telah
                    disepakati saat pemesanan.
                  </li>
                </ol>
              </section>

              <section className="space-y-2.5 pt-6 border-t border-brand-200">
                <h2 className="font-display text-xl font-semibold text-brand-950">
                  Persyaratan rental lepas kunci
                </h2>
                <ol className="list-decimal list-inside space-y-2 text-sm sm:text-base text-brand-700 leading-relaxed">
                  <li>
                    Menunjukkan KTP asli dan SIM A yang masih berlaku.
                  </li>
                  <li>
                    Bersedia melalui proses verifikasi data domisili dan dokumen
                    identitas oleh admin sebelum jadwal dikonfirmasi.
                  </li>
                  <li>
                    Menyerahkan jaminan atau deposit sesuai kesepakatan yang
                    dikembalikan saat rental berakhir tanpa kendala.
                  </li>
                  <li>
                    Penggunaan kendaraan mematuhi peraturan lalu lintas yang
                    berlaku di Indonesia.
                  </li>
                </ol>
              </section>

              <section className="space-y-2.5 pt-6 border-t border-brand-200">
                <h2 className="font-display text-xl font-semibold text-brand-950">
                  Ketentuan rental dengan sopir
                </h2>
                <ol className="list-decimal list-inside space-y-2 text-sm sm:text-base text-brand-700 leading-relaxed">
                  <li>
                    Durasi harian dihitung per 12 jam atau per tanggal kalender
                    sesuai paket yang diambil.
                  </li>
                  <li>
                    Penggunaan melebihi batas durasi (overtime) dikenakan biaya
                    tambahan per jam sesuai ketentuan armada.
                  </li>
                  <li>
                    Biaya tol, parkir, bahan bakar (BBM), dan uang makan sopir
                    disesuaikan dengan paket yang dipilih.
                  </li>
                  <li>
                    Untuk perjalanan ke luar kota yang menginap, akomodasi sopir
                    ditanggung oleh penyewa atau diganti dengan uang inap.
                  </li>
                </ol>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
