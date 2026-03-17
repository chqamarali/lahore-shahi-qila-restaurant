"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Save,
  RotateCcw,
  Image as ImageIcon,
  Type,
  MapPin,
  Phone,
  Mail,
  Clock,
  Eye,
  ChevronDown,
  ChevronUp,
  Check,
  ExternalLink,
} from "lucide-react";
import { useContentStore, HeroContent, AboutContent, ContactInfo } from "@/store/contentStore";
import { useAdminStore } from "@/store/adminStore";
import toast from "react-hot-toast";

type Section = "hero" | "about" | "contact";

interface AccordionProps {
  title: string;
  icon: React.ElementType;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function Accordion({ title, icon: Icon, isOpen, onToggle, children }: AccordionProps) {
  return (
    <div className="bg-[#2C1810] border border-[#D4AF37]/20 rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[#D4AF37]/20">
            <Icon className="w-5 h-5 text-[#D4AF37]" />
          </div>
          <span className="text-lg font-semibold text-[#F5E6C8]">{title}</span>
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-[#D4AF37]" />
        ) : (
          <ChevronDown className="w-5 h-5 text-[#D4AF37]" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-2 border-t border-[#D4AF37]/10">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContentManagementPage() {
  const { hasPermission } = useAdminStore();
  const { content, updateHero, updateAbout, updateContact, resetToDefaults } = useContentStore();

  const [mounted, setMounted] = useState(false);
  const [openSections, setOpenSections] = useState<Section[]>(["hero"]);
  const [heroForm, setHeroForm] = useState<HeroContent>(content.hero);
  const [aboutForm, setAboutForm] = useState<AboutContent>(content.about);
  const [contactForm, setContactForm] = useState<ContactInfo>(content.contact);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setHeroForm(content.hero);
    setAboutForm(content.about);
    setContactForm(content.contact);
  }, [content]);

  useEffect(() => {
    const heroChanged = JSON.stringify(heroForm) !== JSON.stringify(content.hero);
    const aboutChanged = JSON.stringify(aboutForm) !== JSON.stringify(content.about);
    const contactChanged = JSON.stringify(contactForm) !== JSON.stringify(content.contact);
    setHasChanges(heroChanged || aboutChanged || contactChanged);
  }, [heroForm, aboutForm, contactForm, content]);

  if (!mounted) {
    return null;
  }

  if (!hasPermission("content")) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 flex items-center justify-center">
            <span className="text-3xl">🔒</span>
          </div>
          <h2 className="text-xl font-semibold text-[#F5E6C8] mb-2">Access Denied</h2>
          <p className="text-[#F5E6C8]/60">You don&apos;t have permission to manage content.</p>
        </div>
      </div>
    );
  }

