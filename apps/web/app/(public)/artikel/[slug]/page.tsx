import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatDate } from "@/lib/formatters";
import { Article } from "@/types";
import { getAssetUrl } from "@/lib/asset-url";

interface Props {
  params: { slug: string };
}

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

async function getArticleDetail(slug: string): Promise<Article | null> {
  try {
    const res = await fetch(`${API_BASE}/public/articles/${slug}`, {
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
  const article = await getArticleDetail(params.slug);
  if (!article) {
    return { title: "Artikel Tidak Ditemukan | TJ Rentcar" };
  }

  const title = article.metaTitle || `${article.title} | TJ Rentcar`;
  const description =
    article.metaDescription ||
    article.excerpt ||
    "Artikel panduan rental mobil TJ Rentcar Jakarta.";

  const ogImageSource = article.ogImageUrl || article.featuredImageUrl;

  return {
    title,
    description,
    alternates: {
      canonical: `/artikel/${article.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: article.publishedAt || undefined,
      images: ogImageSource
        ? [{ url: getAssetUrl(ogImageSource) }]
        : undefined,
    },
  };
}

function renderInlineText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-brand-950">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function renderArticleBlocks(raw: string) {
  return raw
    .trim()
    .split(/\n{2,}/)
    .map((block, index) => {
      const trimmed = block.trim();
      if (!trimmed) return null;

      if (/^#{2,3}\s+/.test(trimmed)) {
        const lines = trimmed.split("\n");
        const headingText = lines[0].replace(/^#{2,3}\s+/, "").trim();
        const rest = lines.slice(1).join("\n").trim();
        return (
          <section key={index} className="space-y-3 pt-2">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-brand-950 leading-snug">
              {headingText}
            </h2>
            {rest ? (
              <p className="text-sm sm:text-base text-brand-700 leading-relaxed whitespace-pre-line">
                {renderInlineText(rest)}
              </p>
            ) : null}
          </section>
        );
      }

      const lines = trimmed.split("\n").map((line) => line.trim());
      if (lines.every((line) => /^-\s+/.test(line))) {
        return (
          <ul
            key={index}
            className="list-disc pl-5 space-y-2 text-sm sm:text-base text-brand-700 leading-relaxed"
          >
            {lines.map((line, itemIdx) => (
              <li key={itemIdx}>{renderInlineText(line.replace(/^-\s+/, ""))}</li>
            ))}
          </ul>
        );
      }

      if (lines.every((line) => /^\d+\.\s+/.test(line))) {
        return (
          <ol
            key={index}
            className="list-decimal pl-5 space-y-2 text-sm sm:text-base text-brand-700 leading-relaxed"
          >
            {lines.map((line, itemIdx) => (
              <li key={itemIdx}>{renderInlineText(line.replace(/^\d+\.\s+/, ""))}</li>
            ))}
          </ol>
        );
      }

      return (
        <p
          key={index}
          className="text-sm sm:text-base text-brand-700 leading-relaxed whitespace-pre-line"
        >
          {renderInlineText(trimmed)}
        </p>
      );
    });
}

export default async function ArticleDetailPage({ params }: Props) {
  const article = await getArticleDetail(params.slug);

  if (!article) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Artikel", item: "/artikel" },
    { name: article.title, item: `/artikel/${article.slug}` },
  ];

  return (
    <div>
      <JsonLd article={article} />
      <Breadcrumbs items={breadcrumbs} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <header className="space-y-4 pb-6 border-b border-brand-200">
          <Link
            href="/artikel"
            className="inline-flex items-center min-h-[44px] text-xs font-semibold text-brand-600 hover:text-brand-950 underline underline-offset-4 transition-colors"
          >
            Kembali ke daftar artikel
          </Link>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-brand-600">
            {article.category && (
              <span className="font-semibold text-gold-700">
                {article.category}
              </span>
            )}
            {article.publishedAt && (
              <time dateTime={article.publishedAt}>
                {formatDate(article.publishedAt)}
              </time>
            )}
            {article.authorName && <span>Oleh {article.authorName}</span>}
          </div>

          <h1 className="font-display tj-display-page font-semibold text-brand-950">
            {article.title}
          </h1>
        </header>

        {article.featuredImageUrl && (
          <div className="overflow-hidden aspect-[16/9] bg-brand-50 border border-brand-200">
            <img
              src={getAssetUrl(article.featuredImageUrl)}
              alt={article.featuredImageAlt || article.title}
              width={1120}
              height={630}
              className="w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        )}

        <div className="bg-white rounded-xl border border-brand-200 p-6 sm:p-10">
          <div className="space-y-5">
            {renderArticleBlocks(article.content || "")}
          </div>
        </div>

        {/* Closing Reservation Strip */}
        <div className="bg-brand-950 rounded-xl text-white border border-brand-800 p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Butuh kendaraan untuk perjalanan di Jakarta?
            </h2>
            <p className="text-xs sm:text-sm text-brand-300 mt-1">
              Lihat daftar armada yang tersedia dengan sopir atau lepas kunci.
            </p>
          </div>
          <Link
            href="/mobil"
            className="inline-flex items-center justify-center min-h-[48px] px-6 bg-gold-500 hover:bg-gold-400 text-brand-950 font-semibold text-sm whitespace-nowrap transition-colors"
          >
            Lihat Pilihan Armada
          </Link>
        </div>
      </article>
    </div>
  );
}
