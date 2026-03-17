"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAdminStore } from "@/store/adminStore";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated } = useAdminStore();
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = () => {
      const isLoginPage = pathname === "/admin/login";

      if (!isAuthenticated && !isLoginPage) {
        router.push("/admin/login");
      } else if (isAuthenticated && isLoginPage) {
        router.push("/admin");
      }

      setIsLoading(false);
    };

    checkAuth();
  }, [isAuthenticated, pathname, router]);

  // Show loading while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#1a0808] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#D4AF37]/30 border-t-[#D4AF37] rounded-full animate-spin" />
          <p className="text-[#F5E6C8]/60">Loading...</p>
        </div>
      </div>
    );
  }

  // Login page - no sidebar
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  // Main admin layout with sidebar
  return (
    <div className="min-h-screen bg-[#1a0808]">
      <AdminSidebar />

      {/* Main Content */}
      <main className="lg:ml-[280px] min-h-screen transition-all duration-300">
        <div className="p-4 lg:p-8 pt-16 lg:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
}
