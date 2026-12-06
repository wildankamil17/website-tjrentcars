"use client";

import { MessageCircle } from "lucide-react";
import { useSiteSettings } from "./SiteSettingsContext";
import { buildWhatsAppLink } from "@/lib/formatters";
import { trackClickWhatsApp } from "@/lib/analytics";

export function WhatsAppFloating() {
  const settings = useSiteSettings();

  if (!settings?.whatsappNumber) return null;

  const waLink = buildWhatsAppLink(
    settings.whatsappNumber,
    "Halo TJ Rentcar, saya ingin menanyakan ketersediaan armada rental mobil di Jakarta."
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackClickWhatsApp("floating_button")}
        className="inline-flex items-center gap-2.5 min-h-[44px] px-4 py-2.5 rounded-lg bg-wa-600 hover:bg-wa-700 active:bg-wa-700 text-white shadow-md border border-black/15 transition-colors"
        aria-label="Hubungi Admin TJ Rentcar via WhatsApp"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="text-xs font-semibold whitespace-nowrap">
          Chat WhatsApp
        </span>
      </a>
    </div>
  );
}
