"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ShoppingCart, Plus } from "lucide-react";
import toast from "react-hot-toast";
import { useCartStore, formatPrice } from "@/store/cartStore";

interface MenuCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  featured?: boolean;
}

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80";

export default function MenuCard({ id, name, description, price, image, featured = false }: MenuCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const imageUrl = imageError ? FALLBACK_IMAGE : (image || FALLBACK_IMAGE);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({ id, name, price, image: imageUrl });
    toast.success(
      <div className="flex items-center gap-2">
        <span className="font-medium">{name}</span>
        <span className="text-sm opacity-80">added to cart</span>
      </div>,
      {
        style: {
          background: '#2C1810',
          color: '#F5E6C8',
          border: '2px solid #D4AF37',
        },
        iconTheme: {
          primary: '#D4AF37',
          secondary: '#2C1810',
        },
      }
    );
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        whileHover={{ y: -5 }}
        className={`relative bg-white dark:bg-[#1a0f0a] rounded-xl overflow-hidden transition-all duration-300 group ${
          featured ? "ring-2 ring-[#D4AF37]/50" : ""
        } hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] border-2 border-transparent hover:border-[#D4AF37]`}
      >
        {featured && (
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-[#D4AF37] text-[#2C1810] text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              Featured
            </span>
          </div>
        )}

        {/* Image Container */}
        <div
          className="relative aspect-[4/3] overflow-hidden cursor-pointer"
          onClick={() => setIsModalOpen(true)}
        >
          <Image
            src={imageUrl}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            onError={() => setImageError(true)}
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Zoom icon on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-[#D4AF37] p-3 rounded-full shadow-lg transform scale-0 group-hover:scale-100 transition-transform duration-300">
              <ZoomIn className="w-5 h-5 text-[#2C1810]" />
            </div>
          </div>

          {/* Golden border overlay effect */}
          <div className="absolute inset-0 border-4 border-[#D4AF37]/0 group-hover:border-[#D4AF37]/30 transition-all duration-300 rounded-t-lg" />
        </div>

        {/* Content */}
        <div className="p-5 border-t-2 border-[#D4AF37]/20">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-semibold text-[#2C1810] dark:text-[#F5E6C8] font-[family-name:var(--font-playfair)] pr-3 leading-tight">
              {name}
            </h3>
            <span className="text-lg font-bold text-[#D4AF37] whitespace-nowrap bg-[#D4AF37]/10 px-3 py-1 rounded-full">
              {formatPrice(price)}
            </span>
          </div>

          <p className="text-sm text-[#2C1810]/70 dark:text-[#F5E6C8]/70 leading-relaxed line-clamp-2 mb-4">
            {description}
          </p>

          {/* Add to Cart Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center gap-2 py-3 bg-[#8B0000] text-[#F5E6C8] font-semibold rounded-full hover:bg-[#5C0000] transition-colors group/btn"
          >
            <ShoppingCart className="w-4 h-4 group-hover/btn:hidden" />
            <Plus className="w-4 h-4 hidden group-hover/btn:block" />
            <span>Add to Cart</span>
          </motion.button>
        </div>

        {/* Decorative corner */}
        <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-[#D4AF37]/30 group-hover:border-[#D4AF37] transition-colors" />
      </motion.div>

      {/* Image Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-4xl w-full max-h-[90vh] bg-white dark:bg-[#2C1810] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#D4AF37]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 z-10 bg-[#D4AF37] hover:bg-[#F4D03F] text-[#2C1810] p-2 rounded-full transition-colors shadow-lg"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              {/* Image */}
              <div className="relative aspect-[16/10]">
                <Image
                  src={imageUrl}
                  alt={name}
                  fill
                  sizes="(max-width: 1200px) 100vw, 80vw"
                  className="object-cover"
                  priority
                />
              </div>

              {/* Content */}
              <div className="p-6 bg-gradient-to-t from-[#2C1810] to-[#2C1810]/90">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-2xl font-bold text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
                    {name}
                  </h3>
                  <span className="text-2xl font-bold text-[#D4AF37]">
                    {formatPrice(price)}
                  </span>
                </div>
                <p className="text-[#F5E6C8]/80 mb-4">
                  {description}
                </p>
                <div className="flex items-center gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddToCart}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#D4AF37] text-[#2C1810] font-semibold rounded-full hover:bg-[#F4D03F] transition-colors"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </motion.button>
                  {featured && (
                    <span className="bg-[#D4AF37] text-[#2C1810] text-sm font-bold px-4 py-2 rounded-full">
                      Chef&apos;s Special
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
