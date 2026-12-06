import { Suspense } from "react";
import { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { VehicleListClient } from "./VehicleListClient";
import { Vehicle } from "@/types";

export const metadata: Metadata = {
  title: "Daftar Mobil dan Harga Rental Jakarta | TJ Rentcar",
  description:
    "Lihat pilihan armada TJ Rentcar untuk kebutuhan perjalanan di Jakarta. Bandingkan spesifikasi, pilihan layanan, dan tarif yang tersedia.",
  alternates: {
    canonical: "/mobil",
  },
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

async function getInitialVehicles(): Promise<Vehicle[]> {
  try {
    const res = await fetch(`${API_BASE}/public/vehicles?limit=50`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch {
    return [];
  }
}

export default async function MobilCatalogPage() {
  const initialVehicles = await getInitialVehicles();

  const breadcrumbs = [{ name: "Pilihan Mobil", item: "/mobil" }];

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-brand-950 text-white border-b border-brand-800 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display tj-display-page font-bold text-white">
            Katalog Armada Rental Jakarta
          </h1>
          <p className="text-sm sm:text-base text-brand-200 mt-2.5 max-w-2xl leading-relaxed">
            Bandingkan kapasitas penumpang, transmisi, dan tarif awal untuk
            kebutuhan dalam kota Jakarta maupun perjalanan luar kota.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <Suspense
          fallback={
            <div className="py-12 text-center text-sm text-brand-600">
              Memuat katalog armada...
            </div>
          }
        >
          <VehicleListClient initialVehicles={initialVehicles} />
        </Suspense>
      </div>
    </div>
  );
}
