"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  CalendarCheck,
  Calendar,
  Car,
  Layers,
  FileText,
  BookOpen,
  Settings,
  LogOut,
  MessageSquare,
  X,
} from "lucide-react";
import { api } from "@/lib/api-client";
import { BrandLogo } from "@/components/brand/BrandLogo";

interface AdminSidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export function AdminSidebar({ mobileOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, onClose]);

  const handleLogout = async () => {
    try {
      await api.adminLogout();
    } catch {}
    router.push("/admin/login");
  };

  const menu = [
    { name: "Ringkasan", href: "/admin", icon: LayoutDashboard },
    { name: "Data Booking", href: "/admin/booking", icon: CalendarCheck },
    { name: "Kalender & Blokir", href: "/admin/kalender", icon: Calendar },
    { name: "Kelola Armada", href: "/admin/mobil", icon: Car },
    { name: "Layanan Rental", href: "/admin/layanan", icon: Layers },
    { name: "Konten & FAQ", href: "/admin/konten", icon: FileText },
    { name: "Artikel Blog", href: "/admin/artikel", icon: BookOpen },
    { name: "Pesan Kontak", href: "/admin/kontak", icon: MessageSquare },
    { name: "Pengaturan Bisnis", href: "/admin/pengaturan", icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        id="admin-sidebar"
        aria-label="Navigasi Admin"
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-brand-950 text-slate-300 flex flex-col justify-between h-dvh lg:h-screen lg:sticky lg:top-0 border-r border-brand-900 shrink-0 transition-transform duration-200 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col min-h-0 flex-1">
          {/* Brand */}
          <div className="p-4 sm:p-5 border-b border-brand-800 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center space-x-3 min-w-0">
              <BrandLogo surface="dark" size="sm" />
              <div className="min-w-0">
                <span className="text-sm font-extrabold text-white tracking-tight block truncate">
                  TJ Rentcar
                </span>
                <span className="text-[10px] text-gold-400 font-semibold uppercase tracking-wider block">
                  Admin Portal
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup menu admin"
              className="lg:hidden inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg text-slate-300 hover:text-white hover:bg-brand-800"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Menu */}
          <nav className="p-4 space-y-1.5 overflow-y-auto flex-1">
            {menu.map((item) => {
              const isActive =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center space-x-3 px-3.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? "bg-brand-800 text-gold-300 font-bold shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-brand-900/60"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-gold-400" : "text-slate-400"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer / Logout */}
        <div className="p-4 border-t border-brand-900 shrink-0">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3.5 min-h-[44px] rounded-xl text-xs font-semibold text-rose-300 hover:text-white hover:bg-rose-900/30 transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Keluar Sesi</span>
          </button>
        </div>
      </aside>
    </>
  );
}
