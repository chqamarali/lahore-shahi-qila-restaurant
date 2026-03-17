"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  ShoppingBag,
  UtensilsCrossed,
  FileEdit,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { useAdminStore } from "@/store/adminStore";
import Logo from "@/components/Logo";

const navItems = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: LayoutDashboard,
    permission: "dashboard" as const,
  },
  {
    href: "/admin/orders",
    label: "Orders",
    icon: ShoppingBag,
    permission: "orders" as const,
  },
  {
    href: "/admin/menu",
    label: "Menu",
    icon: UtensilsCrossed,
    permission: "menu" as const,
  },
  {
    href: "/admin/content",
    label: "Content",
    icon: FileEdit,
    permission: "content" as const,
  },
];

export default function AdminSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, hasPermission } = useAdminStore();

  const handleLogout = () => {
    logout();
    router.push("/admin/login");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 border-b border-[#D4AF37]/20">
        <Link href="/admin" className="block">
          {isCollapsed ? (
            <Logo size="sm" showText={false} />
          ) : (
            <Logo size="sm" showText={true} />
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          if (!hasPermission(item.permission)) return null;

          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                isActive
                  ? "bg-[#D4AF37] text-[#2C1810]"
                  : "text-[#F5E6C8]/70 hover:bg-[#D4AF37]/10 hover:text-[#F5E6C8]"
              }`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? "" : "group-hover:text-[#D4AF37]"}`} />
              {!isCollapsed && (
                <>
                  <span className="flex-1">{item.label}</span>
                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  />
                </>
              )}
            </Link>
          );
        })}
      </nav>

      {/* View Website Link */}
      <div className="p-4 border-t border-[#D4AF37]/20">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#F5E6C8]/70 hover:bg-[#D4AF37]/10 hover:text-[#F5E6C8] transition-all"
        >
          <ExternalLink className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && <span>View Website</span>}
        </a>
      </div>

      {/* User Section */}
      <div className="p-4 border-t border-[#D4AF37]/20">
        <div className={`flex items-center gap-3 ${isCollapsed ? "justify-center" : ""}`}>
          <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-semibold flex-shrink-0">
            {user?.name?.charAt(0) || "A"}
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-[#F5E6C8] font-medium truncate">{user?.name}</p>
              <p className="text-[#F5E6C8]/50 text-xs capitalize">{user?.role}</p>
            </div>
          )}
        </div>

        <button
          onClick={handleLogout}
          className={`mt-4 w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-all ${
            isCollapsed ? "justify-center" : ""
          }`}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#2C1810] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8]"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "tween", duration: 0.3 }}
            className="lg:hidden fixed inset-y-0 left-0 w-[280px] bg-[#2C1810] border-r border-[#D4AF37]/20 z-50"
          >
            <button
              onClick={() => setIsMobileOpen(false)}
              className="absolute top-4 right-4 p-2 text-[#F5E6C8]/50 hover:text-[#F5E6C8]"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 bg-[#2C1810] border-r border-[#D4AF37]/20 transition-all duration-300 z-40 ${
          isCollapsed ? "w-[80px]" : "w-[280px]"
        }`}
      >
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#2C1810] hover:bg-[#F4D03F] transition-colors z-10"
        >
          <ChevronRight
            className={`w-4 h-4 transition-transform ${isCollapsed ? "" : "rotate-180"}`}
          />
        </button>
        <SidebarContent />
      </aside>
    </>
  );
}
