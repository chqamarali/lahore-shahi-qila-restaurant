"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "@/components/SectionTitle";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["123 Royal Street", "Food District, City 12345"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["(123) 456-7890", "(123) 456-7891"],
    links: ["tel:+1234567890", "tel:+1234567891"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@royalmughal.com", "orders@royalmughal.com"],
    links: ["mailto:info@royalmughal.com", "mailto:orders@royalmughal.com"],
  },
  {
    icon: Clock,
    title: "Opening Hours",
    details: ["Mon-Thu: 11AM - 10PM", "Fri-Sun: 11AM - 11PM"],
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
            Get in Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-[#F5E6C8] mb-6 font-[family-name:var(--font-playfair)]"
          >
            Contact <span className="text-[#D4AF37]">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#F5E6C8]/80 max-w-2xl mx-auto"
          >
            We&apos;d love to hear from you. Whether you have a question, want to make
            a reservation, or simply want to share your experience, reach out to us.
          </motion.p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-[#F5E6C8] dark:bg-[#1a0f0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-[#2C1810] p-6 rounded-lg border-2 border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all golden-glow-hover text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#8B0000] flex items-center justify-center">
                  <info.icon className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <h3 className="text-lg font-semibold text-[#2C1810] dark:text-[#F5E6C8] mb-3">
                  {info.title}
                </h3>
                {info.details.map((detail, i) =>
                  info.links ? (
                    <a
                      key={i}
                      href={info.links[i]}
                      className="block text-[#2C1810]/70 dark:text-[#F5E6C8]/70 hover:text-[#D4AF37] transition-colors"
                    >
                      {detail}
                    </a>
                  ) : (
                    <p key={i} className="text-[#2C1810]/70 dark:text-[#F5E6C8]/70">
                      {detail}
                    </p>
                  )
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Contact Form Section */}
      <section className="py-16 bg-white dark:bg-[#2C1810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-[#2C1810] dark:text-[#F5E6C8] mb-6 font-[family-name:var(--font-playfair)]">
                Find Us
              </h2>
              <div className="aspect-[4/3] rounded-lg overflow-hidden border-2 border-[#D4AF37] golden-glow">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425882347656!3d40.74076737139139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sus!4v1697643689889!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Restaurant Location"
                />
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-[#2C1810] dark:text-[#F5E6C8] mb-6 font-[family-name:var(--font-playfair)]">
                Send Us a Message
              </h2>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 dark:bg-green-900/20 border-2 border-green-500 rounded-lg p-8 text-center"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-green-700 dark:text-green-400 mb-2">
                    Thank You!
                  </h3>
                  <p className="text-green-600 dark:text-green-500">
                    Your message has been sent. We&apos;ll get back to you soon!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-[#2C1810] dark:text-[#F5E6C8] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border-2 border-[#D4AF37]/30 focus:border-[#D4AF37] bg-[#F5E6C8] dark:bg-[#1a0f0a] text-[#2C1810] dark:text-[#F5E6C8] outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#2C1810] dark:text-[#F5E6C8] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border-2 border-[#D4AF37]/30 focus:border-[#D4AF37] bg-[#F5E6C8] dark:bg-[#1a0f0a] text-[#2C1810] dark:text-[#F5E6C8] outline-none transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[#2C1810] dark:text-[#F5E6C8] mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border-2 border-[#D4AF37]/30 focus:border-[#D4AF37] bg-[#F5E6C8] dark:bg-[#1a0f0a] text-[#2C1810] dark:text-[#F5E6C8] outline-none transition-colors"
                        placeholder="(123) 456-7890"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-[#2C1810] dark:text-[#F5E6C8] mb-2"
                      >
                        Subject
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border-2 border-[#D4AF37]/30 focus:border-[#D4AF37] bg-[#F5E6C8] dark:bg-[#1a0f0a] text-[#2C1810] dark:text-[#F5E6C8] outline-none transition-colors"
                      >
                        <option value="">Select a subject</option>
                        <option value="reservation">Reservation</option>
                        <option value="catering">Catering Inquiry</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[#2C1810] dark:text-[#F5E6C8] mb-2"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border-2 border-[#D4AF37]/30 focus:border-[#D4AF37] bg-[#F5E6C8] dark:bg-[#1a0f0a] text-[#2C1810] dark:text-[#F5E6C8] outline-none transition-colors resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center space-x-2 px-8 py-4 bg-[#8B0000] text-[#F5E6C8] font-semibold rounded-full hover:bg-[#5C0000] transition-all duration-300"
                  >
                    <Send size={18} />
                    <span>Send Message</span>
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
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
            Prefer to Order by Phone?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#F5E6C8]/80 mb-8"
          >
            Our friendly staff is ready to take your order and answer any questions
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            href="tel:+1234567890"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-[#D4AF37] text-[#2C1810] font-semibold rounded-full hover:bg-[#F4D03F] transition-all duration-300 hover:shadow-[0_0_25px_rgba(212,175,55,0.5)]"
          >
            <Phone size={20} />
            <span>Call (123) 456-7890</span>
          </motion.a>
        </div>
      </section>
    </>
  );
}