  const toggleSection = (section: Section) => {
    setOpenSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const handleSaveAll = () => {
    updateHero(heroForm);
    updateAbout(aboutForm);
    updateContact(contactForm);
    toast.success("All changes saved successfully!");
    setHasChanges(false);
  };

  const handleReset = () => {
    resetToDefaults();
    toast.success("Content reset to defaults");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
            Content Management
          </h1>
          <p className="text-[#F5E6C8]/60 mt-1">
            Edit website content, images, and information
          </p>
        </div>
        <div className="flex gap-3">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 border border-[#D4AF37]/30 text-[#F5E6C8] rounded-lg hover:bg-[#D4AF37]/10 transition-colors"
          >
            <Eye className="w-4 h-4" />
            Preview
          </a>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 border border-[#D4AF37]/30 text-[#F5E6C8] rounded-lg hover:bg-[#D4AF37]/10 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button
            onClick={handleSaveAll}
            disabled={!hasChanges}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg font-semibold transition-colors ${
              hasChanges
                ? "bg-[#D4AF37] text-[#2C1810] hover:bg-[#F4D03F]"
                : "bg-[#D4AF37]/30 text-[#2C1810]/50 cursor-not-allowed"
            }`}
          >
            <Save className="w-4 h-4" />
            Save All
          </button>
        </div>
      </div>

      {/* Unsaved Changes Warning */}
      {hasChanges && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-yellow-500/20 border border-yellow-500/30 rounded-lg p-4 flex items-center gap-3"
        >
          <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
          <p className="text-yellow-400 text-sm">You have unsaved changes</p>
        </motion.div>
      )}

      {/* Content Sections */}
      <div className="space-y-4">
        {/* Hero Section */}
        <Accordion
          title="Hero Section"
          icon={ImageIcon}
          isOpen={openSections.includes("hero")}
          onToggle={() => toggleSection("hero")}
        >
          <div className="space-y-6">
            {/* Background Image */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">Background Image URL</label>
              <input
                type="url"
                value={heroForm.backgroundImage}
                onChange={(e) => setHeroForm({ ...heroForm, backgroundImage: e.target.value })}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
              />
              {heroForm.backgroundImage && (
                <div className="mt-3 relative h-48 rounded-lg overflow-hidden border border-[#D4AF37]/20">
                  <Image
                    src={heroForm.backgroundImage}
                    alt="Hero Preview"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/80 flex items-center justify-center">
                    <p className="text-[#F5E6C8]/70 text-sm">Hero Background Preview</p>
                  </div>
                </div>
              )}
            </div>

            {/* Subtitle */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">Subtitle</label>
              <input
                type="text"
                value={heroForm.subtitle}
                onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                placeholder="e.g., Authentic Pakistani Cuisine"
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Title Line 1 */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">Title Line 1</label>
              <input
                type="text"
                value={heroForm.title1}
                onChange={(e) => setHeroForm({ ...heroForm, title1: e.target.value })}
                placeholder="e.g., Lahore"
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Title Line 2 */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">Title Line 2 (Golden)</label>
              <input
                type="text"
                value={heroForm.title2}
                onChange={(e) => setHeroForm({ ...heroForm, title2: e.target.value })}
                placeholder="e.g., Shahi Qila"
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Tagline */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">Tagline</label>
              <input
                type="text"
                value={heroForm.tagline}
                onChange={(e) => setHeroForm({ ...heroForm, tagline: e.target.value })}
                placeholder="e.g., Taste the Royal Tradition of Lahore"
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">Description</label>
              <textarea
                value={heroForm.description}
                onChange={(e) => setHeroForm({ ...heroForm, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none resize-none"
              />
            </div>
          </div>
        </Accordion>

        {/* About Section */}
        <Accordion
          title="About Section"
          icon={Type}
          isOpen={openSections.includes("about")}
          onToggle={() => toggleSection("about")}
        >
          <div className="space-y-6">
            {/* Hero Image */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">About Hero Image URL</label>
              <input
                type="url"
                value={aboutForm.heroImage}
                onChange={(e) => setAboutForm({ ...aboutForm, heroImage: e.target.value })}
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Hero Title */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">Hero Title</label>
              <input
                type="text"
                value={aboutForm.heroTitle}
                onChange={(e) => setAboutForm({ ...aboutForm, heroTitle: e.target.value })}
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Story Title */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">Story Section Title</label>
              <input
                type="text"
                value={aboutForm.storyTitle}
                onChange={(e) => setAboutForm({ ...aboutForm, storyTitle: e.target.value })}
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Story Paragraphs */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">Story Paragraph 1</label>
              <textarea
                value={aboutForm.storyParagraph1}
                onChange={(e) => setAboutForm({ ...aboutForm, storyParagraph1: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">Story Paragraph 2</label>
              <textarea
                value={aboutForm.storyParagraph2}
                onChange={(e) => setAboutForm({ ...aboutForm, storyParagraph2: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">Story Paragraph 3</label>
              <textarea
                value={aboutForm.storyParagraph3}
                onChange={(e) => setAboutForm({ ...aboutForm, storyParagraph3: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none resize-none"
              />
            </div>

            {/* Founder Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#F5E6C8]/80 text-sm mb-2">Founder Name</label>
                <input
                  type="text"
                  value={aboutForm.founderName}
                  onChange={(e) => setAboutForm({ ...aboutForm, founderName: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[#F5E6C8]/80 text-sm mb-2">Founder Title</label>
                <input
                  type="text"
                  value={aboutForm.founderTitle}
                  onChange={(e) => setAboutForm({ ...aboutForm, founderTitle: e.target.value })}
                  className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">Founder Image URL</label>
              <input
                type="url"
                value={aboutForm.founderImage}
                onChange={(e) => setAboutForm({ ...aboutForm, founderImage: e.target.value })}
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>
        </Accordion>

        {/* Contact Section */}
        <Accordion
          title="Contact Information"
          icon={MapPin}
          isOpen={openSections.includes("contact")}
          onToggle={() => toggleSection("contact")}
        >
          <div className="space-y-6">
            {/* Address */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                Address
              </label>
              <input
                type="text"
                value={contactForm.address}
                onChange={(e) => setContactForm({ ...contactForm, address: e.target.value })}
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2 flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                Phone Number
              </label>
              <input
                type="tel"
                value={contactForm.phone}
                onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4AF37]" />
                Email Address
              </label>
              <input
                type="email"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Operating Hours */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#F5E6C8]/80 text-sm mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D4AF37]" />
                  Monday - Thursday Hours
                </label>
                <input
                  type="text"
                  value={contactForm.mondayThursday}
                  onChange={(e) => setContactForm({ ...contactForm, mondayThursday: e.target.value })}
                  placeholder="e.g., 12:00 PM - 11:00 PM"
                  className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[#F5E6C8]/80 text-sm mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#D4AF37]" />
                  Friday - Sunday Hours
                </label>
                <input
                  type="text"
                  value={contactForm.fridaySunday}
                  onChange={(e) => setContactForm({ ...contactForm, fridaySunday: e.target.value })}
                  placeholder="e.g., 12:00 PM - 12:00 AM"
                  className="w-full px-4 py-3 bg-[#1a0808] border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </Accordion>
      </div>

      {/* Last Updated */}
      <div className="text-center text-[#F5E6C8]/40 text-sm">
        Last updated: {new Date(content.updatedAt).toLocaleString()}
      </div>
    </div>
  );
}
