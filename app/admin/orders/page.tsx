"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Eye,
  X,
  Package,
  ChefHat,
  Truck,
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  User,
  Mail,
} from "lucide-react";
import {
  useOrderStore,
  Order,
  OrderStatus,
  formatPrice,
  formatDate,
  getStatusInfo,
  getStatusStep,
} from "@/store/orderStore";

const statusFilters: { value: OrderStatus | "all"; label: string }[] = [
  { value: "all", label: "All Orders" },
  { value: "pending", label: "Pending" },
  { value: "preparing", label: "Preparing" },
  { value: "out_for_delivery", label: "Out for Delivery" },
  { value: "delivered", label: "Delivered" },
];

const statusOptions: OrderStatus[] = ["pending", "preparing", "out_for_delivery", "delivered"];

export default function OrdersPage() {
  const { orders, getAllOrders, updateOrderStatus } = useOrderStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const allOrders = getAllOrders();

  const filteredOrders = allOrders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.phone.includes(searchQuery);

    const matchesStatus = statusFilter === "all" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus);
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
          Order Management
        </h1>
        <p className="text-[#F5E6C8]/60 mt-1">
          View and manage all customer orders
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#F5E6C8]/50" />
          <input
            type="text"
            placeholder="Search by Order ID, customer name, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-[#2C1810] border border-[#D4AF37]/20 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
          />
        </div>

        {/* Status Filter */}
        <div className="flex gap-2 flex-wrap">
          {statusFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setStatusFilter(filter.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === filter.value
                  ? "bg-[#D4AF37] text-[#2C1810]"
                  : "bg-[#2C1810] text-[#F5E6C8]/70 border border-[#D4AF37]/20 hover:border-[#D4AF37]/50"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-[#2C1810] border border-[#D4AF37]/20 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#D4AF37]/20">
                <th className="text-left p-4 text-[#F5E6C8]/70 font-medium text-sm">
                  Order ID
                </th>
                <th className="text-left p-4 text-[#F5E6C8]/70 font-medium text-sm">
                  Customer
                </th>
                <th className="text-left p-4 text-[#F5E6C8]/70 font-medium text-sm">
                  Items
                </th>
                <th className="text-left p-4 text-[#F5E6C8]/70 font-medium text-sm">
                  Total
                </th>
                <th className="text-left p-4 text-[#F5E6C8]/70 font-medium text-sm">
                  Status
                </th>
                <th className="text-left p-4 text-[#F5E6C8]/70 font-medium text-sm">
                  Date
                </th>
                <th className="text-center p-4 text-[#F5E6C8]/70 font-medium text-sm">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => {
                  const statusInfo = getStatusInfo(order.status);
                  return (
                    <tr
                      key={order.id}
                      className="border-b border-[#D4AF37]/10 hover:bg-[#D4AF37]/5 transition-colors"
                    >
                      <td className="p-4">
                        <span className="text-[#F5E6C8] font-mono text-sm">
                          {order.id}
                        </span>
                      </td>
                      <td className="p-4">
                        <div>
                          <p className="text-[#F5E6C8]">{order.customer.name}</p>
                          <p className="text-[#F5E6C8]/50 text-sm">
                            {order.customer.phone}
                          </p>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-[#F5E6C8]/70">
                          {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="text-[#D4AF37] font-semibold">
                          {formatPrice(order.totalPrice)}
                        </span>
                      </td>
                      <td className="p-4">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleStatusChange(order.id, e.target.value as OrderStatus)
                          }
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium bg-[#1a0808] border border-[#D4AF37]/20 ${statusInfo.color} focus:outline-none focus:border-[#D4AF37] cursor-pointer`}
                        >
                          {statusOptions.map((status) => {
                            const info = getStatusInfo(status);
                            return (
                              <option key={status} value={status}>
                                {info.emoji} {info.label}
                              </option>
                            );
                          })}
                        </select>
                      </td>
                      <td className="p-4">
                        <span className="text-[#F5E6C8]/60 text-sm">
                          {formatDate(order.createdAt)}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-2 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="p-8 text-center">
                    <Package className="w-12 h-12 mx-auto mb-3 text-[#F5E6C8]/30" />
                    <p className="text-[#F5E6C8]/50">No orders found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="fixed inset-0 bg-black/60 z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:max-h-[90vh] bg-[#2C1810] border border-[#D4AF37]/20 rounded-2xl z-50 overflow-hidden flex flex-col"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-[#D4AF37]/20">
                <div>
                  <h2 className="text-xl font-semibold text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
                    Order Details
                  </h2>
                  <p className="text-[#F5E6C8]/60 text-sm font-mono mt-1">
                    {selectedOrder.id}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 rounded-lg text-[#F5E6C8]/50 hover:text-[#F5E6C8] hover:bg-[#D4AF37]/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Status */}
                <div className="flex items-center justify-between p-4 bg-[#1a0808]/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">
                      {getStatusInfo(selectedOrder.status).emoji}
                    </span>
                    <div>
                      <p className={`font-semibold ${getStatusInfo(selectedOrder.status).color}`}>
                        {getStatusInfo(selectedOrder.status).label}
                      </p>
                      <p className="text-[#F5E6C8]/60 text-sm">
                        {getStatusInfo(selectedOrder.status).description}
                      </p>
                    </div>
                  </div>
                  <select
                    value={selectedOrder.status}
                    onChange={(e) =>
                      handleStatusChange(selectedOrder.id, e.target.value as OrderStatus)
                    }
                    className="px-4 py-2 rounded-lg bg-[#2C1810] border border-[#D4AF37]/30 text-[#F5E6C8] focus:outline-none focus:border-[#D4AF37]"
                  >
                    {statusOptions.map((status) => {
                      const info = getStatusInfo(status);
                      return (
                        <option key={status} value={status}>
                          {info.label}
                        </option>
                      );
                    })}
                  </select>
                </div>

                {/* Customer Info */}
                <div>
                  <h3 className="text-[#D4AF37] font-semibold mb-3">Customer Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <User className="w-4 h-4 text-[#D4AF37]" />
                      <span className="text-[#F5E6C8]">{selectedOrder.customer.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-[#D4AF37]" />
                      <span className="text-[#F5E6C8]">{selectedOrder.customer.phone}</span>
                    </div>
                    {selectedOrder.customer.email && (
                      <div className="flex items-center gap-3">
                        <Mail className="w-4 h-4 text-[#D4AF37]" />
                        <span className="text-[#F5E6C8]">{selectedOrder.customer.email}</span>
                      </div>
                    )}
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#D4AF37] mt-1" />
                      <span className="text-[#F5E6C8]">{selectedOrder.customer.address}</span>
                    </div>
                    {selectedOrder.customer.notes && (
                      <div className="p-3 bg-[#1a0808]/50 rounded-lg">
                        <p className="text-[#F5E6C8]/70 text-sm italic">
                          Note: {selectedOrder.customer.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Order Items */}
                <div>
                  <h3 className="text-[#D4AF37] font-semibold mb-3">Order Items</h3>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 bg-[#1a0808]/50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-lg bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-semibold text-sm">
                            {item.quantity}x
                          </span>
                          <span className="text-[#F5E6C8]">{item.name}</span>
                        </div>
                        <span className="text-[#D4AF37] font-semibold">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Summary */}
                <div className="p-4 bg-[#D4AF37]/10 rounded-lg border border-[#D4AF37]/20">
                  <div className="flex items-center justify-between">
                    <span className="text-[#F5E6C8] font-semibold">Total Amount</span>
                    <span className="text-2xl font-bold text-[#D4AF37]">
                      {formatPrice(selectedOrder.totalPrice)}
                    </span>
                  </div>
                </div>

                {/* Timestamps */}
                <div className="flex items-center gap-2 text-[#F5E6C8]/50 text-sm">
                  <Clock className="w-4 h-4" />
                  <span>Ordered: {formatDate(selectedOrder.createdAt)}</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
