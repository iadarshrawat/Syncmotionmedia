"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/app/providers";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate background opacity based on scroll (0 to 1)
  const backgroundOpacity = Math.min(scrollY / 300, 1);

  const navLinks = [
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Book", href: "/book" },
    { label: "Contact", href: "/contact" },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav 
      className="fixed top-0 w-full z-50 h-24 backdrop-blur-sm transition-all duration-300"
      style={{
        backgroundColor: theme === "dark" 
          ? `rgba(0, 0, 0, ${backgroundOpacity * 0.95})`
          : `rgba(255, 255, 255, ${backgroundOpacity * 0.95})`,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className={`font-bold text-2xl ${theme === "dark" ? "text-white" : "text-black"}`}
          onClick={closeMenu}
        >
          Syncframe Media
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors duration-200 ${
                theme === "dark"
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-700 hover:text-black"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side: Theme Toggle + CTA */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-colors ${
              theme === "dark"
                ? "bg-white/10 text-white hover:bg-white/20"
                : "bg-black/10 text-black hover:bg-black/20"
            }`}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>

          {/* CTA Button */}
          <a
            href="/book"
            className={`px-6 py-2 font-semibold rounded-lg transition-all duration-200 ${
              theme === "dark"
                ? "bg-white/10 text-white border border-white/20 hover:bg-white/20"
                : "bg-black/10 text-black border border-black/20 hover:bg-black/20"
            }`}
          >
            Get Started
          </a>
        </div>

        {/* Mobile: Theme Toggle + Menu Button */}
        <div className="md:hidden flex items-center space-x-2">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-colors ${
              theme === "dark"
                ? "bg-white/10 text-white hover:bg-white/20"
                : "bg-black/10 text-black hover:bg-black/20"
            }`}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
          <button
            onClick={toggleMenu}
            className={`p-2 rounded-lg transition-colors ${
              theme === "dark"
                ? "bg-white/10 text-white hover:bg-white/20"
                : "bg-black/10 text-black hover:bg-black/20"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className={`md:hidden absolute top-24 left-0 right-0 backdrop-blur border-b transition-colors ${
          theme === "dark"
            ? "bg-black/95 border-white/10"
            : "bg-white/95 border-black/10"
        } animate-in fade-in slide-in-from-top-2 duration-200`}>
          <div className="max-w-7xl mx-auto px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`block py-3 transition-colors duration-200 border-b last:border-b-0 ${
                  theme === "dark"
                    ? "text-gray-300 hover:text-white border-white/5"
                    : "text-gray-700 hover:text-black border-black/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="/book"
              onClick={closeMenu}
              className={`block w-full mt-4 px-6 py-3 font-semibold rounded-lg transition-all duration-200 text-center ${
                theme === "dark"
                  ? "bg-white text-black hover:shadow-lg hover:shadow-white/20"
                  : "bg-black text-white hover:shadow-lg hover:shadow-black/20"
              }`}
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}