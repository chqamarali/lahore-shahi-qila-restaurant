"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Search } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import MenuCard from "@/components/MenuCard";
import CategoryFilter from "@/components/CategoryFilter";
import menuData from "@/data/menu.json";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = menuData.categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
  }));

  const filteredItems = useMemo(() => {
    let items = menuData.categories.flatMap((cat) =>
      cat.items.map((item) => ({ ...item, category: cat.id, categoryName: cat.name }))
    );

    if (activeCategory !== "all") {
      items = items.filter((item) => item.category === activeCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.categoryName.toLowerCase().includes(query)
      );
    }

    return items;
  }, [activeCategory, searchQuery]);

  const groupedItems = useMemo(() => {
    if (activeCategory !== "all") {
      return [
        {
          category: menuData.categories.find((c) => c.id === activeCategory),
          items: filteredItems,
        },
      ];
    }

    return menuData.categories
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((item) => item.category === cat.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, filteredItems]);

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
            Our Menu
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#F5E6C8] mb-6 font-[family-name:var(--font-playfair)]"
          >
            Discover Our <span className="text-[#D4AF37]">Delicacies</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#F5E6C8]/80 max-w-2xl mx-auto"
          >
            From traditional Pakistani dishes to fusion creations, explore our carefully
            curated menu featuring the finest ingredients and authentic flavors.
          </motion.p>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-16 bg-[#F5E6C8] dark:bg-[#1a0f0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto mb-8"
          >
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#2C1810]/50 dark:text-[#F5E6C8]/50"
                size={20}
              />
              <input
                type="text"
                placeholder="Search menu items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-[#D4AF37]/50 focus:border-[#D4AF37] bg-white dark:bg-[#2C1810] text-[#2C1810] dark:text-[#F5E6C8] placeholder-[#2C1810]/50 dark:placeholder-[#F5E6C8]/50 outline-none transition-colors"
              />
            </div>
          </motion.div>

          {/* Category Filter */}
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          {/* Menu Items */}
          {groupedItems.length > 0 ? (
            groupedItems.map(({ category, items }) => (
              <div key={category?.id} className="mb-16">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mb-8 flex flex-col md:flex-row md:items-center gap-6"
                >
                  {/* Category Image */}
                  {category?.image && (
                    <div className="relative w-full md:w-48 h-32 rounded-xl overflow-hidden border-2 border-[#D4AF37] golden-glow flex-shrink-0">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#8B0000]/60 to-transparent" />
                    </div>
                  )}
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-[#2C1810] dark:text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
                      {category?.name}
                    </h2>
                    <p className="text-[#2C1810]/70 dark:text-[#F5E6C8]/70 mt-2">
                      {category?.description}
                    </p>
                    <div className="w-20 h-1 bg-[#D4AF37] mt-4" />
                  </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((item) => (
                    <MenuCard
                      key={item.id}
                      id={item.id}
                      name={item.name}
                      description={item.description}
                      price={item.price}
                      image={item.image}
                      featured={item.featured}
                    />
                  ))}
                </div>
              </div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-lg text-[#2C1810]/70 dark:text-[#F5E6C8]/70">
                No items found matching your search.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="mt-4 text-[#D4AF37] hover:underline"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#8B0000]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-[#F5E6C8] mb-4 font-[family-name:var(--font-playfair)]"
          >
            Ready to Order?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#F5E6C8]/80 mb-8"
          >
            Call us now or visit our restaurant for the best dining experience
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            href="tel:+1234567890"
            className="inline-block px-8 py-4 bg-[#D4AF37] text-[#2C1810] font-semibold rounded-full hover:bg-[#F4D03F] transition-all duration-300 hover:shadow-[0_0_25px_rgba(212,175,55,0.5)]"
          >
            Call (123) 456-7890
          </motion.a>
        </div>
      </section>
    </>
  );
}
