"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useSiteSettings } from "./SiteSettingsContext";
import { useLanguage } from "./LanguageContext";
import { buildWhatsAppLink } from "@/lib/formatters";
import { trackClickWhatsApp } from "@/lib/analytics";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const settings = useSiteSettings();
  const { locale, setLocale } = useLanguage();
  const pathname = usePathname();

  const isEn = locale === "en";

  const navLinks = [
    { name: isEn ? "Home" : "Beranda", href: "/" },
    { name: isEn ? "Fleet" : "Armada", href: "/mobil" },
    { name: isEn ? "Services" : "Layanan", href: "/layanan" },
    { name: isEn ? "Gallery" : "Galeri", href: "/galeri" },
    { name: isEn ? "Reviews" : "Ulasan", href: "/ulasan" },
    { name: isEn ? "About" : "Tentang Kami", href: "/tentang-kami" },
    { name: isEn ? "Articles" : "Artikel", href: "/artikel" },
    { name: isEn ? "Contact" : "Kontak", href: "/kontak" },
  ];

  const businessName = settings?.businessName || "TJ Rentcar";
  const waLink = buildWhatsAppLink(
    settings?.whatsappNumber,
    "Halo TJ Rentcar, saya ingin menanyakan ketersediaan armada rental mobil di Jakarta."
  );

  // Close mobile menu on Escape and restore focus to menu trigger (R-26, R-32)
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-brand-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-[74px] gap-4">
          {/* Official Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 py-1"
            aria-label={`${businessName}, kembali ke beranda`}
          >
            <BrandLogo
              logoUrl={settings?.logoUrl}
              alt={`${businessName}, Rental Mobil Jakarta`}
              surface="light"
              size="md"
            />
            <div className="hidden sm:block leading-tight">
              <span className="font-display text-lg font-semibold tracking-tight text-brand-950 block">
                {businessName}
              </span>
              <span className="text-[11px] font-medium text-brand-500 block">
                {isEn ? "Jakarta Car Rental" : "Rental Mobil Jakarta"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-1"
          >
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-3 py-2.5 text-sm whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-brand-950 font-semibold"
                      : "text-brand-600 hover:text-brand-950 font-medium"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0 h-[2px] bg-gold-500"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right-aligned Actions & Mobile Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div
              role="group"
              aria-label={isEn ? "Switch language" : "Pilih bahasa"}
              className="hidden sm:inline-flex items-center rounded-lg border border-brand-200 bg-brand-50 p-0.5 text-[11px] font-bold"
            >
              <button
                type="button"
                onClick={() => setLocale("id")}
                aria-pressed={!isEn}
                className={`px-2 py-1.5 rounded-md transition-colors ${
                  !isEn
                    ? "bg-brand-950 text-white"
                    : "text-brand-600 hover:text-brand-950"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={isEn}
                className={`px-2 py-1.5 rounded-md transition-colors ${
                  isEn
                    ? "bg-brand-950 text-white"
                    : "text-brand-600 hover:text-brand-950"
                }`}
              >
                EN
              </button>
            </div>

            {settings?.whatsappNumber && (
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClickWhatsApp("navbar")}
                className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg text-xs font-semibold text-brand-950 border border-brand-200 hover:border-brand-950 hover:bg-brand-50 active:bg-brand-100 transition-colors whitespace-nowrap"
              >
                WhatsApp
              </a>
            )}

              <Link
              href="/booking"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg text-xs sm:text-sm font-semibold text-brand-950 bg-gold-500 hover:bg-gold-400 active:bg-gold-600 transition-colors whitespace-nowrap"
            >
              {isEn ? "Book Now" : "Ajukan Booking"}
            </Link>

            <Link
              href="/booking"
              className="sm:hidden inline-flex items-center justify-center min-h-[44px] px-3.5 rounded-lg text-xs font-semibold text-brand-950 bg-gold-500 hover:bg-gold-400 active:bg-gold-600 transition-colors"
            >
              Booking
            </Link>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-lg text-xs font-semibold text-brand-950 border border-brand-200 hover:bg-brand-50 active:bg-brand-100 transition-colors"
              aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{isOpen ? "Tutup" : "Menu"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {isOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-b border-brand-200 bg-white px-4 pt-3 pb-6 shadow-md"
        >
          <nav aria-label="Navigasi Mobile" className="divide-y divide-brand-100">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between min-h-[44px] px-2 text-sm transition-colors ${
                    isActive
                      ? "text-brand-950 font-semibold border-l-2 border-gold-500 pl-3"
                      : "text-brand-600 hover:text-brand-950 font-medium"
                  }`}
                >
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-4 mt-3 border-t border-brand-200 grid grid-cols-1 gap-2.5">
            <div className="flex items-center justify-between px-1 pb-1">
              <span className="text-xs font-medium text-brand-600">
                {isEn ? "Language" : "Bahasa"}
              </span>
              <div className="inline-flex items-center rounded-lg border border-brand-200 bg-brand-50 p-0.5 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setLocale("id")}
                  className={`px-2.5 py-1 rounded-md ${
                    !isEn ? "bg-brand-950 text-white" : "text-brand-600"
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  className={`px-2.5 py-1 rounded-md ${
                    isEn ? "bg-brand-950 text-white" : "text-brand-600"
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
            <Link
              href="/booking"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center min-h-[44px] w-full rounded-lg text-sm font-semibold text-brand-950 bg-gold-500 hover:bg-gold-400 active:bg-gold-600 transition-colors"
            >
              {isEn ? "Book a Vehicle" : "Ajukan Booking Mobil"}
            </Link>
            {settings?.whatsappNumber && (
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackClickWhatsApp("mobile_menu");
                  setIsOpen(false);
                }}
                className="flex items-center justify-center min-h-[44px] w-full rounded-lg text-sm font-semibold text-white bg-wa-600 hover:bg-wa-700 transition-colors"
              >
                {isEn ? "Contact Admin on WhatsApp" : "Hubungi Admin via WhatsApp"}
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
