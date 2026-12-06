"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useSiteSettings } from "./SiteSettingsContext";
import { buildWhatsAppLink } from "@/lib/formatters";
import { trackClickWhatsApp } from "@/lib/analytics";

export function Footer() {
  const settings = useSiteSettings();

  const businessName = settings?.businessName || "TJ Rentcar";
  const waLink = buildWhatsAppLink(
    settings?.whatsappNumber,
    "Halo TJ Rentcar, saya ingin informasi ketersediaan mobil dan layanan rental di Jakarta."
  );

  return (
    <footer className="bg-brand-950 text-brand-200 border-t border-brand-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Asymmetric 3-part editorial footer layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-brand-800">
          {/* Brand & Direct Jakarta Operations (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-4">
              <BrandLogo
                logoUrl={settings?.logoUrl}
                alt={`${businessName}, PT. TJB Nusantara Rental Car`}
                surface="dark"
                size="md"
              />
              <div>
                <p className="font-display text-xl font-semibold text-white leading-tight">
                  {businessName}
                </p>
                <p className="text-xs text-gold-300 mt-0.5">
                  PT. TJB Nusantara Rental Car
                </p>
              </div>
            </div>

            <p className="text-sm text-brand-300 leading-relaxed max-w-md">
              {settings?.tagline ||
                "Layanan rental mobil Jakarta dengan pilihan sewa dengan sopir, lepas kunci, harian, mingguan, bulanan, antar jemput bandara, serta perjalanan luar kota."}
            </p>

            <dl className="space-y-3 text-sm pt-2 border-t border-brand-800 max-w-md">
              <div>
                <dt className="text-xs text-brand-300">Area layanan</dt>
                <dd className="text-white mt-0.5">
                  {settings?.serviceAreas?.join(", ") ||
                    "Jakarta Pusat, Selatan, Barat, Timur, Utara"}
                </dd>
              </div>

              {settings?.showPublicAddress && settings?.publicAddress && (
                <div>
                  <dt className="text-xs text-brand-300">Kantor operasional</dt>
                  <dd className="text-white mt-0.5">{settings.publicAddress}</dd>
                </div>
              )}

              {settings?.businessHours && (
                <div>
                  <dt className="text-xs text-brand-300">Jam operasional</dt>
                  <dd className="text-white mt-0.5">{settings.businessHours}</dd>
                </div>
              )}

              {settings?.whatsappNumber && (
                <div>
                  <dt className="text-xs text-brand-300">WhatsApp reservasi</dt>
                  <dd className="mt-0.5">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackClickWhatsApp("footer")}
                      className="text-gold-300 hover:text-white font-semibold tabular-nums transition-colors"
                    >
                      +{String(settings.whatsappNumber).replace(/\D/g, "")}
                    </a>
                  </dd>
                </div>
              )}

              {settings?.email && (
                <div>
                  <dt className="text-xs text-brand-300">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-white hover:text-gold-300 break-all transition-colors"
                    >
                      {settings.email}
                    </a>
                  </dd>
                </div>
              )}

              <div>
                <dt className="text-xs text-brand-300">Media Sosial &amp; Maps</dt>
                <dd className="mt-1 flex flex-wrap gap-3 text-xs font-medium">
                  <a
                    href="https://www.instagram.com/tjrentcar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-gold-300 transition-colors"
                  >
                    Instagram @tjrentcar
                  </a>
                  <a
                    href="https://www.tiktok.com/@tjrentcar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-gold-300 transition-colors"
                  >
                    TikTok @tjrentcar
                  </a>
                  <a
                    href="https://maps.app.goo.gl/z2ZCKKCKM9ZP64tQ9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold-300 hover:text-gold-200 transition-colors"
                  >
                    Google Maps
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Services Column (4 cols) */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold text-gold-300 mb-4 pb-2 border-b border-brand-800">
              Skema Layanan Jakarta
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Rental dengan Sopir", href: "/layanan/dengan-sopir" },
                { label: "Rental Lepas Kunci", href: "/layanan/lepas-kunci" },
                { label: "Sewa Mobil Harian", href: "/layanan/sewa-harian" },
                { label: "Rental Mingguan", href: "/layanan/sewa-mingguan" },
                { label: "Rental Bulanan Korporat", href: "/layanan/sewa-bulanan" },
                { label: "Antar Jemput Bandara CGK & HLP", href: "/layanan/antar-jemput-bandara" },
                { label: "Perjalanan Luar Kota dari Jakarta", href: "/layanan/perjalanan-luar-kota" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-brand-200 hover:text-gold-300 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation & Legal Column (3 cols) */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold text-gold-300 mb-4 pb-2 border-b border-brand-800">
              Informasi &amp; Reservasi
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Katalog Armada", href: "/mobil" },
                { label: "Galeri Armada", href: "/galeri" },
                { label: "Formulir Booking", href: "/booking" },
                { label: "Tentang TJ Rentcar", href: "/tentang-kami" },
                { label: "Ulasan Pelanggan", href: "/ulasan" },
                { label: "Syarat & Ketentuan", href: "/syarat-ketentuan" },
                { label: "Kebijakan Privasi", href: "/kebijakan-privasi" },
                { label: "Artikel & Panduan", href: "/artikel" },
                { label: "Kontak", href: "/kontak" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-brand-200 hover:text-gold-300 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Admin Row */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-brand-300">
          <p>
            © {new Date().getFullYear()} {businessName}. Hak cipta dilindungi.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link
              href="/syarat-ketentuan"
              className="hover:text-white transition-colors py-1"
            >
              Syarat &amp; Ketentuan
            </Link>
            <Link
              href="/kebijakan-privasi"
              className="hover:text-white transition-colors py-1"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/admin/login"
              className="hover:text-white transition-colors py-1"
            >
              Portal Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
