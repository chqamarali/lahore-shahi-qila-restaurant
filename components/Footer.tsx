"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-[#1a0808] to-[#0d0404] text-[#F5E6C8]">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Logo size="md" showText={true} />
            <p className="text-sm text-[#F5E6C8]/80 leading-relaxed mt-4">
              Experience the authentic taste of Lahore with our traditional recipes
              passed down through generations, served in a royal Shahi Qila ambiance.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#2C1810] transition-all duration-300 border border-[#D4AF37]/30 hover:border-[#D4AF37]"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#2C1810] transition-all duration-300 border border-[#D4AF37]/30 hover:border-[#D4AF37]"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center hover:bg-[#D4AF37] hover:text-[#2C1810] transition-all duration-300 border border-[#D4AF37]/30 hover:border-[#D4AF37]"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#D4AF37] font-[family-name:var(--font-playfair)]">Quick Links</h4>
            <div className="w-12 h-0.5 bg-[#D4AF37]/50" />
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Our Menu" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
                { href: "/track-order", label: "Track Order" },
                { href: "/admin", label: "Admin Panel" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-[#D4AF37] transition-colors inline-flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-[#D4AF37] mr-0 group-hover:mr-2 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#D4AF37] font-[family-name:var(--font-playfair)]">Contact Us</h4>
            <div className="w-12 h-0.5 bg-[#D4AF37]/50" />
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <span className="text-sm">MM Alam Road, Gulberg III, Lahore, Pakistan</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-[#D4AF37] flex-shrink-0" />
                <a href="tel:+923001234567" className="text-sm hover:text-[#D4AF37] transition-colors">
                  +92 300 123 4567
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-[#D4AF37] flex-shrink-0" />
                <a href="mailto:info@lahoreshahiqila.pk" className="text-sm hover:text-[#D4AF37] transition-colors">
                  info@lahoreshahiqila.pk
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#D4AF37] font-[family-name:var(--font-playfair)]">Opening Hours</h4>
            <div className="w-12 h-0.5 bg-[#D4AF37]/50" />
            <ul className="space-y-2">
              <li className="flex items-center space-x-3">
                <Clock size={18} className="text-[#D4AF37] flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium">Mon - Thu</p>
                  <p className="text-[#F5E6C8]/70">12:00 PM - 11:00 PM</p>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Clock size={18} className="text-[#D4AF37] flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium">Fri - Sun</p>
                  <p className="text-[#F5E6C8]/70">12:00 PM - 12:00 AM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p className="text-sm text-[#F5E6C8]/60">
              &copy; {currentYear} Lahore Shahi Qila Restaurant. All rights reserved.
            </p>
            <p className="text-sm text-[#F5E6C8]/60">
              Taste the Royal Tradition of Lahore
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
