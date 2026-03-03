"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";
import { useTheme } from "@/app/providers";

const footerLinks = {
  product: [
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/faq" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/careers" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer className={`border-t transition-colors ${
      isDark
        ? "bg-black border-white/10"
        : "bg-white border-black/10"
    }`}>
      {/* CTA Section */}
      <div className={`px-6 py-16 transition-colors ${
        isDark
          ? "bg-gradient-to-r from-purple-950/30 to-blue-950/30"
          : "bg-gradient-to-r from-purple-100/30 to-blue-100/30"
      }`}>
        <div className="max-w-4xl mx-auto text-center">
          <h3 className={`text-3xl md:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-black"}`}>Ready to Elevate Your Content?</h3>
          <p className={`mb-8 text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Let's work together to create videos that captivate and convert.
          </p>
          <a
            href="/book"
            className={`inline-flex items-center gap-2 px-8 py-4 font-semibold rounded-lg transition-all ${
              isDark
                ? "bg-white text-black hover:shadow-2xl hover:shadow-white/20"
                : "bg-black text-white hover:shadow-2xl hover:shadow-black/20"
            }`}
          >
            Book Your Free Consultation
            <span className="text-xl">→</span>
          </a>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-12 mb-12">
            {/* Brand Column */}
            <div className="md:col-span-1">
              <h2 className={`text-2xl font-bold mb-4 ${isDark ? "text-white" : "text-black"}`}>Syncframe Media</h2>
              <p className={`text-sm mb-6 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                Crafting stunning video content that drives results for creators and brands.
              </p>
              <div className="space-y-3">
                <div className={`flex items-center gap-3 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  <Mail className={`w-5 h-5 ${isDark ? "text-purple-400" : "text-purple-600"}`} />
                  <a href="mailto:hello@syncframmedia.com" className={`hover:transition-colors text-sm ${isDark ? "hover:text-white" : "hover:text-black"}`}>
                    hello@syncframmedia.com
                  </a>
                </div>
                <div className={`flex items-center gap-3 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  <Phone className={`w-5 h-5 ${isDark ? "text-purple-400" : "text-purple-600"}`} />
                  <a href="tel:+1234567890" className={`hover:transition-colors text-sm ${isDark ? "hover:text-white" : "hover:text-black"}`}>
                    +1 (234) 567-890
                  </a>
                </div>
                <div className={`flex items-start gap-3 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  <MapPin className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isDark ? "text-purple-400" : "text-purple-600"}`} />
                  <span className="text-sm">San Francisco, CA</span>
                </div>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className={`font-semibold mb-6 ${isDark ? "text-white" : "text-black"}`}>Product</h4>
              <ul className="space-y-3">
                {footerLinks.product.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`transition-colors text-sm ${
                        isDark
                          ? "text-gray-400 hover:text-white"
                          : "text-gray-600 hover:text-black"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className={`font-semibold mb-6 ${isDark ? "text-white" : "text-black"}`}>Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`transition-colors text-sm ${
                        isDark
                          ? "text-gray-400 hover:text-white"
                          : "text-gray-600 hover:text-black"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className={`font-semibold mb-6 ${isDark ? "text-white" : "text-black"}`}>Legal</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`transition-colors text-sm ${
                        isDark
                          ? "text-gray-400 hover:text-white"
                          : "text-gray-600 hover:text-black"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className={`border-t pt-12 transition-colors ${isDark ? "border-white/10" : "border-black/10"}`}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              {/* Copyright */}
              <p className={`text-sm ${isDark ? "text-gray-500" : "text-gray-600"}`}>
                © {currentYear} Syncframe Media. All rights reserved.
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-6">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.href}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`p-2.5 rounded-full border transition-all duration-300 ${
                        isDark
                          ? "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/30"
                          : "bg-black/5 border-black/10 text-gray-600 hover:text-black hover:bg-black/10 hover:border-black/30"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="px-6 py-4 border-t border-white/5 bg-black/50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>Made with ❤️ for creators who want to stand out</p>
          <p>Syncframe Media © 2024-{currentYear}. Premium Video Editing Services.</p>
        </div>
      </div>
    </footer>
  );
}