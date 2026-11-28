"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollSequenceCanvas from "./ScrollSequenceCanvas";

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { label: "Studio", href: "#studio" },
  { label: "Models", href: "#models" },
  { label: "Gallery", href: "#studio" },
  { label: "Pricing", href: "#models" },
];

export default function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const portalStageRef = useRef<HTMLDivElement | null>(null);
  const editorialRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Subtle portal zoom into the magical door as user scrolls through hero
        if (portalStageRef.current) {
          gsap.fromTo(
            portalStageRef.current,
            { scale: 1 },
            {
              scale: 1.045,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.6,
              },
            }
          );
        }

        // Parallax & exit blur on editorial row in final 30% of hero scroll
        if (editorialRef.current) {
          gsap.to(editorialRef.current, {
            y: -44,
            opacity: 0.08,
            filter: "blur(6px)",
            ease: "power2.in",
            scrollTrigger: {
              trigger: container,
              start: "68% top",
              end: "bottom bottom",
              scrub: 0.5,
            },
          });
        }

        // Oversized DREAMFRAME typography parallax & scale-through transition
        if (wordmarkRef.current) {
          gsap.to(wordmarkRef.current, {
            y: 22,
            scale: 1.06,
            opacity: 0.15,
            ease: "power1.in",
            scrollTrigger: {
              trigger: container,
              start: "72% top",
              end: "bottom bottom",
              scrub: 0.5,
            },
          });
        }
      }, container);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={scrollContainerRef} className="relative h-[400vh] w-full bg-black">
      <section className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-transparent text-white">
        {/* Portal stage wrapper for subtle doorway scale transition */}
        <div
          ref={portalStageRef}
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        >
          <ScrollSequenceCanvas containerRef={scrollContainerRef} />
        </div>

        {/* Soft atmospheric shadow behind left headline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.34) 18%, rgba(0,0,0,0.14) 34%, rgba(0,0,0,0) 50%), radial-gradient(ellipse 46% 52% at 18% 28%, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.1) 48%, transparent 82%)",
          }}
        />

        {/* Top-left floating pill navbar + Upper editorial content */}
        <div className="relative z-10 w-full px-6 pt-5 sm:px-[3.5vw] sm:pt-7">
          <motion.header
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-30"
          >
            <div className="relative inline-block">
              <nav
                aria-label="Primary navigation"
                className="inline-flex items-center gap-3.5 rounded-full border border-white/[0.14] bg-white/[0.02] px-3 py-1.5 backdrop-blur-md"
              >
                <a
                  href="#"
                  className="flex items-center gap-2.5 text-[13px] font-normal tracking-[0.01em] text-white/90 transition-opacity hover:opacity-100"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-orange-500/40 bg-orange-500/10 text-orange-400">
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 2l1.6 4.9L18.5 8.5l-4.9 1.6L12 15l-1.6-4.9L5.5 8.5l4.9-1.6L12 2zm6.5 11.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6z" />
                    </svg>
                  </span>
                  <span>DreamFrame</span>
                </a>

                <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />

                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-label="Toggle navigation menu"
                  className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-white/70 transition-colors hover:text-white"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  >
                    {menuOpen ? (
                      <>
                        <line x1="6" y1="6" x2="18" y2="18" />
                        <line x1="6" y1="18" x2="18" y2="6" />
                      </>
                    ) : (
                      <>
                        <line x1="4" y1="7" x2="20" y2="7" />
                        <line x1="4" y1="12" x2="20" y2="12" />
                        <line x1="4" y1="17" x2="20" y2="17" />
                      </>
                    )}
                  </svg>
                </button>
              </nav>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute left-0 mt-2.5 w-44 rounded-2xl border border-white/[0.1] bg-zinc-950/95 p-1.5 backdrop-blur-xl"
                  >
                    {NAV_ITEMS.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-xl px-3.5 py-2 text-xs font-normal tracking-wide text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
                      >
                        {item.label}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.header>

          {/* Upper editorial split row */}
          <div
            ref={editorialRef}
            className="mt-10 flex flex-col justify-between gap-10 will-change-transform sm:mt-11 md:flex-row md:items-start"
          >
            {/* Left column: Badge + Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start"
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.02] px-3 py-1 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span className="text-[10px] font-normal tracking-[0.14em] text-zinc-300 uppercase">
                  AI IMAGE GENERATOR
                </span>
              </div>

              <h1 className="bg-gradient-to-br from-white via-[#f4eeff] to-[#d6c4ff] bg-clip-text text-[clamp(1.75rem,3.1vw,3rem)] font-normal leading-[1.16] tracking-[-0.02em] text-transparent drop-shadow-[0_4px_24px_rgba(196,167,255,0.22)]">
                Synthesize Photorealistic
                <br />
                AI Visuals &amp; Digital Art
              </h1>
            </motion.div>

            {/* Right column: Right-aligned copy + Orange CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start md:items-end"
            >
              <p className="mb-6 max-w-[275px] text-left text-[13px] font-light leading-[1.55] text-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] md:text-right">
                DreamFrame empowers creators, designers, and studios to
                synthesize hyper-realistic imagery, surreal artwork, and
                production-grade assets in seconds.
              </p>

              <motion.a
                href="#studio"
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-3.5 rounded-full bg-gradient-to-r from-[#ff7a18] to-[#f05206] py-1.5 pl-5 pr-1.5 text-[13px] font-normal text-white transition-all duration-200 hover:brightness-110"
              >
                <span>Start Creating</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#f05206] transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </motion.a>
            </motion.div>
          </div>
        </div>

        {/* Bottom Oversized Brand Wordmark */}
        <motion.div
          ref={wordmarkRef}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex w-full justify-center pb-1 will-change-transform sm:pb-2"
        >
          <div
            aria-label="DREAMFRAME"
            className="w-[90vw] select-none whitespace-nowrap bg-gradient-to-b from-white via-[#f3ecff] to-[#d9c7ff] bg-clip-text text-center text-[13.6vw] font-extralight uppercase leading-[0.8] tracking-[-0.025em] text-transparent drop-shadow-[0_0_28px_rgba(244,114,182,0.22)] drop-shadow-[0_12px_32px_rgba(0,0,0,0.85)]"
          >
            DREAMFRAME
          </div>
        </motion.div>
      </section>
    </div>
  );
}
