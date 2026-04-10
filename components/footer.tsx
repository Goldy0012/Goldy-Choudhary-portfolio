"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Instagram, Linkedin, Github } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <Linkedin className="h-4 w-4" />,
      href: "https://www.linkedin.com/in/goldy-choudhary-061b073b0",
      label: "LinkedIn",
    },
    {
      icon: <Github className="h-4 w-4" />,
      href: "https://github.com/Goldy0012",
      label: "GitHub",
    },
  ];

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-yellow-900/30 bg-[#0a0800] pt-16 pb-8">

      {/* Ambient glow top */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[120px] opacity-10"
        style={{
          background: "radial-gradient(ellipse, #FFD700 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-6">

        {/* Main row */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-12 mb-12">

          {/* Brand */}
          <div className="text-center md:text-left">
            <Link
              href="#home"
              className="inline-block text-3xl font-black tracking-tight mb-2 no-underline"
              style={{
                fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                background: "linear-gradient(135deg, #FFD700 0%, #FFA500 60%, #FFD700 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              GOLDY
            </Link>
            <p
              className="text-yellow-900 text-xs uppercase tracking-[0.25em]"
              style={{ fontFamily: "'Courier New', monospace" }}
            >
              Web Dev Enthusiast · Arya College, Kukas
            </p>
          </div>

          {/* Nav */}
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-gray-500 hover:text-yellow-400 transition-colors duration-300 text-sm uppercase tracking-widest group no-underline"
                style={{ fontFamily: "'Courier New', monospace" }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-yellow-400 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="w-10 h-10 rounded-xl flex items-center justify-center border border-yellow-900/40 text-yellow-800 hover:text-yellow-300 hover:border-yellow-600/60 transition-all duration-300"
                style={{ background: "rgba(255,215,0,0.04)" }}
                whileHover={{ scale: 1.12, boxShadow: "0 0 16px rgba(255,215,0,0.2)" }}
                whileTap={{ scale: 0.92 }}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-px mb-8"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(255,215,0,0.25) 30%, rgba(255,215,0,0.25) 70%, transparent)",
          }}
        />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p
            className="text-yellow-900/70 text-xs tracking-widest uppercase"
            style={{ fontFamily: "'Courier New', monospace" }}
          >
            © {currentYear} Goldy. All rights reserved.
          </p>
          <p
            className="text-yellow-900/40 text-xs tracking-widest uppercase"
            style={{ fontFamily: "'Courier New', monospace" }}
          >
            Built with curiosity &amp; caffeine ☕
          </p>
        </div>
      </div>
    </footer>
  );
}