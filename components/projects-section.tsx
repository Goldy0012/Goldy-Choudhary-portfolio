"use client";

import { useRef } from "react";
import { AnimatedTitle } from "./animated-title";
import { motion, useInView } from "framer-motion";

const curiosityData = [
  {
    id: 1,
    icon: "⚡",
    label: "Currently Studying",
    value: "B.Tech — Arya College of Engineering & IT, Kukas",
    sub: "Electronic & Communication Engineering",
  },
  {
    id: 2,
    icon: "🌐",
    label: "Primary Obsession",
    value: "Web Development",
    sub: "Frontend → Full-Stack → whatever breaks next",
  },
  {
    id: 3,
    icon: "🔭",
    label: "Learning Mode",
    value: "Always On",
    sub: "New framework? I'm installing it tonight.",
  },
  {
    id: 4,
    icon: "🧩",
    label: "How I learn best",
    value: "Build first, read docs later",
    sub: "Mistakes are just undocumented features",
  },
];

const timeline = [
  {
    id: 1,
    phase: "The Spark",
    detail:
      'Opened DevTools for the first time, saw "Inspect Element" — and never really closed the tab.',
  },
  {
    id: 2,
    phase: "HTML & CSS Rabbit Hole",
    detail:
      "Spent weeks making divs do things divs were not meant to do. Loved every second.",
  },
  {
    id: 3,
    phase: "JavaScript Clicked",
    detail:
      "The moment `addEventListener` actually worked — genuinely felt like magic.",
  },
  {
    id: 4,
    phase: "React & Beyond",
    detail:
      "Next.js, Tailwind, Supabase, Framer Motion. Each tool opens ten new questions. That's the fun part.",
  },
  {
    id: 5,
    phase: "Right Now",
    detail:
      "Building real things. Shipping. Learning in public. Still curious, more than ever.",
  },
];

export function ProjectsSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={sectionRef} className="relative overflow-hidden py-4">

      {/* Ambient gold glow background blobs */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full opacity-10"
        style={{ background: "radial-gradient(ellipse, #FFD700 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[350px] h-[350px] rounded-full opacity-5"
        style={{ background: "radial-gradient(ellipse, #FFD700 0%, transparent 70%)" }}
      />

      {/* Section title */}
      <div className="w-full md:w-[50%] flex justify-center items-center mx-auto mb-16">
        <AnimatedTitle title="CURIOSITY" />
      </div>

      {/* Hero statement */}
      <motion.div
        className="text-center mb-20 px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <p
          className="text-4xl md:text-6xl font-black tracking-tight leading-tight mb-4"
          style={{
            fontFamily: "'Bebas Neue', 'Impact', sans-serif",
            background: "linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          I DON&apos;T JUST LEARN.
        </p>
        <p className="text-xl md:text-2xl text-gray-400 font-light tracking-widest uppercase" style={{ fontFamily: "'Courier New', monospace" }}>
          I obsess, break things, and build them better.
        </p>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
        {curiosityData.map((item, i) => (
          <motion.div
            key={item.id}
            className="relative group rounded-2xl p-6 border border-yellow-900/40 bg-slate-950 overflow-hidden"
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.12, ease: "easeOut" }}
            whileHover={{ scale: 1.02 }}
          >
            {/* Hover glow */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(255,215,0,0.08) 0%, transparent 70%)" }}
            />

            <div className="flex items-start gap-5">
              <span className="text-3xl mt-1">{item.icon}</span>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-yellow-600 mb-1" style={{ fontFamily: "'Courier New', monospace" }}>
                  {item.label}
                </p>
                <p className="text-white font-bold text-lg leading-snug mb-1">{item.value}</p>
                <p className="text-gray-500 text-sm">{item.sub}</p>
              </div>
            </div>

            {/* Gold corner accent */}
            <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
              <div
                className="absolute top-0 right-0 w-8 h-8"
                style={{ background: "linear-gradient(135deg, transparent 50%, rgba(255,215,0,0.2) 50%)" }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Learning timeline */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.5 }}
      >
        <p
          className="text-center text-xs uppercase tracking-[0.35em] text-yellow-700 mb-10"
          style={{ fontFamily: "'Courier New', monospace" }}
        >
          The journey so far
        </p>

        <div className="relative">
          {/* Vertical gold line */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{ background: "linear-gradient(to bottom, transparent, #FFD700 20%, #FFD700 80%, transparent)" }}
          />

          <div className="flex flex-col gap-10">
            {timeline.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={step.id}
                  className={`flex flex-col md:flex-row items-center gap-6 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.55 + i * 0.12, ease: "easeOut" }}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isLeft ? "md:text-right" : "md:text-left"}`}>
                    <p
                      className="text-yellow-400 font-black text-sm uppercase tracking-widest mb-1"
                      style={{ fontFamily: "'Courier New', monospace" }}
                    >
                      {step.phase}
                    </p>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">{step.detail}</p>
                  </div>

                  {/* Center dot */}
                  <div className="relative z-10 hidden md:flex items-center justify-center">
                    <div
                      className="w-4 h-4 rounded-full border-2 border-yellow-400"
                      style={{ background: "#0a0800", boxShadow: "0 0 12px #FFD700" }}
                    />
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Bottom closing line */}
      <motion.div
        className="mt-20 text-center px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        <div
          className="inline-block border border-yellow-800/50 rounded-full px-8 py-3 text-sm text-yellow-600 tracking-widest uppercase"
          style={{ fontFamily: "'Courier New', monospace", background: "rgba(255,215,0,0.03)" }}
        >
          Arya College of Engineering &amp; IT · Kukas · Web Dev Enthusiast
        </div>
      </motion.div>
    </section>
  );
}