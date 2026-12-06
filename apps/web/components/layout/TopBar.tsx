"use client";

import Link from "next/link";
import { useSiteSettings } from "./SiteSettingsContext";
import { buildWhatsAppLink } from "@/lib/formatters";
import { trackClickWhatsApp } from "@/lib/analytics";

export function TopBar() {
  const settings = useSiteSettings();
  const city = settings?.city || "Jakarta";
  const businessHours = settings?.businessHours;
  const whatsappNumber = settings?.whatsappNumber;

  const waLink = buildWhatsAppLink(
    whatsappNumber,
    "Halo TJ Rentcar, saya ingin bertanya tentang layanan rental mobil."
  );

  return (
    <div className="bg-brand-950 text-brand-200 text-xs border-b border-brand-800 hidden md:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex justify-between items-center gap-6">
        <div className="flex items-center gap-6 min-w-0">
          <span className="shrink-0">
            Area operasional: <span className="text-white font-medium">{city}</span>
          </span>
          {businessHours && (
            <span className="truncate text-brand-300 border-l border-brand-800 pl-6">
              {businessHours}
            </span>
          )}
        </div>

        <div className="flex items-center gap-5 shrink-0">
          {whatsappNumber ? (
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClickWhatsApp("topbar")}
              className="font-medium text-gold-300 hover:text-white transition-colors tabular-nums"
            >
              WhatsApp: +{String(whatsappNumber).replace(/\D/g, "")}
            </a>
          ) : (
            <Link
              href="/kontak"
              className="text-gold-300 hover:text-white transition-colors font-medium"
            >
              Kontak Admin
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
