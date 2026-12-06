import { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { BookingFormClient } from "./BookingFormClient";
import { Vehicle } from "@/types";

export const metadata: Metadata = {
  title: "Formulir Booking Rental Mobil | TJ Rentcar Jakarta",
  description:
    "Formulir pengajuan pemesanan rental mobil online TJ Rentcar di Jakarta. Pilih kendaraan, tentukan jadwal penjemputan, dan kirim permintaan booking.",
  robots: {
    index: false,
    follow: true,
  },
};

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000/api/v1";

async function getActiveVehicles(): Promise<Vehicle[]> {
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

export default async function BookingPage({
  searchParams,
}: {
  searchParams: {
    vehicleId?: string;
    pickupAt?: string;
    returnAt?: string;
    serviceType?: string;
    billingUnit?: string;
  };
}) {
  const vehicles = await getActiveVehicles();

  const breadcrumbs = [{ name: "Pemesanan", item: "/booking" }];

  return (
    <div>
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-brand-950 text-white border-b border-brand-800 py-10 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display tj-display-page font-bold text-white">
            Formulir Pemesanan Rental Mobil
          </h1>
          <p className="text-sm text-brand-200 mt-2.5 leading-relaxed max-w-2xl">
            Lengkapi detail armada, jadwal, dan titik penjemputan di bawah ini.
            Permintaan booking masuk dengan status{" "}
            <strong className="text-gold-300">Pending</strong> dan dikonfirmasi
            oleh admin TJ Rentcar setelah pengecekan unit.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <BookingFormClient
          vehicles={vehicles}
          initialVehicleId={searchParams.vehicleId}
          initialPickupAt={searchParams.pickupAt}
          initialReturnAt={searchParams.returnAt}
          initialServiceType={searchParams.serviceType}
          initialBillingUnit={searchParams.billingUnit}
        />
      </div>
    </div>
  );
}
