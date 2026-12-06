"use client";

import { Search, RotateCcw } from "lucide-react";

interface VehicleFilterProps {
  search: string;
  onSearchChange: (val: string) => void;
  category: string;
  onCategoryChange: (val: string) => void;
  transmission: string;
  onTransmissionChange: (val: string) => void;
  serviceType: string;
  onServiceTypeChange: (val: string) => void;
  sort: string;
  onSortChange: (val: string) => void;
  onReset: () => void;
}

export function VehicleFilter({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  transmission,
  onTransmissionChange,
  serviceType,
  onServiceTypeChange,
  sort,
  onSortChange,
  onReset,
}: VehicleFilterProps) {
  return (
    <div className="bg-brand-50 p-4 sm:p-6 rounded-xl border border-brand-200 mb-8 space-y-4">
      {/* Search Input */}
      <div>
        <label
          htmlFor="filter-search"
          className="text-xs font-semibold text-brand-700 block mb-1.5"
        >
          Cari nama atau merek mobil
        </label>
        <div className="relative">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-500 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="filter-search"
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Contoh: Avanza, Innova, Honda Jazz"
            className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-lg border border-brand-200 bg-white text-sm text-brand-950 placeholder:text-brand-500 focus:border-brand-950 transition-colors"
          />
        </div>
      </div>

      {/* Filter Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div>
          <label
            htmlFor="filter-category"
            className="text-xs font-semibold text-brand-700 block mb-1.5"
          >
            Tipe mobil
          </label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-brand-200 bg-white text-sm text-brand-950 focus:border-brand-950"
          >
            <option value="">Semua tipe</option>
            <option value="MPV">MPV</option>
            <option value="Medium MPV">Medium MPV</option>
            <option value="SUV">SUV</option>
            <option value="Sedan">Sedan</option>
            <option value="Luxury">Luxury / Mewah</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-transmission"
            className="text-xs font-semibold text-brand-700 block mb-1.5"
          >
            Transmisi
          </label>
          <select
            id="filter-transmission"
            value={transmission}
            onChange={(e) => onTransmissionChange(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-brand-200 bg-white text-sm text-brand-950 focus:border-brand-950"
          >
            <option value="">Semua transmisi</option>
            <option value="AUTOMATIC">Matic (Otomatis)</option>
            <option value="MANUAL">Manual</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-service"
            className="text-xs font-semibold text-brand-700 block mb-1.5"
          >
            Layanan
          </label>
          <select
            id="filter-service"
            value={serviceType}
            onChange={(e) => onServiceTypeChange(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-brand-200 bg-white text-sm text-brand-950 focus:border-brand-950"
          >
            <option value="">Semua layanan</option>
            <option value="WITH_DRIVER">Dengan sopir</option>
            <option value="SELF_DRIVE">Lepas kunci</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-sort"
            className="text-xs font-semibold text-brand-700 block mb-1.5"
          >
            Urutkan
          </label>
          <select
            id="filter-sort"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-brand-200 bg-white text-sm text-brand-950 focus:border-brand-950"
          >
            <option value="newest">Terbaru</option>
            <option value="price_asc">Harga terendah</option>
            <option value="price_desc">Harga tertinggi</option>
            <option value="name_asc">Nama (A - Z)</option>
          </select>
        </div>

        <div className="flex items-end sm:col-span-2 lg:col-span-1">
          <button
            type="button"
            onClick={onReset}
            className="w-full min-h-[44px] flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-brand-300 bg-white text-brand-950 hover:border-brand-950 hover:bg-brand-100 active:bg-brand-200 text-xs font-semibold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-brand-600" aria-hidden="true" />
            <span>Reset Filter</span>
          </button>
        </div>
      </div>
    </div>
  );
}
