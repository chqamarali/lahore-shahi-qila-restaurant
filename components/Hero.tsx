"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import Logo from "./Logo";
import { useContentStore } from "@/store/contentStore";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const { content } = useContentStore();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax Effect */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <Image
          src={content.hero.backgroundImage}
          alt="Luxury Pakistani Restaurant Interior"
          fill
          priority
          quality={90}
          className="object-cover scale-110"
          sizes="100vw"
        />
      </motion.div>

      {/* Multi-layered Cinematic Overlay */}
      <div className="absolute inset-0 z-[1]">
        {/* Base dark overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Rich red gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#3d0000]/80 via-[#1a0808]/70 to-[#0d0404]/90" />

        {/* Radial vignette effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(13,4,4,0.7)_70%,rgba(13,4,4,0.95)_100%)]" />

        {/* Golden light beam from top */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.15)_0%,transparent_50%)]" />

        {/* Bottom warm glow */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#D4AF37]/10 to-transparent" />

        {/* Dramatic side shadows */}
        <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-black/50 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-black/50 to-transparent" />
      </div>

      {/* Animated Floating Particles */}
      {mounted && (
        <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-[#D4AF37]/40"
              initial={{
                x: `${Math.random() * 100}%`,
                y: "100%",
                opacity: 0,
              }}
              animate={{
                y: "-10%",
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "linear",
              }}
            />
          ))}
        </div>
      )}

      {/* Decorative Corner Elements */}
      <div className="absolute top-8 left-8 w-24 h-24 border-l-2 border-t-2 border-[#D4AF37]/40 z-[3]" />
      <div className="absolute top-8 right-8 w-24 h-24 border-r-2 border-t-2 border-[#D4AF37]/40 z-[3]" />
      <div className="absolute bottom-8 left-8 w-24 h-24 border-l-2 border-b-2 border-[#D4AF37]/40 z-[3]" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-[#D4AF37]/40 z-[3]" />

      {/* Main Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
      >
        {/* Logo Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex justify-center mb-6"
        >
          <Logo size="xl" showText={false} animated />
        </motion.div>

        {/* Decorative Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center items-center mb-6"
        >
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <Sparkles className="w-5 h-5 mx-3 text-[#D4AF37]" />
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </motion.div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <span className="inline-block text-[#D4AF37] text-sm md:text-base tracking-[0.4em] uppercase font-light">
            {content.hero.subtitle}
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="mt-6 mb-4"
        >
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#F5E6C8] font-[family-name:var(--font-playfair)] tracking-tight">
            {content.hero.title1}
          </span>
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-[family-name:var(--font-playfair)] tracking-tight">
            <span className="text-[#D4AF37] drop-shadow-[0_0_30px_rgba(212,175,55,0.5)]">{content.hero.title2}</span>
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-xl md:text-2xl lg:text-3xl text-[#F5E6C8]/90 mb-4 font-[family-name:var(--font-playfair)] italic"
        >
          {content.hero.tagline}
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="text-base md:text-lg text-[#F5E6C8]/70 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          {content.hero.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/menu"
            className="group relative px-10 py-4 overflow-hidden rounded-full font-semibold transition-all duration-500"
          >
            {/* Button background with glow */}
            <span className="absolute inset-0 bg-[#D4AF37] transition-all duration-300 group-hover:shadow-[0_0_40px_rgba(212,175,55,0.6)]" />
            {/* Shimmer effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            {/* Border */}
            <span className="absolute inset-0 rounded-full border-2 border-[#D4AF37]" />
            <span className="relative z-10 text-[#2C1810] group-hover:text-[#1a0808] flex items-center gap-2">
              View Our Menu
            </span>
          </Link>

          <Link
            href="/checkout"
            className="group relative px-10 py-4 overflow-hidden rounded-full font-semibold transition-all duration-500"
          >
            {/* Button border glow */}
            <span className="absolute inset-0 rounded-full border-2 border-[#D4AF37] transition-all duration-300 group-hover:border-[#F4D03F] group-hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]" />
            {/* Hover fill */}
            <span className="absolute inset-0 bg-[#D4AF37] scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full" />
            <span className="relative z-10 text-[#D4AF37] group-hover:text-[#2C1810] transition-colors duration-300">
              Order Now
            </span>
          </Link>
        </motion.div>

        {/* Decorative Bottom Element */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-16 flex justify-center items-center space-x-4"
        >
          <div className="w-20 h-px bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
          <div className="w-3 h-3 border-2 border-[#D4AF37] rotate-45 bg-[#D4AF37]/20" />
          <div className="w-3 h-3 border-2 border-[#D4AF37] rotate-45 scale-75" />
          <div className="w-3 h-3 border-2 border-[#D4AF37] rotate-45 bg-[#D4AF37]/20" />
          <div className="w-20 h-px bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center text-[#D4AF37]"
        >
          <span className="text-xs tracking-[0.3em] uppercase mb-2 opacity-60">Scroll</span>
          <ChevronDown size={28} className="opacity-80" />
        </motion.div>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F5E6C8] dark:from-[#1a0f0a] to-transparent z-[5]" />
    </section>
  );
}
