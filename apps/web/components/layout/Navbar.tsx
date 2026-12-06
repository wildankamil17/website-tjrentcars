"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useSiteSettings } from "./SiteSettingsContext";
import { buildWhatsAppLink } from "@/lib/formatters";
import { trackClickWhatsApp } from "@/lib/analytics";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const settings = useSiteSettings();
  const pathname = usePathname();

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Armada", href: "/mobil" },
    { name: "Layanan", href: "/layanan" },
    { name: "Tentang Kami", href: "/tentang-kami" },
    { name: "Ketentuan", href: "/syarat-ketentuan" },
    { name: "Artikel", href: "/artikel" },
    { name: "Kontak", href: "/kontak" },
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
                Rental Mobil Jakarta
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
              Ajukan Booking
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
            <Link
              href="/booking"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center min-h-[44px] w-full rounded-lg text-sm font-semibold text-brand-950 bg-gold-500 hover:bg-gold-400 active:bg-gold-600 transition-colors"
            >
              Ajukan Booking Mobil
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
                Hubungi Admin via WhatsApp
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
