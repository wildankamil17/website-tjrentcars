import "dotenv/config";
import { PrismaClient, ServiceType, BillingUnit, Transmission } from "@prisma/client";

const prisma = new PrismaClient();

const DRIVER_IN_CITY_DAILY = 250000;

interface CatalogVehicle {
  slug: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  category: string;
  seats: number;
  daily: number;
  weekly: number;
  monthly: number;
  sortOrder: number;
}

const CATALOG_2026: CatalogVehicle[] = [
  {
    slug: "brio-2024-at",
    name: "Brio 2024 [AT]",
    brand: "Honda",
    model: "Brio",
    year: 2024,
    category: "City Car",
    seats: 5,
    daily: 350000,
    weekly: 2200000,
    monthly: 7500000,
    sortOrder: 1,
  },
  {
    slug: "brio-2026-at",
    name: "Brio 2026 [AT]",
    brand: "Honda",
    model: "Brio",
    year: 2026,
    category: "City Car",
    seats: 5,
    daily: 400000,
    weekly: 2400000,
    monthly: 7800000,
    sortOrder: 2,
  },
  {
    slug: "new-calya-2023-at",
    name: "New Calya 2023 [AT]",
    brand: "Toyota",
    model: "Calya",
    year: 2023,
    category: "MPV",
    seats: 7,
    daily: 350000,
    weekly: 2100000,
    monthly: 6500000,
    sortOrder: 3,
  },
  {
    slug: "new-calya-2026-at",
    name: "New Calya 2026 [AT]",
    brand: "Toyota",
    model: "Calya",
    year: 2026,
    category: "MPV",
    seats: 7,
    daily: 400000,
    weekly: 2300000,
    monthly: 6800000,
    sortOrder: 4,
  },
  {
    slug: "new-agya-2026-at",
    name: "New Agya 2026 [AT]",
    brand: "Toyota",
    model: "Agya",
    year: 2026,
    category: "City Car",
    seats: 5,
    daily: 400000,
    weekly: 2400000,
    monthly: 7600000,
    sortOrder: 5,
  },
  {
    slug: "new-avanza-e-2026-at",
    name: "New Avanza E 2026 [AT]",
    brand: "Toyota",
    model: "Avanza E",
    year: 2026,
    category: "MPV",
    seats: 7,
    daily: 500000,
    weekly: 3200000,
    monthly: 8500000,
    sortOrder: 6,
  },
  {
    slug: "new-avanza-g-2026-at",
    name: "New Avanza G 2026 [AT]",
    brand: "Toyota",
    model: "Avanza G",
    year: 2026,
    category: "MPV",
    seats: 7,
    daily: 550000,
    weekly: 3500000,
    monthly: 9000000,
    sortOrder: 7,
  },
  {
    slug: "new-innova-2025-at",
    name: "New Innova 2025 [AT]",
    brand: "Toyota",
    model: "Innova",
    year: 2025,
    category: "Medium MPV",
    seats: 7,
    daily: 800000,
    weekly: 4900000,
    monthly: 13000000,
    sortOrder: 8,
  },
  {
    slug: "new-stargazer-2026-at",
    name: "New Stargazer 2026 [AT]",
    brand: "Hyundai",
    model: "Stargazer",
    year: 2026,
    category: "MPV",
    seats: 7,
    daily: 550000,
    weekly: 3500000,
    monthly: 8500000,
    sortOrder: 9,
  },
  {
    slug: "new-livina-2020-at",
    name: "New Livina 2020 [AT]",
    brand: "Nissan",
    model: "Livina",
    year: 2020,
    category: "MPV",
    seats: 7,
    daily: 500000,
    weekly: 3200000,
    monthly: 8000000,
    sortOrder: 10,
  },
  {
    slug: "new-ertiga-2019-at",
    name: "New Ertiga 2019 [AT]",
    brand: "Suzuki",
    model: "Ertiga",
    year: 2019,
    category: "MPV",
    seats: 7,
    daily: 500000,
    weekly: 3200000,
    monthly: 8000000,
    sortOrder: 11,
  },
  {
    slug: "new-ertiga-sport-2019-at",
    name: "New Ertiga Sport 2019 [AT]",
    brand: "Suzuki",
    model: "Ertiga Sport",
    year: 2019,
    category: "MPV",
    seats: 7,
    daily: 500000,
    weekly: 3200000,
    monthly: 8000000,
    sortOrder: 12,
  },
  {
    slug: "terios-2022-at",
    name: "Terios 2022 [AT]",
    brand: "Daihatsu",
    model: "Terios",
    year: 2022,
    category: "SUV",
    seats: 7,
    daily: 500000,
    weekly: 3200000,
    monthly: 8000000,
    sortOrder: 13,
  },
];

