"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BentoGridSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Staggered editorial header reveal
        gsap.from("[data-bento-header]", {
          y: 26,
          opacity: 0,
          filter: "blur(8px)",
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-bento-header-group]",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });

        // Staggered asymmetric card reveals with subtle depth
        gsap.from("[data-bento-card]", {
          y: 34,
          scale: 0.96,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-bento-grid]",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        // Subtle image scaling & vertical depth parallax inside image cards
        gsap.utils.toArray<HTMLElement>("[data-bento-media]").forEach((media) => {
          gsap.fromTo(
            media,
            { scale: 1.08, yPercent: -3 },
            {
              scale: 1,
              yPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: media.closest("[data-bento-card]") ?? media,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="studio"
      aria-label="Neural Latent Architecture"
      className="relative w-full overflow-hidden bg-[#05030a] px-4 pb-24 pt-12 text-white sm:px-8 sm:pb-32 sm:pt-16 lg:px-12"
    >
      {/* Subtle dark cosmic purple/pink ambient lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[10%] top-[8%] h-[400px] w-[400px] rounded-full bg-violet-600/10 blur-[160px]" />
        <div className="absolute right-[10%] top-[45%] h-[360px] w-[360px] rounded-full bg-fuchsia-500/8 blur-[150px]" />
        <div className="absolute bottom-[6%] left-[36%] h-[320px] w-[420px] rounded-full bg-orange-500/6 blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1260px]">
        {/* Section Editorial Header */}
        <div data-bento-header-group className="mb-10 sm:mb-14">
          <div
            data-bento-header
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            <span className="text-[10px] font-medium tracking-[0.16em] text-zinc-300 uppercase">
              Neural Latent Architecture
            </span>
          </div>

          <h2
            data-bento-header
            className="bg-gradient-to-b from-white via-[#f4eeff] to-[#d4c4ff] bg-clip-text text-[32px] font-bold uppercase leading-[1.03] tracking-[-0.025em] text-transparent sm:text-[44px] lg:text-[52px]"
          >
            Engineered For
            <br />
            Unmatched Vision &amp;
            <br />
            Control
          </h2>

          <p
            data-bento-header
            className="mt-4 max-w-[460px] text-xs font-light leading-[1.6] text-zinc-400 sm:text-[13.5px]"
          >
            Explore the next generation of real-time latent diffusion,
            multi-node image synthesis, and studio-grade asset generation.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          data-bento-grid
          className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5"
        >
          {/* 1. Top-Left Wide Card (7 cols) */}
          <div
            data-bento-card
            className="group relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#0c0816] p-6 backdrop-blur-xl sm:min-h-[320px] sm:p-8 md:col-span-7"
          >
            <div data-bento-media className="absolute inset-0 will-change-transform">
              <Image
                src="/bento-wide.jpg"
                alt="Multi-node latent processing visual"
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover object-center opacity-55 transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-[#080510] via-[#120b24]/75 to-violet-950/40"
            />

            {/* Top bar */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-950/60 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-violet-200 uppercase backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                Latent V4.8 Engine
              </span>

              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-orange-400/30 bg-orange-500/10 text-orange-400 backdrop-blur-md">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
                </svg>
              </span>
            </div>

            {/* Bottom text */}
            <div className="relative z-10 mt-12">
              <h3 className="text-[26px] font-bold uppercase leading-[1.02] tracking-[-0.02em] text-white sm:text-[32px]">
                Top Latent
                <br />
                <span className="bg-gradient-to-r from-orange-400 via-pink-400 to-violet-300 bg-clip-text text-transparent">
                  Creative Pro
                </span>
              </h3>
              <p className="mt-2.5 max-w-[360px] text-xs font-light leading-relaxed text-zinc-400">
                Multi-node latent processing delivering sub-second 8K
                generative synthesis with lossless precision control.
              </p>
            </div>
          </div>

          {/* 2. Top-Right Card (5 cols) */}
          <div
            data-bento-card
            className="group relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#0a0812] p-6 backdrop-blur-xl sm:min-h-[320px] sm:p-7 md:col-span-5"
          >
            <div data-bento-media className="absolute inset-0 will-change-transform">
              <Image
                src="/bento-top-right.jpg"
                alt="Realtime spatial rendering stage"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover object-center opacity-80 grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/85"
            />

            {/* Top row */}
            <div className="relative z-10 flex items-start justify-between">
              <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-zinc-200 uppercase backdrop-blur-md">
                Cinematic Live
              </span>

              <div className="grid grid-cols-2 gap-0.5 rounded-full border border-white/20 bg-black/55 p-2 text-[9px] font-medium leading-none text-white/90 backdrop-blur-md">
                <span>2</span>
                <span>0</span>
                <span>2</span>
                <span>6</span>
              </div>
            </div>

            {/* Bottom glass status bar */}
            <div className="relative z-10 flex items-center justify-between rounded-2xl border border-white/[0.12] bg-black/65 px-4 py-3 backdrop-blur-md">
              <div>
                <p className="text-xs font-medium text-white">
                  Realtime Spatial Rendering
                </p>
                <p className="text-[10px] font-light text-zinc-400">
                  60 FPS Frame Emitter · Ultra Low Latency
                </p>
              </div>
              <span className="text-orange-400">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
                </svg>
              </span>
            </div>
          </div>

          {/* 3. Bottom-Left Tall Vertical Card (4 cols, spans 2 rows) */}
          <div
            data-bento-card
            className="group relative flex h-full min-h-[430px] flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#0a0714] p-6 backdrop-blur-xl sm:p-7 md:col-span-4 md:row-span-2 md:min-h-[480px]"
          >
            <div data-bento-media className="absolute inset-0 will-change-transform">
              <Image
                src="/bento-tall.jpg"
                alt="Cinematic generative character sculpture"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center opacity-90 transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/90"
            />

            {/* Top row */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-block h-6 w-6 rounded-full bg-gradient-to-tr from-orange-500 to-amber-400 ring-4 ring-orange-500/20" />
              <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[9px] font-medium tracking-[0.14em] text-zinc-200 uppercase backdrop-blur-md">
                Portrait Model V5
              </span>
            </div>

            {/* Bottom copy */}
            <div className="relative z-10">
              <p className="text-[10px] font-medium tracking-[0.14em] text-violet-300 uppercase">
                Hyper-Realistic Character
              </p>
              <h3 className="mt-1.5 text-xl font-bold uppercase leading-[1.08] tracking-[-0.01em] text-white sm:text-2xl">
                Cinematic
                <br />
                Generative Control
              </h3>
              <p className="mt-2.5 text-xs font-light leading-relaxed text-zinc-400">
                Precision lighting, subsurface scattering, and pixel-perfect
                mesh consistency across 150+ sequence frames.
              </p>
            </div>
          </div>

          {/* 4. Middle-Right Wide Horizontal Card (8 cols) */}
          <div
            data-bento-card
            className="relative flex h-full min-h-[225px] flex-col justify-between overflow-hidden rounded-[26px] border border-orange-400/20 bg-gradient-to-r from-[#2c1506]/90 via-[#1f0d16]/90 to-[#180b26]/95 p-6 backdrop-blur-xl sm:p-8 md:col-span-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-violet-500/15 blur-[90px]"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-[10px] font-medium tracking-[0.14em] text-orange-300/85 uppercase">
                  Creative Masterclass Program
                </p>
                <h3 className="text-xl font-bold uppercase leading-[1.12] tracking-[-0.01em] text-white sm:text-[26px]">
                  Neural Art Directors &amp; VFX
                  <br />
                  Synthesis
                </h3>
              </div>

              <a
                href="#models"
                aria-label="Explore Creative Masterclass Program"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-orange-600 transition-transform duration-200 hover:scale-105"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </a>
            </div>

            <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3 text-xs text-zinc-300">
              <span className="rounded-full border border-orange-400/25 bg-orange-500/10 px-3 py-1 text-[10px] font-medium tracking-[0.1em] text-orange-200 uppercase">
                Aug 29 — Sep 6, 2026
              </span>
              <span className="text-xs font-light text-zinc-400">
                · Global Online &amp; San Francisco Hub
              </span>
            </div>
          </div>

          {/* 5. Bottom-Center Credential Card (4 cols) */}
          <div
            data-bento-card
            className="relative flex h-full min-h-[225px] flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.1] bg-gradient-to-br from-[#0e0b18] via-[#0a0812] to-[#06050b] p-6 backdrop-blur-xl sm:p-7 md:col-span-4"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center opacity-15"
            >
              <p className="text-sm font-semibold tracking-[0.14em] text-violet-200 uppercase">
                Certificate of
                <br />
                AI Neural Mastery
              </p>
              <p className="mt-2 text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
                Dr. Elara Vance
              </p>
            </div>

            <div className="relative z-10 flex items-center gap-2">
              <svg className="h-3.5 w-3.5 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="5" />
                <path d="M9 13v8l3-2 3 2v-8" />
              </svg>
              <span className="text-[10px] font-medium tracking-[0.14em] text-zinc-300 uppercase">
                Verified Credential
              </span>
            </div>

            <div className="relative z-10 mt-auto">
              <h3 className="text-sm font-bold uppercase leading-snug text-white">
                Official AI Neural Mastery Certification
              </h3>
              <p className="mt-1.5 text-[11px] font-light text-zinc-400">
                Globally recognized accreditation for generative visual
                engineering.
              </p>
            </div>
          </div>

          {/* 6. Bottom-Right Stacked Pair (4 cols) */}
          <div
            data-bento-card
            className="flex h-full min-h-[225px] flex-col justify-between gap-4 md:col-span-4"
          >
            {/* Top mini-card */}
            <div className="flex flex-1 items-center gap-3.5 rounded-[26px] border border-white/[0.1] bg-[#0a0812] px-5 py-4 backdrop-blur-xl">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="8" />
                  <path d="M12 8v8M8 12h8" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-semibold tracking-[0.06em] text-white uppercase">
                  DreamFrame Lab
                </p>
                <p className="text-[11px] font-light text-zinc-400">
                  International AI Center
                </p>
              </div>
            </div>

            {/* Bottom mini-card */}
            <div className="flex items-center justify-center rounded-full border border-white/[0.1] bg-[#0a0812] px-6 py-4 backdrop-blur-xl">
              <span className="text-[11px] font-medium tracking-[0.16em] text-white/90 uppercase">
                San Francisco · Tokyo
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
