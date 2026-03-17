"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import { useCartStore, formatPrice } from "@/store/cartStore";

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, getTotalPrice, clearCart } = useCartStore();

  // Close cart on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [closeCart]);

  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#F5E6C8] dark:bg-[#1a0f0a] z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b-2 border-[#D4AF37]/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#8B0000] flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#2C1810] dark:text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
                    Your Cart
                  </h2>
                  <p className="text-sm text-[#2C1810]/60 dark:text-[#F5E6C8]/60">
                    {items.length} {items.length === 1 ? "item" : "items"}
                  </p>
                </div>
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-full hover:bg-[#D4AF37]/20 transition-colors"
                aria-label="Close cart"
              >
                <X className="w-6 h-6 text-[#2C1810] dark:text-[#F5E6C8]" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-20 h-20 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-10 h-10 text-[#D4AF37]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#2C1810] dark:text-[#F5E6C8] mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-[#2C1810]/60 dark:text-[#F5E6C8]/60 mb-6">
                    Add some delicious items to get started!
                  </p>
                  <Link
                    href="/menu"
                    onClick={closeCart}
                    className="px-6 py-3 bg-[#8B0000] text-[#F5E6C8] rounded-full font-medium hover:bg-[#5C0000] transition-colors"
                  >
                    Browse Menu
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 100 }}
                    className="flex gap-4 p-3 bg-white dark:bg-[#2C1810] rounded-xl border-2 border-[#D4AF37]/20 hover:border-[#D4AF37]/40 transition-colors"
                  >
                    {/* Item Image */}
                    {item.image && (
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border border-[#D4AF37]/30">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}

                    {/* Item Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-[#2C1810] dark:text-[#F5E6C8] truncate">
                        {item.name}
                      </h4>
                      <p className="text-[#D4AF37] font-bold mt-1">
                        {formatPrice(item.price)}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center hover:bg-[#D4AF37]/30 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-4 h-4 text-[#2C1810] dark:text-[#F5E6C8]" />
                          </button>
                          <span className="w-8 text-center font-semibold text-[#2C1810] dark:text-[#F5E6C8]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center hover:bg-[#D4AF37]/30 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4 text-[#2C1810] dark:text-[#F5E6C8]" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t-2 border-[#D4AF37]/30 p-4 space-y-4 bg-white dark:bg-[#2C1810]">
                {/* Subtotal */}
                <div className="flex items-center justify-between">
                  <span className="text-[#2C1810]/70 dark:text-[#F5E6C8]/70">Subtotal</span>
                  <span className="font-semibold text-[#2C1810] dark:text-[#F5E6C8]">
                    {formatPrice(getTotalPrice())}
                  </span>
                </div>

                {/* Total */}
                <div className="flex items-center justify-between text-lg">
                  <span className="font-bold text-[#2C1810] dark:text-[#F5E6C8]">Total</span>
                  <span className="font-bold text-[#D4AF37] text-xl">
                    {formatPrice(getTotalPrice())}
                  </span>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="flex items-center justify-center gap-2 w-full py-3 bg-[#D4AF37] text-[#2C1810] font-semibold rounded-full hover:bg-[#F4D03F] transition-colors"
                  >
                    Proceed to Checkout
                  </Link>
                  <button
                    onClick={clearCart}
                    className="w-full py-2 text-red-500 hover:text-red-600 font-medium transition-colors"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
