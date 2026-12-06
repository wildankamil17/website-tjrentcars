import { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ContactFormClient } from "./ContactFormClient";
import { OfficeLocationMap } from "@/components/location/OfficeLocationMap";
import { buildWhatsAppLink } from "@/lib/formatters";

export const metadata: Metadata = {
  title: "Kontak TJ Rentcar Jakarta | Booking dan Informasi",
  description:
    "Hubungi TJ Rentcar untuk informasi armada, tarif, jadwal, dan pemesanan rental mobil di Jakarta melalui kanal kontak resmi.",
  alternates: {
    canonical: "/kontak",
  },
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

async function getSettings() {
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

export default async function ContactPage() {
  const settings = await getSettings();

  const breadcrumbs = [{ name: "Kontak", item: "/kontak" }];

  const waLink = buildWhatsAppLink(
    settings?.whatsappNumber,
    "Halo TJ Rentcar, saya ingin bertanya tentang armada dan layanan rental mobil di Jakarta."
  );

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-brand-950 text-white border-b border-brand-800 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display tj-display-page font-bold text-white">
            Hubungi TJ Rentcar
          </h1>
          <p className="text-sm sm:text-base text-brand-200 mt-3 max-w-2xl leading-relaxed">
            Tanyakan ketersediaan armada, rute antar jemput bandara, perjalanan
            luar kota, atau kontrak bulanan langsung ke admin kami.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Info Side */}
          <div className="lg:col-span-5">
            <div className="bg-brand-950 text-white rounded-xl border border-brand-800 p-7 sm:p-8 space-y-6">
              <h2 className="font-display text-xl font-semibold text-white pb-4 border-b border-brand-800">
                Informasi kontak resmi
              </h2>

              <dl className="space-y-5 text-sm">
                <div>
                  <dt className="text-xs text-brand-300">WhatsApp resmi</dt>
                  <dd className="mt-1">
                    {settings?.whatsappNumber ? (
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-semibold text-gold-300 hover:text-white tabular-nums transition-colors"
                      >
                        +{String(settings.whatsappNumber).replace(/\D/g, "")}
                      </a>
                    ) : (
                      <span className="text-brand-200">
                        Gunakan formulir pesan di samping
                      </span>
                    )}
                  </dd>
                </div>

                {settings?.phoneNumber && (
                  <div className="pt-4 border-t border-brand-800">
                    <dt className="text-xs text-brand-300">Telepon kantor</dt>
                    <dd className="font-semibold text-white tabular-nums mt-1">
                      {settings.phoneNumber}
                    </dd>
                  </div>
                )}

                {settings?.email && (
                  <div className="pt-4 border-t border-brand-800">
                    <dt className="text-xs text-brand-300">Email resmi</dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${settings.email}`}
                        className="text-white hover:text-gold-300 break-all transition-colors"
                      >
                        {settings.email}
                      </a>
                    </dd>
                  </div>
                )}

                {settings?.businessHours && (
                  <div className="pt-4 border-t border-brand-800">
                    <dt className="text-xs text-brand-300">Jam operasional</dt>
                    <dd className="text-white mt-1">{settings.businessHours}</dd>
                  </div>
                )}

                <div className="pt-4 border-t border-brand-800">
                  <dt className="text-xs text-brand-300">Area layanan utama</dt>
                  <dd className="text-white mt-1 leading-relaxed">
                    {settings?.serviceAreas?.join(", ") ||
                      "Jakarta Pusat, Selatan, Barat, Timur, Utara, Bandara CGK & HLP"}
                  </dd>
                </div>

                {settings?.showPublicAddress && settings?.publicAddress && (
                  <div className="pt-4 border-t border-brand-800">
                    <dt className="text-xs text-brand-300">Alamat kantor</dt>
                    <dd className="text-white mt-1 leading-relaxed">
                      {settings.publicAddress}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl border border-brand-200 p-6 sm:p-9">
              <h2 className="font-display text-2xl font-bold text-brand-950 mb-1.5">
                Kirim pesan atau pertanyaan
              </h2>
              <p className="text-sm text-brand-600 mb-6 leading-relaxed">
                Isi formulir di bawah ini. Tim admin TJ Rentcar akan membalas
                pertanyaan Anda melalui WhatsApp atau email yang dicantumkan.
              </p>

              <ContactFormClient />
            </div>
          </div>
        </div>

        {/* Office Map Section */}
        <div className="mt-10">
          <OfficeLocationMap
            address={
              settings?.publicAddress ||
              "Jl. Muara 2 RT02/03 No.24 Tanjung Barat, Jagakarsa, Jakarta Selatan"
            }
            coordinates={settings?.publicCoordinates}
            businessName={settings?.businessName || "TJ Rentcar"}
          />
        </div>
      </div>
    </div>
  );
}
