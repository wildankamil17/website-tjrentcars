import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rental Mobil Jakarta | TJ Rentcar",
    template: "%s",
  },
  description:
    "Rental mobil Jakarta dengan sopir dan lepas kunci dari TJ Rentcar. Pilihan sewa harian, mingguan, bulanan, antar jemput bandara, dan perjalanan luar kota.",
  applicationName: "TJ Rentcar",
  authors: [{ name: "TJ Rentcar" }],
  generator: "Next.js",
  keywords: [
    "rental mobil Jakarta",
    "sewa mobil Jakarta",
    "rental mobil dengan sopir Jakarta",
    "rental mobil lepas kunci Jakarta",
    "sewa mobil harian Jakarta",
    "antar jemput bandara Jakarta",
    "TJ Rentcar",
  ],
  creator: "TJ Rentcar",
  publisher: "TJ Rentcar",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/brand/tj-rentcar-logo.jpeg",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    title: "Rental Mobil Jakarta | TJ Rentcar",
    description:
      "Rental mobil Jakarta dengan sopir dan lepas kunci. Paket harian, mingguan, bulanan, & antar jemput bandara.",
    siteName: "TJ Rentcar",
    images: [
      {
        url: "/brand/tj-rentcar-logo.jpeg",
        width: 800,
        height: 800,
        alt: "TJ Rentcar - Rental Mobil Jakarta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rental Mobil Jakarta | TJ Rentcar",
    description:
      "Rental mobil Jakarta dengan sopir dan lepas kunci. Paket harian, mingguan, bulanan, & antar jemput bandara.",
    images: ["/brand/tj-rentcar-logo.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: gscVerification ? { google: gscVerification } : undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="font-sans antialiased bg-white text-brand-950 selection:bg-gold-200 selection:text-brand-950">
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}
        {children}
      </body>
    </html>
  );
}
