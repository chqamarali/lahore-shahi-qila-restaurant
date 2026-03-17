"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import MenuCard from "@/components/MenuCard";
import { MapPin, Clock, Phone, Utensils, Award, Heart } from "lucide-react";
import menuData from "@/data/menu.json";

// Get featured items from menu
const featuredItems = menuData.categories
  .flatMap((cat) => cat.items.filter((item) => item.featured))
  .slice(0, 6);

const features = [
  {
    icon: Utensils,
    title: "Authentic Recipes",
    description: "Traditional recipes passed down through generations of Pakistani chefs.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "Only the finest halal ingredients and freshest spices in every dish.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every dish is crafted with passion and attention to detail.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
      <section className="py-16 bg-[#F5E6C8] dark:bg-[#1a0f0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#8B0000] flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-[#2C1810] dark:text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
                  {feature.title}
                </h3>
                <p className="text-[#2C1810]/70 dark:text-[#F5E6C8]/70">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="py-20 bg-white dark:bg-[#2C1810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Featured Dishes"
            subtitle="Discover our most beloved dishes, crafted with authentic spices and traditional techniques"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {featuredItems.map((item) => (
              <MenuCard
                key={item.id}
                id={item.id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
                featured
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/menu"
              className="inline-block px-8 py-4 bg-[#8B0000] text-[#F5E6C8] font-semibold rounded-full hover:bg-[#5C0000] transition-all duration-300 hover:shadow-lg"
            >
              View Full Menu
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 brick-pattern relative">
        <div className="absolute inset-0 bg-gradient-to-r from-[#5C0000]/95 to-[#8B0000]/95" />
        <div className="absolute inset-0 mughal-pattern" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-[#D4AF37] text-sm tracking-[0.3em] uppercase">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#F5E6C8] mt-4 mb-6 font-[family-name:var(--font-playfair)]">
                A Legacy of Lahori Flavors
              </h2>
              <p className="text-[#F5E6C8]/80 mb-6 leading-relaxed">
                Lahore Shahi Qila Restaurant brings the grandeur of Lahore&apos;s royal cuisine to your table.
                Our recipes are inspired by the legendary kitchens of the Walled City, where
                every dish was a masterpiece of flavor and presentation.
              </p>
              <p className="text-[#F5E6C8]/80 mb-8 leading-relaxed">
                From aromatic Lahori biryanis to succulent seekh kebabs, each dish tells a story of
                centuries-old culinary traditions from the heart of Punjab, prepared with the same passion and
                precision that once graced the tables of Mughal emperors.
              </p>
              <Link
                href="/about"
                className="inline-block px-6 py-3 border-2 border-[#D4AF37] text-[#D4AF37] font-semibold rounded-full hover:bg-[#D4AF37] hover:text-[#2C1810] transition-all duration-300"
              >
                Learn More About Us
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square bg-[#D4AF37]/20 rounded-lg border-2 border-[#D4AF37] p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🏰</div>
                  <p className="text-[#D4AF37] text-xl font-semibold font-[family-name:var(--font-playfair)]">
                    Serving Since 1998
                  </p>
                  <p className="text-[#F5E6C8]/70 mt-2">
                    Over 25 years of Lahori excellence
                  </p>
                </div>
              </div>
              {/* Decorative corners */}
              <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-[#D4AF37]" />
              <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-[#D4AF37]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 bg-[#F5E6C8] dark:bg-[#1a0f0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Visit Us Today"
            subtitle="Experience the royal treatment and authentic Pakistani hospitality"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center p-8 bg-white dark:bg-[#2C1810] rounded-lg border-2 border-[#D4AF37] golden-glow"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-[#2C1810] dark:text-[#F5E6C8]">
                Location
              </h3>
              <p className="text-[#2C1810]/70 dark:text-[#F5E6C8]/70">
                MM Alam Road, Gulberg III<br />
                Lahore, Pakistan
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center p-8 bg-white dark:bg-[#2C1810] rounded-lg border-2 border-[#D4AF37] golden-glow"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                <Clock className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-[#2C1810] dark:text-[#F5E6C8]">
                Hours
              </h3>
              <p className="text-[#2C1810]/70 dark:text-[#F5E6C8]/70">
                Mon-Thu: 12PM - 11PM<br />
                Fri-Sun: 12PM - 12AM
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center p-8 bg-white dark:bg-[#2C1810] rounded-lg border-2 border-[#D4AF37] golden-glow"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                <Phone className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-[#2C1810] dark:text-[#F5E6C8]">
                Contact
              </h3>
              <p className="text-[#2C1810]/70 dark:text-[#F5E6C8]/70">
                +92 300 123 4567<br />
                info@lahoreshahiqila.pk
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-[#8B0000] text-[#F5E6C8] font-semibold rounded-full hover:bg-[#5C0000] transition-all duration-300 hover:shadow-lg"
            >
              Get Directions
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
