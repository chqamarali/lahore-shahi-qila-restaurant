"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Package, ChefHat, Truck, CheckCircle, Clock, MapPin, Phone, User, Copy, Check } from "lucide-react";
import { useOrderStore, getStatusInfo, getStatusStep, formatPrice, formatDate, formatTime, Order } from "@/store/orderStore";
import Link from "next/link";

const statusSteps = [
  { status: "pending", icon: Package, label: "Order Received" },
  { status: "preparing", icon: ChefHat, label: "Preparing" },
  { status: "out_for_delivery", icon: Truck, label: "Out for Delivery" },
  { status: "delivered", icon: CheckCircle, label: "Delivered" },
];

export default function TrackOrderPage() {
  const [searchId, setSearchId] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);
  const { getOrder, currentOrderId } = useOrderStore();

  // Auto-load current order if exists
  useEffect(() => {
    if (currentOrderId) {
      const currentOrder = getOrder(currentOrderId);
      if (currentOrder) {
        setOrder(currentOrder);
        setSearchId(currentOrderId);
      }
    }
  }, [currentOrderId, getOrder]);

  // Auto-refresh order status every 5 seconds
  useEffect(() => {
    if (!order) return;

    const interval = setInterval(() => {
      const updatedOrder = getOrder(order.id);
      if (updatedOrder) {
        setOrder(updatedOrder);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [order, getOrder]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedId = searchId.trim().toUpperCase();

    if (!trimmedId) return;

    const foundOrder = getOrder(trimmedId);
    if (foundOrder) {
      setOrder(foundOrder);
      setNotFound(false);
    } else {
      setOrder(null);
      setNotFound(true);
    }
  };

  const copyOrderId = () => {
    if (order) {
      navigator.clipboard.writeText(order.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const currentStep = order ? getStatusStep(order.status) : 0;
  const statusInfo = order ? getStatusInfo(order.status) : null;

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 brick-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-[#5C0000]/95 to-[#8B0000]/90" />
        <div className="absolute inset-0 mughal-pattern" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-4"
          >
            Track Your Order
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#F5E6C8] mb-6 font-[family-name:var(--font-playfair)]"
          >
            Where&apos;s My <span className="text-[#D4AF37]">Order?</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#F5E6C8]/80 max-w-2xl mx-auto"
          >
            Enter your Order ID to track the status of your delicious meal
          </motion.p>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-12 bg-[#F5E6C8] dark:bg-[#1a0f0a]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSearch}
            className="flex gap-4"
          >
            <div className="relative flex-1">
              <Search
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#2C1810]/50 dark:text-[#F5E6C8]/50"
                size={20}
              />
              <input
                type="text"
                placeholder="Enter Order ID (e.g., LSQ-XXXXX-XXXX)"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value.toUpperCase())}
                className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-[#D4AF37]/50 focus:border-[#D4AF37] bg-white dark:bg-[#2C1810] text-[#2C1810] dark:text-[#F5E6C8] placeholder-[#2C1810]/50 dark:placeholder-[#F5E6C8]/50 outline-none transition-colors font-mono"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-4 bg-[#8B0000] text-[#F5E6C8] font-semibold rounded-full hover:bg-[#5C0000] transition-all duration-300"
            >
              Track
            </button>
          </motion.form>

          {/* Not Found Message */}
          <AnimatePresence>
            {notFound && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-6 text-center p-4 bg-red-100 dark:bg-red-900/30 rounded-lg"
              >
                <p className="text-red-600 dark:text-red-400">
                  Order not found. Please check your Order ID and try again.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Order Details Section */}
      <AnimatePresence>
        {order && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="py-12 bg-white dark:bg-[#2C1810]"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Order Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-bold text-[#2C1810] dark:text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
                      Order {order.id}
                    </h2>
                    <button
                      onClick={copyOrderId}
                      className="p-2 hover:bg-[#D4AF37]/20 rounded-full transition-colors"
                      title="Copy Order ID"
                    >
                      {copied ? (
                        <Check size={18} className="text-green-500" />
                      ) : (
                        <Copy size={18} className="text-[#D4AF37]" />
                      )}
                    </button>
                  </div>
                  <p className="text-[#2C1810]/60 dark:text-[#F5E6C8]/60 mt-1">
                    Placed on {formatDate(order.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{statusInfo?.emoji}</span>
                  <span className={`text-lg font-semibold ${statusInfo?.color}`}>
                    {statusInfo?.label}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-12">
                <div className="relative">
                  {/* Progress Line */}
                  <div className="absolute top-6 left-0 right-0 h-1 bg-[#D4AF37]/20 rounded-full">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(currentStep / 3) * 100}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="h-full bg-[#D4AF37] rounded-full"
                    />
                  </div>

                  {/* Steps */}
                  <div className="relative flex justify-between">
                    {statusSteps.map((step, index) => {
                      const isCompleted = index <= currentStep;
                      const isCurrent = index === currentStep;
                      const StepIcon = step.icon;

                      return (
                        <div key={step.status} className="flex flex-col items-center">
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                              isCompleted
                                ? "bg-[#D4AF37] border-[#D4AF37]"
                                : "bg-white dark:bg-[#2C1810] border-[#D4AF37]/30"
                            } ${isCurrent ? "ring-4 ring-[#D4AF37]/30" : ""}`}
                          >
                            <StepIcon
                              size={24}
                              className={isCompleted ? "text-[#2C1810]" : "text-[#D4AF37]/50"}
                            />
                          </motion.div>
                          <span
                            className={`mt-3 text-sm font-medium text-center ${
                              isCompleted
                                ? "text-[#2C1810] dark:text-[#F5E6C8]"
                                : "text-[#2C1810]/50 dark:text-[#F5E6C8]/50"
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Status Description */}
                <motion.p
                  key={order.status}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center mt-8 text-lg text-[#2C1810]/70 dark:text-[#F5E6C8]/70"
                >
                  {statusInfo?.description}
                </motion.p>
              </div>

              {/* Estimated Delivery */}
              {order.status !== "delivered" && (
                <div className="mb-8 p-6 bg-[#D4AF37]/10 rounded-xl border-2 border-[#D4AF37]/30 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Clock size={20} className="text-[#D4AF37]" />
                    <span className="text-[#2C1810] dark:text-[#F5E6C8] font-semibold">
                      Estimated Delivery
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-[#D4AF37] font-[family-name:var(--font-playfair)]">
                    {formatTime(order.estimatedDelivery)}
                  </p>
                </div>
              )}

              {/* Order Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Order Items */}
                <div className="bg-[#F5E6C8] dark:bg-[#1a0f0a] rounded-xl p-6 border-2 border-[#D4AF37]/30">
                  <h3 className="text-lg font-semibold text-[#2C1810] dark:text-[#F5E6C8] mb-4 font-[family-name:var(--font-playfair)]">
                    Order Items
                  </h3>
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between items-center py-2 border-b border-[#D4AF37]/20 last:border-0"
                      >
                        <div>
                          <span className="text-[#2C1810] dark:text-[#F5E6C8]">
                            {item.name}
                          </span>
                          <span className="text-[#2C1810]/60 dark:text-[#F5E6C8]/60 ml-2">
                            x{item.quantity}
                          </span>
                        </div>
                        <span className="text-[#D4AF37] font-semibold">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t-2 border-[#D4AF37]/30 flex justify-between items-center">
                    <span className="text-lg font-semibold text-[#2C1810] dark:text-[#F5E6C8]">
                      Total
                    </span>
                    <span className="text-xl font-bold text-[#D4AF37]">
                      {formatPrice(order.totalPrice)}
                    </span>
                  </div>
                </div>

                {/* Delivery Details */}
                <div className="bg-[#F5E6C8] dark:bg-[#1a0f0a] rounded-xl p-6 border-2 border-[#D4AF37]/30">
                  <h3 className="text-lg font-semibold text-[#2C1810] dark:text-[#F5E6C8] mb-4 font-[family-name:var(--font-playfair)]">
                    Delivery Details
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <User size={20} className="text-[#D4AF37] mt-1 flex-shrink-0" />
                      <div>
                        <span className="text-[#2C1810]/60 dark:text-[#F5E6C8]/60 text-sm">
                          Name
                        </span>
                        <p className="text-[#2C1810] dark:text-[#F5E6C8]">
                          {order.customer.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone size={20} className="text-[#D4AF37] mt-1 flex-shrink-0" />
                      <div>
                        <span className="text-[#2C1810]/60 dark:text-[#F5E6C8]/60 text-sm">
                          Phone
                        </span>
                        <p className="text-[#2C1810] dark:text-[#F5E6C8]">
                          {order.customer.phone}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin size={20} className="text-[#D4AF37] mt-1 flex-shrink-0" />
                      <div>
                        <span className="text-[#2C1810]/60 dark:text-[#F5E6C8]/60 text-sm">
                          Address
                        </span>
                        <p className="text-[#2C1810] dark:text-[#F5E6C8]">
                          {order.customer.address}
                        </p>
                      </div>
                    </div>
                    {order.customer.notes && (
                      <div className="pt-2 mt-2 border-t border-[#D4AF37]/20">
                        <span className="text-[#2C1810]/60 dark:text-[#F5E6C8]/60 text-sm">
                          Notes
                        </span>
                        <p className="text-[#2C1810] dark:text-[#F5E6C8] italic">
                          {order.customer.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Auto-refresh notice */}
              <p className="text-center mt-8 text-sm text-[#2C1810]/50 dark:text-[#F5E6C8]/50">
                This page auto-refreshes every 5 seconds
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Help Section */}
      {!order && !notFound && (
        <section className="py-16 bg-white dark:bg-[#2C1810]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-[#2C1810] dark:text-[#F5E6C8] mb-4 font-[family-name:var(--font-playfair)]">
              Need Help?
            </h2>
            <p className="text-[#2C1810]/70 dark:text-[#F5E6C8]/70 mb-8">
              Can&apos;t find your Order ID? Check your order confirmation or contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-[#8B0000] text-[#F5E6C8] font-semibold rounded-full hover:bg-[#5C0000] transition-all duration-300"
              >
                Contact Us
              </Link>
              <a
                href="tel:+1234567890"
                className="px-8 py-4 border-2 border-[#D4AF37] text-[#D4AF37] font-semibold rounded-full hover:bg-[#D4AF37] hover:text-[#2C1810] transition-all duration-300"
              >
                Call (123) 456-7890
              </a>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
