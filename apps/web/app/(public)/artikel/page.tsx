import { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { formatDate } from "@/lib/formatters";
import { getAssetUrl } from "@/lib/asset-url";
import { Article } from "@/types";

export const metadata: Metadata = {
  title: "Artikel dan Tips Rental Mobil | TJ Rentcar",
  description:
    "Baca panduan memilih mobil, memahami ketentuan sewa, dan merencanakan perjalanan bersama TJ Rentcar.",
  alternates: {
    canonical: "/artikel",
  },
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

async function getArticles(): Promise<Article[]> {
  try {
    const res = await fetch(`${API_BASE}/public/articles?limit=20`, {
      next: { revalidate: 120 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export default async function ArticlesIndexPage() {
  const articles = await getArticles();

  const breadcrumbs = [{ name: "Artikel & Panduan", item: "/artikel" }];

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-brand-950 text-white border-b border-brand-800 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display tj-display-page font-bold text-white">
            Artikel dan Panduan Rental Mobil
          </h1>
          <p className="text-sm sm:text-base text-brand-200 mt-3 max-w-2xl leading-relaxed">
            Panduan memilih jenis kendaraan, perbandingan sewa dengan sopir dan
            lepas kunci, persiapan dokumen, serta catatan rute perjalanan dari
            Jakarta.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {articles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((art) => (
              <article
                key={art.slug}
                className="bg-white rounded-xl border border-brand-200 hover:border-brand-950 overflow-hidden transition-colors flex flex-col justify-between group"
              >
                <div>
                  {art.featuredImageUrl && (
                    <Link
                      href={`/artikel/${art.slug}`}
                      tabIndex={-1}
                      aria-hidden="true"
                      className="block aspect-[16/10] bg-brand-50 overflow-hidden border-b border-brand-200"
                    >
                      <img
                        src={getAssetUrl(art.featuredImageUrl)}
                        alt={art.featuredImageAlt || art.title}
                        width={800}
                        height={500}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </Link>
                  )}

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-brand-500 mb-3">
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

                    <h2 className="font-display text-xl font-semibold text-brand-950 group-hover:text-gold-700 transition-colors leading-snug mb-2.5">
                      <Link href={`/artikel/${art.slug}`}>{art.title}</Link>
                    </h2>

                    {art.excerpt && (
                      <p className="text-sm text-brand-600 line-clamp-3 leading-relaxed">
                        {art.excerpt}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-brand-100">
                  <Link
                    href={`/artikel/${art.slug}`}
                    className="inline-flex items-center min-h-[44px] text-xs font-semibold text-brand-950 underline decoration-gold-500 underline-offset-4 hover:text-gold-700 transition-colors"
                  >
                    Baca artikel
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-brand-50 rounded-xl border border-brand-200 p-10 text-center max-w-lg mx-auto">
            <h2 className="font-display text-lg font-semibold text-brand-950">
              Belum ada artikel dipublikasikan
            </h2>
            <p className="text-sm text-brand-600 mt-2">
              Panduan perjalanan dan tips sewa mobil di Jakarta akan ditampilkan
              di halaman ini setelah diterbitkan.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
