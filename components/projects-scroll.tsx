"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { AnimatedTitle } from "./animated-title";
import { ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  {
    id: "campusfund",
    title: "Campus Fund",
    description:
      "The ultimate student crowdfunding platform where ideas become reality. Launch your campaign, join the community, and let's build something epic together.",
    image: "/CampusFund.png",
    link: "https://campus-fund-eta.vercel.app/",
  },
  {
    id: "noobs-united",
    title: "🎮 Noobs United 🎮",
    description:
      "> Plan your day with the crew — location, time, game & snacks. All in one place.",
    image: "/NOOBSUNITED.png",
    link: "https://noobs-unites.vercel.app/",
  },
  {
    id: "medinutri",
    title: "Medi Nutri",
    description:
      "Smart Medication Management System — A connected healthcare platform that ensures patients never miss a dose, while keeping caregivers and doctors informed in real-time.",
    image: "/MediNutri.png",
    link: "https://medinutri-tracker.vercel.app/",
  },
  {
    id: "secureauth",
    title: "Secure Auth",
    description: "SecureAuth Powered by C++ Backend",
    image: "/SecureAuth.png",
    link: "",
  },
];

export function ProjectsScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.firstElementChild
      ? (scrollRef.current.firstElementChild as HTMLElement).offsetWidth + 24
      : 400;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <div ref={sectionRef} className="relative overflow-hidden py-4">
      {/* Ambient gold glow */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-10"
        style={{
          background: "radial-gradient(ellipse, #FFD700 0%, transparent 70%)",
        }}
      />

      {/* Section title */}
      <div className="w-full md:w-[50%] flex justify-center items-center mx-auto mb-16">
        <AnimatedTitle title="MY WORK" />
      </div>

      {/* Headline */}
      <motion.div
        className="text-center mb-14 px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <p
          className="text-4xl md:text-6xl font-black tracking-tight leading-tight mb-4"
          style={{
            fontFamily: "'Bebas Neue', 'Impact', sans-serif",
            background:
              "linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          THINGS I&apos;VE BUILT.
        </p>
        <p
          className="text-base md:text-xl text-gray-400 font-light tracking-widest uppercase"
          style={{ fontFamily: "'Courier New', monospace" }}
        >
          Swipe to explore my projects.
        </p>
      </motion.div>

      {/* Navigation arrows (desktop) */}
      <div className="hidden md:flex justify-end gap-3 max-w-6xl mx-auto px-6 mb-6">
        <button
          onClick={() => scroll("left")}
          className="w-10 h-10 rounded-full border border-yellow-800/60 flex items-center justify-center text-yellow-600 hover:text-yellow-300 hover:border-yellow-500 transition-all duration-300"
          style={{ background: "rgba(255,215,0,0.04)" }}
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="w-10 h-10 rounded-full border border-yellow-800/60 flex items-center justify-center text-yellow-600 hover:text-yellow-300 hover:border-yellow-500 transition-all duration-300"
          style={{ background: "rgba(255,215,0,0.04)" }}
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Horizontal scroll container */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto px-6 pb-6 snap-x snap-mandatory scroll-smooth"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            className="group relative flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[420px] rounded-2xl border border-yellow-900/40 bg-slate-950 overflow-hidden snap-start"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.6,
              delay: 0.15 + i * 0.12,
              ease: "easeOut",
            }}
          >
            {/* Hover glow */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 30%, rgba(255,215,0,0.08) 0%, transparent 70%)",
              }}
            />

            {/* Gold corner accent */}
            <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden z-10">
              <div
                className="absolute top-0 right-0 w-8 h-8 opacity-50 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, transparent 50%, rgba(255,215,0,0.3) 50%)",
                }}
              />
            </div>

            {/* Project Image */}
            <div className="w-full h-[220px] relative overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Image overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(2,6,23,1) 0%, transparent 50%)",
                }}
              />
            </div>

            {/* Project Info */}
            <div className="p-6 pt-2 flex flex-col gap-3 relative z-10">
              <h3
                className="text-2xl font-black text-white uppercase tracking-tight"
                style={{
                  fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                }}
              >
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                {project.description}
              </p>
              <div className="mt-3 flex gap-3">
                {project.link && (
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-[0.2em] px-6 py-2.5 rounded-full border border-yellow-800/60 text-yellow-500 hover:text-yellow-950 hover:bg-yellow-500 transition-all duration-300 no-underline bg-[rgba(255,215,0,0.04)] font-bold"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    View Project{" "}
                    <span className="inline-block transition-transform group-hover:translate-x-1 ml-1">
                      →
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {/* "View All" card */}
        <motion.div
          className="flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[420px] rounded-2xl border border-yellow-900/40 bg-slate-950 overflow-hidden snap-start flex items-center justify-center"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.6,
            delay: 0.15 + projects.length * 0.12,
            ease: "easeOut",
          }}
        >
          <Link
            href="/projects"
            className="flex flex-col items-center gap-4 no-underline group p-10"
          >
            <span
              className="text-5xl font-black tracking-tight group-hover:scale-110 transition-transform duration-300"
              style={{
                fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                background:
                  "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              VIEW ALL
            </span>
            <span
              className="text-xs text-yellow-700 uppercase tracking-[0.25em]"
              style={{ fontFamily: "'Courier New', monospace" }}
            >
              See all projects →
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Scroll hint for mobile */}
      <div className="md:hidden flex justify-center mt-4">
        <div className="flex gap-1.5">
          {projects.map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-yellow-800/60"
            />
          ))}
          <div className="w-1.5 h-1.5 rounded-full bg-yellow-800/60" />
        </div>
      </div>
    </div>
  );
}
