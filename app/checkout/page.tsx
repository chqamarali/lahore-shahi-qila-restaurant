"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Plus, Minus, Trash2, ShoppingBag, CheckCircle, MapPin, Phone, User, Mail, Copy, ExternalLink } from "lucide-react";
import { useCartStore, formatPrice } from "@/store/cartStore";
import { useOrderStore } from "@/store/orderStore";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, updateQuantity, removeItem, clearCart, getTotalPrice } = useCartStore();
  const { createOrder, currentOrderId } = useOrderStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const copyOrderId = () => {
    if (placedOrderId) {
      navigator.clipboard.writeText(placedOrderId);
      toast.success("Order ID copied!", {
        style: {
          background: '#2C1810',
          color: '#F5E6C8',
          border: '2px solid #D4AF37',
        },
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate processing delay
    setTimeout(() => {
      // Create order
      const orderId = createOrder(
        items.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        {
          name: formData.name,
          phone: formData.phone,
          email: formData.email || undefined,
          address: formData.address,
          notes: formData.notes || undefined,
        },
        getTotalPrice()
      );

      setPlacedOrderId(orderId);
      setIsSubmitting(false);
      setIsOrderPlaced(true);
      clearCart();

      toast.success("Order placed successfully!", {
        style: {
          background: '#2C1810',
          color: '#F5E6C8',
          border: '2px solid #D4AF37',
        },
        iconTheme: {
          primary: '#D4AF37',
          secondary: '#2C1810',
        },
      });
    }, 2000);
  };

  if (isOrderPlaced && placedOrderId) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-[#F5E6C8] dark:bg-[#1a0f0a] py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center px-4 max-w-lg"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#2C1810] dark:text-[#F5E6C8] mb-4 font-[family-name:var(--font-playfair)]">
            Order Placed Successfully!
          </h1>
          <p className="text-[#2C1810]/70 dark:text-[#F5E6C8]/70 mb-6">
            Thank you for your order. You can track your order status using the Order ID below.
          </p>

          {/* Order ID Card */}
          <div className="bg-white dark:bg-[#2C1810] rounded-xl border-2 border-[#D4AF37] p-6 mb-8">
            <p className="text-sm text-[#2C1810]/60 dark:text-[#F5E6C8]/60 mb-2">Your Order ID</p>
            <div className="flex items-center justify-center gap-3">
              <span className="text-2xl font-bold text-[#D4AF37] font-mono">
                {placedOrderId}
              </span>
              <button
                onClick={copyOrderId}
                className="p-2 rounded-full bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 transition-colors"
                title="Copy Order ID"
              >
                <Copy className="w-5 h-5 text-[#D4AF37]" />
              </button>
            </div>
            <p className="text-xs text-[#2C1810]/50 dark:text-[#F5E6C8]/50 mt-3">
              Save this ID to track your order
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/track-order?id=${placedOrderId}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#D4AF37] text-[#2C1810] font-semibold rounded-full hover:bg-[#F4D03F] transition-colors"
            >
              <ExternalLink className="w-5 h-5" />
              Track Order
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#8B0000] text-[#F5E6C8] font-semibold rounded-full hover:bg-[#5C0000] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-[#F5E6C8] dark:bg-[#1a0f0a] py-20">
        <div className="text-center px-4">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
            <ShoppingBag className="w-12 h-12 text-[#D4AF37]" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#2C1810] dark:text-[#F5E6C8] mb-4 font-[family-name:var(--font-playfair)]">
            Your Cart is Empty
          </h1>
          <p className="text-[#2C1810]/70 dark:text-[#F5E6C8]/70 mb-8">
            Add some delicious items to get started!
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#8B0000] text-[#F5E6C8] font-semibold rounded-full hover:bg-[#5C0000] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Browse Menu
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 brick-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-[#5C0000]/95 to-[#8B0000]/90" />
        <div className="absolute inset-0 mughal-pattern" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-[#F5E6C8] mb-4 font-[family-name:var(--font-playfair)]"
          >
            Checkout
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-[#F5E6C8]/80"
          >
            Review your order and complete your purchase
          </motion.p>
        </div>
      </section>

      {/* Checkout Content */}
      <section className="py-12 bg-[#F5E6C8] dark:bg-[#1a0f0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-[#8B0000] dark:text-[#D4AF37] hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Summary */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-[#2C1810] rounded-xl border-2 border-[#D4AF37]/30 overflow-hidden">
                <div className="p-6 border-b border-[#D4AF37]/20">
                  <h2 className="text-xl font-bold text-[#2C1810] dark:text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
                    Order Summary ({items.length} {items.length === 1 ? "item" : "items"})
                  </h2>
                </div>

                <div className="divide-y divide-[#D4AF37]/20">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      className="p-4 flex gap-4"
                    >
                      {item.image && (
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 border border-[#D4AF37]/30">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}

                      <div className="flex-1">
                        <h3 className="font-semibold text-[#2C1810] dark:text-[#F5E6C8]">
                          {item.name}
                        </h3>
                        <p className="text-[#D4AF37] font-bold mt-1">
                          {formatPrice(item.price)}
                        </p>

                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center hover:bg-[#D4AF37]/30 transition-colors"
                            >
                              <Minus className="w-4 h-4 text-[#2C1810] dark:text-[#F5E6C8]" />
                            </button>
                            <span className="w-8 text-center font-semibold text-[#2C1810] dark:text-[#F5E6C8]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center hover:bg-[#D4AF37]/30 transition-colors"
                            >
                              <Plus className="w-4 h-4 text-[#2C1810] dark:text-[#F5E6C8]" />
                            </button>
                          </div>

                          <div className="flex items-center gap-4">
                            <span className="font-bold text-[#2C1810] dark:text-[#F5E6C8]">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Form & Total */}
            <div className="space-y-6">
              {/* Customer Details Form */}
              <form onSubmit={handleSubmit} className="bg-white dark:bg-[#2C1810] rounded-xl border-2 border-[#D4AF37]/30 p-6 space-y-4">
                <h2 className="text-xl font-bold text-[#2C1810] dark:text-[#F5E6C8] font-[family-name:var(--font-playfair)] mb-4">
                  Delivery Details
                </h2>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-[#2C1810] dark:text-[#F5E6C8] mb-2">
                    <User className="w-4 h-4 text-[#D4AF37]" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-[#D4AF37]/30 focus:border-[#D4AF37] bg-[#F5E6C8] dark:bg-[#1a0f0a] text-[#2C1810] dark:text-[#F5E6C8] outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-[#2C1810] dark:text-[#F5E6C8] mb-2">
                    <Phone className="w-4 h-4 text-[#D4AF37]" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border-2 border-[#D4AF37]/30 focus:border-[#D4AF37] bg-[#F5E6C8] dark:bg-[#1a0f0a] text-[#2C1810] dark:text-[#F5E6C8] outline-none transition-colors"
                    placeholder="0300-1234567"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-[#2C1810] dark:text-[#F5E6C8] mb-2">
                    <Mail className="w-4 h-4 text-[#D4AF37]" />
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border-2 border-[#D4AF37]/30 focus:border-[#D4AF37] bg-[#F5E6C8] dark:bg-[#1a0f0a] text-[#2C1810] dark:text-[#F5E6C8] outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-[#2C1810] dark:text-[#F5E6C8] mb-2">
                    <MapPin className="w-4 h-4 text-[#D4AF37]" />
                    Delivery Address
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border-2 border-[#D4AF37]/30 focus:border-[#D4AF37] bg-[#F5E6C8] dark:bg-[#1a0f0a] text-[#2C1810] dark:text-[#F5E6C8] outline-none transition-colors resize-none"
                    placeholder="Enter your full address"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-[#2C1810] dark:text-[#F5E6C8] mb-2 block">
                    Special Instructions (Optional)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={2}
                    className="w-full px-4 py-3 rounded-lg border-2 border-[#D4AF37]/30 focus:border-[#D4AF37] bg-[#F5E6C8] dark:bg-[#1a0f0a] text-[#2C1810] dark:text-[#F5E6C8] outline-none transition-colors resize-none"
                    placeholder="Any special requests?"
                  />
                </div>

                {/* Order Total */}
                <div className="border-t border-[#D4AF37]/20 pt-4 mt-6 space-y-3">
                  <div className="flex justify-between text-[#2C1810]/70 dark:text-[#F5E6C8]/70">
                    <span>Subtotal</span>
                    <span>{formatPrice(getTotalPrice())}</span>
                  </div>
                  <div className="flex justify-between text-[#2C1810]/70 dark:text-[#F5E6C8]/70">
                    <span>Delivery</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold">
                    <span className="text-[#2C1810] dark:text-[#F5E6C8]">Total</span>
                    <span className="text-[#D4AF37]">{formatPrice(getTotalPrice())}</span>
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-[#D4AF37] text-[#2C1810] font-bold rounded-full hover:bg-[#F4D03F] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-[#2C1810] border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Place Order
                    </>
                  )}
                </motion.button>

                <p className="text-xs text-center text-[#2C1810]/60 dark:text-[#F5E6C8]/60">
                  By placing your order, you agree to our terms and conditions.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