async function upsertRate(
  vehicleId: string,
  serviceType: ServiceType,
  billingUnit: BillingUnit,
  amount: number,
  notes: string
) {
  await prisma.vehicleRate.upsert({
    where: {
      vehicleId_serviceType_billingUnit: {
        vehicleId,
        serviceType,
        billingUnit,
      },
    },
    update: { amount, isActive: true, notes },
    create: {
      vehicleId,
      serviceType,
      billingUnit,
      amount,
      isActive: true,
      notes,
    },
  });
}

async function main() {
  console.log("Menyelaraskan Katalog 2026 TJ Rentcar...");

  for (const item of CATALOG_2026) {
    const vehicle = await prisma.vehicle.upsert({
      where: { slug: item.slug },
      update: {
        name: item.name,
        brand: item.brand,
        model: item.model,
        year: item.year,
        category: item.category,
        transmission: Transmission.AUTOMATIC,
        seats: item.seats,
        fuelType: "Bensin",
        isActive: true,
        sortOrder: item.sortOrder,
      },
      create: {
        slug: item.slug,
        name: item.name,
        brand: item.brand,
        model: item.model,
        year: item.year,
        category: item.category,
        transmission: Transmission.AUTOMATIC,
        seats: item.seats,
        doors: 5,
        fuelType: "Bensin",
        isActive: true,
        sortOrder: item.sortOrder,
      },
    });

    await upsertRate(
      vehicle.id,
      ServiceType.SELF_DRIVE,
      BillingUnit.DAILY,
      item.daily,
      "Lepas kunci harian (Katalog 2026)"
    );
    await upsertRate(
      vehicle.id,
      ServiceType.SELF_DRIVE,
      BillingUnit.WEEKLY,
      item.weekly,
      "Lepas kunci paket mingguan (Katalog 2026)"
    );
    await upsertRate(
      vehicle.id,
      ServiceType.SELF_DRIVE,
      BillingUnit.MONTHLY,
      item.monthly,
      "Lepas kunci paket bulanan (Katalog 2026)"
    );
    await upsertRate(
      vehicle.id,
      ServiceType.WITH_DRIVER,
      BillingUnit.DAILY,
      item.daily + DRIVER_IN_CITY_DAILY,
      "Unit + jasa supir dalam kota 12 jam (+Rp 250.000; luar kota +Rp 350.000/12 jam)"
    );

    console.log(`✓ ${item.name}`);
  }

  // Sync official contact & address from Katalog 2026 (JSON-encoded to match settings.controller.ts)
  const officialSettings: Array<[string, unknown]> = [
    ["businessName", "TJ Rentcar"],
    ["whatsappNumber", "6289655195880"],
    ["email", "tjrentcarjakarta@gmail.com"],
    [
      "publicAddress",
      "Jl. Muara 2 RT02/03 No.24 Tanjung Barat, Jagakarsa, Jakarta Selatan",
    ],
    ["showPublicAddress", true],
  ];

  for (const [key, rawValue] of officialSettings) {
    const value = JSON.stringify(rawValue);
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }

  console.log("✅ Katalog 2026 (13 unit + tarif harian/mingguan/bulanan + kontak resmi) berhasil disinkronkan.");
}

main()
  .catch((e) => {
    console.error("❌ Gagal sinkronisasi katalog:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
