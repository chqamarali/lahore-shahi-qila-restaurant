"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export default function SectionTitle({ title, subtitle, light = false }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 font-[family-name:var(--font-playfair)] ${
          light ? "text-[#F5E6C8]" : "text-[#2C1810] dark:text-[#F5E6C8]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg max-w-2xl mx-auto ${
            light ? "text-[#F5E6C8]/80" : "text-[#2C1810]/70 dark:text-[#F5E6C8]/70"
          }`}
        >
          {subtitle}
        </p>
      )}
      <div className="flex justify-center items-center space-x-4 mt-6">
        <div className={`w-12 h-px ${light ? "bg-[#D4AF37]" : "bg-[#D4AF37]"}`} />
        <div className="w-2 h-2 border-2 border-[#D4AF37] rotate-45" />
        <div className={`w-12 h-px ${light ? "bg-[#D4AF37]" : "bg-[#D4AF37]"}`} />
      </div>
    </motion.div>
  );
}
