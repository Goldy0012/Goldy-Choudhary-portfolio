"use client";

import { useState, useRef } from "react";
import { AnimatedTitle } from "./animated-title";
import { motion, useInView } from "framer-motion";
import { Copy, Mail, Phone, Linkedin, CheckCheck } from "lucide-react";

const contacts = [
  {
    id: 1,
    icon: Mail,
    label: "Email",
    value: "gc361162@gmail.com",
    display: "gc361162@gmail.com",
    copyable: true,
    href: "mailto:gc361162@gmail.com",
  },
  {
    id: 2,
    icon: Phone,
    label: "Phone",
    value: "+917976214569",
    display: "+917976214569",
    copyable: true,
    href: "tel:+917976214569",
  },
  {
    id: 3,
    icon: Linkedin,
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/goldy-choudhary-061b073b0",
    display: "Goldy Choudhary",
    copyable: false,
    href: "https://www.linkedin.com/in/goldy-choudhary-061b073b0",
  },
];

function ContactCard({
  contact,
  index,
  inView,
}: {
  contact: (typeof contacts)[0];
  index: number;
  inView: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(contact.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const Icon = contact.icon;

  return (
    <motion.a
      href={contact.href}
      target={contact.id === 3 ? "_blank" : undefined}
      rel="noopener noreferrer"
      className="group relative flex flex-col gap-4 rounded-2xl border border-yellow-900/40 bg-slate-950 p-7 overflow-hidden cursor-pointer no-underline"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 + index * 0.15, ease: "easeOut" }}
      whileHover={{ scale: 1.03 }}
    >
      {/* Hover radial glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(ellipse at 20% 60%, rgba(255,215,0,0.1) 0%, transparent 65%)",
        }}
      />

      {/* Gold corner triangle */}
      <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 right-0 w-10 h-10"
          style={{
            background:
              "linear-gradient(135deg, transparent 50%, rgba(255,215,0,0.18) 50%)",
          }}
        />
      </div>

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center border border-yellow-800/50"
        style={{ background: "rgba(255,215,0,0.06)" }}
      >
        <Icon className="w-5 h-5 text-yellow-400" />
      </div>

      {/* Label */}
      <div>
        <p
          className="text-xs uppercase tracking-[0.22em] text-yellow-700 mb-1"
          style={{ fontFamily: "'Courier New', monospace" }}
        >
          {contact.label}
        </p>
        <p className="text-white font-semibold text-base break-all leading-snug">
          {contact.display}
        </p>
      </div>

      {/* Action row */}
      <div className="flex items-center gap-3 mt-auto">
        {contact.copyable ? (
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 text-xs text-yellow-600 hover:text-yellow-300 transition-colors px-3 py-1.5 rounded-full border border-yellow-900/50 hover:border-yellow-700/60"
            style={{ fontFamily: "'Courier New', monospace" }}
            aria-label={`Copy ${contact.label}`}
          >
            {copied ? (
              <>
                <CheckCheck className="w-3 h-3 text-green-400" />
                <span className="text-green-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                Copy
              </>
            )}
          </button>
        ) : (
          <span
            className="text-xs text-yellow-600 px-3 py-1.5 rounded-full border border-yellow-900/50"
            style={{ fontFamily: "'Courier New', monospace" }}
          >
            Open ↗
          </span>
        )}
      </div>
    </motion.a>
  );
}

export function ContactSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={sectionRef} className="relative overflow-hidden py-4">

      {/* Ambient gold glow */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-10"
        style={{
          background: "radial-gradient(ellipse, #FFD700 0%, transparent 70%)",
        }}
      />

      {/* Title */}
      <div className="w-full md:w-[50%] flex justify-center items-center mx-auto mb-16">
        <AnimatedTitle title="CONTACT" />
      </div>

      {/* Headline */}
      <motion.div
        className="text-center mb-16 px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <p
          className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4"
          style={{
            fontFamily: "'Bebas Neue', 'Impact', sans-serif",
            background:
              "linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          LET&apos;S BUILD SOMETHING.
        </p>
        <p
          className="text-base text-gray-500 tracking-widest uppercase"
          style={{ fontFamily: "'Courier New', monospace" }}
        >
          Got a project, an idea, or just want to say hey — I&apos;m always around.
        </p>
      </motion.div>

      {/* Contact cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
        {contacts.map((contact, i) => (
          <ContactCard key={contact.id} contact={contact} index={i} inView={inView} />
        ))}
      </div>

      {/* Bottom badge */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <div
          className="inline-block border border-yellow-800/50 rounded-full px-8 py-3 text-sm text-yellow-700 tracking-widest uppercase"
          style={{
            fontFamily: "'Courier New', monospace",
            background: "rgba(255,215,0,0.03)",
          }}
        >
          Usually responds within 24 hours · Jaipur, India
        </div>
      </motion.div>
    </section>
  );
}