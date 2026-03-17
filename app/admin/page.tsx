"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Clock,
  TrendingUp,
  Star,
  Package,
  ChefHat,
  Truck,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { useOrderStore, formatPrice, getStatusInfo } from "@/store/orderStore";
import { useMenuStore } from "@/store/menuStore";
import { useAdminStore } from "@/store/adminStore";
import Link from "next/link";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  trend?: { value: number; isPositive: boolean };
  color: string;
}

function StatCard({ title, value, icon: Icon, trend, color }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#2C1810] border border-[#D4AF37]/20 rounded-xl p-6"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[#F5E6C8]/60 text-sm">{title}</p>
          <p className="text-2xl font-bold text-[#F5E6C8] mt-2">{value}</p>
          {trend && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${trend.isPositive ? "text-green-400" : "text-red-400"}`}>
              {trend.isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              <span>{trend.value}% from last week</span>
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );
}

export default function AdminDashboard() {
  const { user } = useAdminStore();
  const { orders, getAllOrders } = useOrderStore();
  const { categories, initializeFromJson, getAllItems } = useMenuStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    initializeFromJson();
  }, [initializeFromJson]);

  if (!mounted) {
    return null;
  }

  const allOrders = getAllOrders();
  const pendingOrders = allOrders.filter((o) => o.status === "pending");
  const preparingOrders = allOrders.filter((o) => o.status === "preparing");
  const outForDeliveryOrders = allOrders.filter((o) => o.status === "out_for_delivery");
  const deliveredOrders = allOrders.filter((o) => o.status === "delivered");
  const totalRevenue = allOrders.reduce((sum, order) => sum + order.totalPrice, 0);
  const allItems = getAllItems();

  // Get popular items (items that appear most in orders)
  const itemCounts: Record<string, { name: string; count: number; revenue: number }> = {};
  allOrders.forEach((order) => {
    order.items.forEach((item) => {
      if (!itemCounts[item.id]) {
        itemCounts[item.id] = { name: item.name, count: 0, revenue: 0 };
      }
      itemCounts[item.id].count += item.quantity;
      itemCounts[item.id].revenue += item.price * item.quantity;
    });
  });

  const popularItems = Object.entries(itemCounts)
    .sort(([, a], [, b]) => b.count - a.count)
    .slice(0, 5);

  const recentOrders = allOrders.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
          Welcome back, {user?.name?.split(" ")[0]}
        </h1>
        <p className="text-[#F5E6C8]/60 mt-1">
          Here&apos;s what&apos;s happening with your restaurant today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Orders"
          value={allOrders.length}
          icon={ShoppingBag}
          trend={{ value: 12, isPositive: true }}
          color="bg-blue-500"
        />
        <StatCard
          title="Pending Orders"
          value={pendingOrders.length}
          icon={Clock}
          color="bg-yellow-500"
        />
        <StatCard
          title="Total Revenue"
          value={formatPrice(totalRevenue)}
          icon={TrendingUp}
          trend={{ value: 8, isPositive: true }}
          color="bg-green-500"
        />
        <StatCard
          title="Menu Items"
          value={allItems.length}
          icon={Star}
          color="bg-purple-500"
        />
      </div>

      {/* Order Status Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {[
          { status: "pending", count: pendingOrders.length, icon: Package, color: "yellow" },
          { status: "preparing", count: preparingOrders.length, icon: ChefHat, color: "orange" },
          { status: "out_for_delivery", count: outForDeliveryOrders.length, icon: Truck, color: "blue" },
          { status: "delivered", count: deliveredOrders.length, icon: CheckCircle, color: "green" },
        ].map((item) => {
          const statusInfo = getStatusInfo(item.status as "pending" | "preparing" | "out_for_delivery" | "delivered");
          return (
            <motion.div
              key={item.status}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`bg-${item.color}-500/10 border border-${item.color}-500/30 rounded-xl p-4 flex items-center gap-4`}
              style={{
                backgroundColor: `rgb(var(--color-${item.color}-500) / 0.1)`,
                borderColor: `rgb(var(--color-${item.color}-500) / 0.3)`,
              }}
            >
              <div className={`p-2 rounded-lg bg-${item.color}-500/20`}>
                <item.icon className={`w-5 h-5 ${statusInfo.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#F5E6C8]">{item.count}</p>
                <p className="text-[#F5E6C8]/60 text-sm">{statusInfo.label}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#2C1810] border border-[#D4AF37]/20 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
              Recent Orders
            </h2>
            <Link
              href="/admin/orders"
              className="text-[#D4AF37] text-sm hover:underline"
            >
              View All
            </Link>
          </div>

          {recentOrders.length > 0 ? (
            <div className="space-y-4">
              {recentOrders.map((order) => {
                const statusInfo = getStatusInfo(order.status);
                return (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-4 bg-[#1a0808]/50 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${statusInfo.bgColor}/20`}>
                        <span className="text-xl">{statusInfo.emoji}</span>
                      </div>
                      <div>
                        <p className="text-[#F5E6C8] font-medium font-mono text-sm">
                          {order.id}
                        </p>
                        <p className="text-[#F5E6C8]/60 text-sm">
                          {order.items.length} items
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[#D4AF37] font-semibold">
                        {formatPrice(order.totalPrice)}
                      </p>
                      <p className={`text-sm ${statusInfo.color}`}>
                        {statusInfo.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-[#F5E6C8]/50">
              <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No orders yet</p>
            </div>
          )}
        </motion.div>

        {/* Popular Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#2C1810] border border-[#D4AF37]/20 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
              Popular Items
            </h2>
            <Link
              href="/admin/menu"
              className="text-[#D4AF37] text-sm hover:underline"
            >
              Manage Menu
            </Link>
          </div>

          {popularItems.length > 0 ? (
            <div className="space-y-4">
              {popularItems.map(([id, item], index) => (
                <div
                  key={id}
                  className="flex items-center justify-between p-4 bg-[#1a0808]/50 rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-semibold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-[#F5E6C8] font-medium">{item.name}</p>
                      <p className="text-[#F5E6C8]/60 text-sm">
                        {item.count} orders
                      </p>
                    </div>
                  </div>
                  <p className="text-[#D4AF37] font-semibold">
                    {formatPrice(item.revenue)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-[#F5E6C8]/50">
              <Star className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No data available yet</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#2C1810] border border-[#D4AF37]/20 rounded-xl p-6"
      >
        <h2 className="text-xl font-semibold text-[#F5E6C8] mb-6 font-[family-name:var(--font-playfair)]">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            href="/admin/menu"
            className="flex flex-col items-center gap-3 p-4 bg-[#1a0808]/50 rounded-lg hover:bg-[#D4AF37]/10 transition-colors group"
          >
            <div className="p-3 rounded-lg bg-[#D4AF37]/20 group-hover:bg-[#D4AF37]/30 transition-colors">
              <Star className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <span className="text-[#F5E6C8] text-sm">Add Menu Item</span>
          </Link>
          <Link
            href="/admin/orders"
            className="flex flex-col items-center gap-3 p-4 bg-[#1a0808]/50 rounded-lg hover:bg-[#D4AF37]/10 transition-colors group"
          >
            <div className="p-3 rounded-lg bg-[#D4AF37]/20 group-hover:bg-[#D4AF37]/30 transition-colors">
              <ShoppingBag className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <span className="text-[#F5E6C8] text-sm">View Orders</span>
          </Link>
          <Link
            href="/admin/content"
            className="flex flex-col items-center gap-3 p-4 bg-[#1a0808]/50 rounded-lg hover:bg-[#D4AF37]/10 transition-colors group"
          >
            <div className="p-3 rounded-lg bg-[#D4AF37]/20 group-hover:bg-[#D4AF37]/30 transition-colors">
              <Star className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <span className="text-[#F5E6C8] text-sm">Edit Content</span>
          </Link>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-4 bg-[#1a0808]/50 rounded-lg hover:bg-[#D4AF37]/10 transition-colors group"
          >
            <div className="p-3 rounded-lg bg-[#D4AF37]/20 group-hover:bg-[#D4AF37]/30 transition-colors">
              <Star className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <span className="text-[#F5E6C8] text-sm">View Website</span>
          </a>
        </div>
      </motion.div>
    </div>
  );
}
