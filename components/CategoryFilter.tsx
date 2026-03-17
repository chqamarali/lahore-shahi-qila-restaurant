"use client";

import { motion } from "framer-motion";

interface Category {
  id: string;
  name: string;
}

interface CategoryFilterProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

export default function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-8">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onCategoryChange("all")}
        className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
          activeCategory === "all"
            ? "bg-[#D4AF37] text-[#2C1810] shadow-[0_0_15px_rgba(212,175,55,0.4)]"
            : "bg-white dark:bg-[#1a0f0a] text-[#2C1810] dark:text-[#F5E6C8] border-2 border-[#D4AF37]/50 hover:border-[#D4AF37]"
        }`}
      >
        All
      </motion.button>
      {categories.map((category) => (
        <motion.button
          key={category.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onCategoryChange(category.id)}
          className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
            activeCategory === category.id
              ? "bg-[#D4AF37] text-[#2C1810] shadow-[0_0_15px_rgba(212,175,55,0.4)]"
              : "bg-white dark:bg-[#1a0f0a] text-[#2C1810] dark:text-[#F5E6C8] border-2 border-[#D4AF37]/50 hover:border-[#D4AF37]"
          }`}
        >
          {category.name}
        </motion.button>
      ))}
    </div>
  );
}
