import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloating } from "@/components/layout/WhatsAppFloating";
import { SiteSettingsProvider } from "@/components/layout/SiteSettingsContext";
import { LanguageProvider } from "@/components/layout/LanguageContext";
import { JsonLd } from "@/components/seo/JsonLd";
import { SpotlightCursor } from "@/components/ui/SpotlightCursor";
import { SiteSettings } from "@/types";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

async function getInitialSettings(): Promise<SiteSettings | null> {
  try {
    const res = await fetch(`${API_BASE}/public/settings`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data || null;
  } catch {
    return null;
  }
}

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getInitialSettings();

  return (
    <SiteSettingsProvider initialSettings={settings}>
      <LanguageProvider>
        <div className="min-h-screen flex flex-col bg-white text-brand-950">
        <SpotlightCursor />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2.5 focus:bg-brand-950 focus:text-white focus:text-xs focus:font-semibold"
        >
          Langsung ke konten utama
        </a>
        <JsonLd settings={settings} />
        <TopBar />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <WhatsAppFloating />
        <Footer />
        </div>
      </LanguageProvider>
    </SiteSettingsProvider>
  );
}
