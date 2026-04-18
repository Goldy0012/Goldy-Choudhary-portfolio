"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "Projects", href: "/projects", id: "projects" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      if (pathname === "/projects") {
        setActiveSection("projects");
        return;
      }

      const sections = ["home", "about", "contact"];
      const scrollPosition = window.scrollY + 120;

      let currentSection = "home";
      for (const section of [...sections].reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const elementTop = element.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= elementTop) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    if (pathname === "/projects") {
        setActiveSection("projects");
    } else {
        setActiveSection("home");
        // Run once to catch the correct active section if not at top of page
        setTimeout(handleScroll, 100); 
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-50 transition-all duration-500"
        style={{
          background: isScrolled
            ? "rgba(10,8,0,0.85)"
            : "transparent",
          backdropFilter: isScrolled ? "blur(14px)" : "none",
          borderBottom: isScrolled ? "1px solid rgba(255,215,0,0.08)" : "1px solid transparent",
          padding: isScrolled ? "10px 0" : "20px 0",
        }}
      >
        {/* Subtle top gold line when scrolled */}
        {isScrolled && (
          <motion.div
            className="absolute top-0 left-0 right-0 h-px"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            style={{
              background: "linear-gradient(to right, transparent, rgba(255,215,0,0.4) 30%, rgba(255,215,0,0.4) 70%, transparent)",
              transformOrigin: "center",
            }}
          />
        )}

        <div className="container mx-auto px-6 flex justify-between items-center">

          {/* Logo */}
          <Link
            href="/"
            className="no-underline"
            onClick={() => setMenuOpen(false)}
          >
            <span
              className="text-2xl font-black tracking-tight"
              style={{
                fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                background: "linear-gradient(135deg, #FFD700 0%, #FFA500 60%, #FFD700 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              GOLDY
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  className="relative text-xs uppercase tracking-[0.22em] transition-colors duration-300 no-underline group"
                  style={{
                    fontFamily: "'Courier New', monospace",
                    color: isActive ? "#FFD700" : "#6b7280",
                  }}
                >
                  {link.label}

                  {/* Active underline */}
                  <span
                    className="absolute -bottom-1 left-0 h-px transition-all duration-300"
                    style={{
                      width: isActive ? "100%" : "0%",
                      background: "linear-gradient(to right, #FFD700, #FFA500)",
                      boxShadow: isActive ? "0 0 6px #FFD700" : "none",
                    }}
                  />

                  {/* Hover underline (only when not active) */}
                  {!isActive && (
                    <span className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300 bg-yellow-800" />
                  )}
                </Link>
              );
            })}

            {/* CTA */}
            <motion.a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=gc361162@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-[0.2em] px-5 py-2 rounded-full border border-yellow-800/60 text-yellow-600 hover:text-yellow-300 hover:border-yellow-500 transition-colors duration-300 no-underline"
              style={{
                fontFamily: "'Courier New', monospace",
                background: "rgba(255,215,0,0.04)",
              }}
              whileHover={{ boxShadow: "0 0 16px rgba(255,215,0,0.15)" }}
            >
              Hire Me
            </motion.a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden relative z-[60] flex items-center justify-center w-10 h-10 rounded-xl border border-yellow-700/60 text-yellow-500 hover:text-yellow-300 hover:border-yellow-500 transition-colors bg-yellow-900/20 shadow-[0_0_15px_rgba(255,215,0,0.1)]"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5 pointer-events-none" /> : <Menu className="w-5 h-5 pointer-events-none" />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10"
            style={{ background: "rgba(10,8,0,0.97)", backdropFilter: "blur(20px)" }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Ambient glow */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] opacity-10"
              style={{ background: "radial-gradient(ellipse, #FFD700 0%, transparent 70%)" }}
            />

            {navLinks.map((link, i) => (
              <motion.div
                key={link.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
              >
                <Link
                  href={link.href}
                  className="no-underline"
                  onClick={() => setMenuOpen(false)}
                >
                  <span
                    className="text-5xl font-black tracking-tight"
                    style={{
                      fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                      color: activeSection === link.id ? "#FFD700" : "#374151",
                    }}
                  >
                    {link.label}
                  </span>
                </Link>
              </motion.div>
            ))}

            <motion.a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=gc361162@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-xs uppercase tracking-[0.25em] px-8 py-3 rounded-full border border-yellow-800/60 text-yellow-600 no-underline"
              style={{ fontFamily: "'Courier New', monospace", background: "rgba(255,215,0,0.04)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => setMenuOpen(false)}
            >
              Hire Me
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}