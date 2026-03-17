"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import { Award, Users, Clock, Utensils, Star, Heart, MapPin } from "lucide-react";

const stats = [
  { number: "25+", label: "Years of Service", icon: Clock },
  { number: "50+", label: "Authentic Dishes", icon: Utensils },
  { number: "50K+", label: "Happy Customers", icon: Users },
  { number: "15+", label: "Awards Won", icon: Award },
];

const values = [
  {
    icon: Star,
    title: "Authenticity",
    description:
      "We preserve the true essence of Lahori cuisine, using traditional recipes and cooking methods passed down through generations in the Walled City.",
  },
  {
    icon: Heart,
    title: "Quality",
    description:
      "Only the finest halal ingredients, freshest spices from Lahore's spice markets, and premium meats find their way into our kitchen.",
  },
  {
    icon: Users,
    title: "Hospitality",
    description:
      "We treat every guest like royalty, providing warm Lahori hospitality that makes you feel like you're dining at Shahi Qila itself.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2074&auto=format&fit=crop"
            alt="Restaurant Interior"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0808]/95 via-[#3d0000]/90 to-[#1a0808]/95" />
        <div className="absolute inset-0 mughal-pattern opacity-30" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-4"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#F5E6C8] mb-6 font-[family-name:var(--font-playfair)]"
          >
            A Legacy of <span className="text-[#D4AF37]">Lahori Flavors</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#F5E6C8]/80 max-w-2xl mx-auto"
          >
            Discover the story behind Lahore Shahi Qila Restaurant and our passion for
            bringing the authentic taste of Lahore to your table.
          </motion.p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-[#F5E6C8] dark:bg-[#1a0f0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-[#2C1810] dark:text-[#F5E6C8] mb-6 font-[family-name:var(--font-playfair)]">
                The Beginning
              </h2>
              <p className="text-[#2C1810]/80 dark:text-[#F5E6C8]/80 mb-6 leading-relaxed">
                Lahore Shahi Qila Restaurant was founded in 1998 by Chef Usman Malik, a visionary
                culinary artist who dreamed of bringing the authentic flavors of Lahore&apos;s
                legendary food streets to a fine dining experience. Growing up near the historic
                Shahi Qila (Royal Fort), Chef Usman learned the art of cooking from master chefs
                who had served generations of Lahori food lovers.
              </p>
              <p className="text-[#2C1810]/80 dark:text-[#F5E6C8]/80 mb-6 leading-relaxed">
                Armed with generations of culinary knowledge and a passion for perfection,
                Chef Usman opened the doors of Lahore Shahi Qila Restaurant, naming it after the
                magnificent Royal Fort that stands as a symbol of Lahore&apos;s rich Mughal heritage
                and culinary traditions.
              </p>
              <p className="text-[#2C1810]/80 dark:text-[#F5E6C8]/80 leading-relaxed">
                Today, we continue his legacy, serving dishes that tell stories of emperors
                and their grand feasts, while embracing modern tastes and dietary preferences.
                Every dish that leaves our kitchen carries the same love and dedication that
                Chef Usman instilled in our culinary tradition.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden border-2 border-[#D4AF37] golden-glow relative">
                <Image
                  src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=2070&auto=format&fit=crop"
                  alt="Chef preparing food"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0808]/80 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                  <p className="text-[#D4AF37] text-xl font-semibold font-[family-name:var(--font-playfair)]">
                    Chef Usman Malik
                  </p>
                  <p className="text-[#F5E6C8]/70 mt-1">Founder & Head Chef</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-[#D4AF37]" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-[#D4AF37]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-[#3d0000] to-[#8B0000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#D4AF37]/20 flex items-center justify-center border border-[#D4AF37]/30">
                  <stat.icon className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-[#D4AF37] font-[family-name:var(--font-playfair)]">
                  {stat.number}
                </div>
                <div className="text-[#F5E6C8]/80 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-white dark:bg-[#2C1810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Our Values"
            subtitle="The principles that guide everything we do"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 bg-[#F5E6C8] dark:bg-[#1a0f0a] rounded-lg border-2 border-[#D4AF37]/30 hover:border-[#D4AF37] transition-colors golden-glow-hover"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#8B0000] flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-[#2C1810] dark:text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
                  {value.title}
                </h3>
                <p className="text-[#2C1810]/70 dark:text-[#F5E6C8]/70 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lahore Heritage Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=2070&auto=format&fit=crop"
            alt="Lahore Fort"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a0808]/95 to-[#3d0000]/90" />
        <div className="absolute inset-0 mughal-pattern opacity-20" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <MapPin className="w-5 h-5 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-sm tracking-[0.2em] uppercase">
              Inspired by the Heart of Punjab
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-[#F5E6C8] mb-6 font-[family-name:var(--font-playfair)]"
          >
            The Lahore <span className="text-[#D4AF37]">Culinary Heritage</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#F5E6C8]/80 mb-8 leading-relaxed"
          >
            Lahore, the cultural heart of Pakistan, is renowned for its rich culinary traditions.
            From the bustling food streets of Gawalmandi to the aromatic kitchens near Data Darbar,
            Lahore&apos;s food culture is a testament to centuries of Mughal influence, where Persian,
            Central Asian, and Punjabi traditions merged to create the rich, aromatic dishes we
            celebrate today.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#F5E6C8]/80 leading-relaxed"
          >
            At Lahore Shahi Qila Restaurant, we honor this heritage by preparing dishes using
            traditional methods: slow-cooking meats in copper pots for hours, grinding fresh spices
            daily just like the vendors at Akbari Mandi, and using recipes that have been refined
            over centuries. Every bite is a journey through Lahore&apos;s legendary food history.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 flex justify-center items-center space-x-4"
          >
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="w-3 h-3 border-2 border-[#D4AF37] rotate-45" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#F5E6C8] dark:bg-[#1a0f0a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            title="Experience the Royal Treatment"
            subtitle="Join us for an unforgettable culinary journey from Lahore"
          />
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link
              href="/menu"
              className="px-8 py-4 bg-[#8B0000] text-[#F5E6C8] font-semibold rounded-full hover:bg-[#5C0000] transition-all duration-300 hover:shadow-lg"
            >
              View Our Menu
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-[#8B0000] text-[#8B0000] dark:text-[#F5E6C8] dark:border-[#D4AF37] font-semibold rounded-full hover:bg-[#8B0000] hover:text-[#F5E6C8] transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
