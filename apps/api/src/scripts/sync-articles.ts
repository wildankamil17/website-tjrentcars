import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { OFFICIAL_ARTICLES } from "./articles-data.js";

const prisma = new PrismaClient();

async function main() {
  console.log("Syncing official TJ Rentcar articles with custom photo assets...");

  for (const art of OFFICIAL_ARTICLES) {
    await prisma.article.upsert({
      where: { slug: art.slug },
      update: {
        title: art.title,
        excerpt: art.excerpt,
        content: art.content,
        featuredImageUrl: art.featuredImageUrl,
        featuredImageAlt: art.featuredImageAlt,
        ogImageUrl: art.ogImageUrl,
        category: art.category,
        authorName: art.authorName,
        status: art.status,
        publishedAt: art.publishedAt,
        metaTitle: art.metaTitle,
        metaDescription: art.metaDescription,
        canonicalPath: art.canonicalPath,
        focusKeyword: art.focusKeyword,
      },
      create: art,
    });
    console.log(`  ✓ Synced article: ${art.slug} (${art.featuredImageUrl})`);
  }

  console.log(`Done syncing ${OFFICIAL_ARTICLES.length} published articles.`);
}

main()
  .catch((err) => {
    console.error("Failed to sync articles:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
