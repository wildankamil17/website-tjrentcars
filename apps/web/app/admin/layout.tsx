"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AdminSidebar } from "./AdminSidebar";
import { api } from "@/lib/api-client";
import { Loader2, Menu } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";

  const [loading, setLoading] = useState(!isLoginPage);
  const [admin, setAdmin] = useState<any | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  const handleCloseMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    if (isLoginPage) {
      setLoading(false);
      return;
    }

    api
      .getAdminMe()
      .then((data) => {
        setAdmin(data);
        setLoading(false);
      })
      .catch(() => {
        router.push("/admin/login");
      });
  }, [pathname, isLoginPage, router]);

  if (isLoginPage) {
    return <div className="min-h-screen bg-slate-900">{children}</div>;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center px-4">
        <Loader2 className="w-8 h-8 animate-spin text-brand-900 mb-3" />
        <span className="text-xs font-semibold text-slate-600">
          Memverifikasi sesi admin...
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-100">
      <AdminSidebar mobileOpen={mobileMenuOpen} onClose={handleCloseMenu} />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sticky top-0 z-30 shadow-xs">
          <div className="flex items-center gap-3 min-w-0">
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi admin"
              aria-expanded={mobileMenuOpen}
              aria-controls="admin-sidebar"
              className="lg:hidden inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg border border-slate-200 text-xs font-semibold text-brand-950 hover:bg-slate-50 shrink-0"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
              <span>Menu</span>
            </button>
            <span className="hidden md:inline text-xs text-slate-600 font-medium truncate">
              Portal Operasional Resmi TJ Rentcar Jakarta
            </span>
            <span className="md:hidden text-xs text-slate-600 font-semibold truncate">
              Admin TJ Rentcar
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs shrink-0">
            <span className="font-semibold text-brand-950 truncate max-w-[110px] sm:max-w-none">
              {admin?.name || "Admin"}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-gold-100 text-gold-800 font-bold uppercase text-[10px] shrink-0">
              {admin?.role || "ADMIN"}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
