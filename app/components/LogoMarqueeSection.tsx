"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface LogoCard {
  name: string;
  subtitle: string;
  hoverColor: string;
  shape:
    | "firefly"
    | "bolt"
    | "cube"
    | "spark"
    | "hex"
    | "layers"
    | "figma"
    | "shield"
    | "compass"
    | "nodes"
    | "globe"
    | "eye";
}

const TOP_ROW_LOGOS: LogoCard[] = [
  { name: "Adobe Firefly", subtitle: "Creative Suite", hoverColor: "group-hover:text-rose-400", shape: "firefly" },
  { name: "Runway ML", subtitle: "Video Synthesis", hoverColor: "group-hover:text-amber-400", shape: "bolt" },
  { name: "OpenAI Lab", subtitle: "Neural Models", hoverColor: "group-hover:text-violet-400", shape: "cube" },
  { name: "Midjourney", subtitle: "Generative Art", hoverColor: "group-hover:text-orange-400", shape: "spark" },
  { name: "NVIDIA Omniverse", subtitle: "Spatial AI", hoverColor: "group-hover:text-emerald-400", shape: "hex" },
  { name: "Unreal Engine 5", subtitle: "Realtime 3D", hoverColor: "group-hover:text-sky-400", shape: "layers" },
];

const BOTTOM_ROW_LOGOS: LogoCard[] = [
  { name: "Figma Studio", subtitle: "Design Systems", hoverColor: "group-hover:text-teal-400", shape: "figma" },
  { name: "Vercel Enterprise", subtitle: "Edge Cloud", hoverColor: "group-hover:text-violet-400", shape: "shield" },
  { name: "Lumina Nexus", subtitle: "Neural Render", hoverColor: "group-hover:text-amber-400", shape: "compass" },
  { name: "Stability AI", subtitle: "Open Latent", hoverColor: "group-hover:text-indigo-400", shape: "nodes" },
  { name: "Sony Creative Labs", subtitle: "Cinema Visuals", hoverColor: "group-hover:text-sky-400", shape: "globe" },
  { name: "Synthesia AI", subtitle: "Avatar Engine", hoverColor: "group-hover:text-pink-400", shape: "eye" },
];

function CardIcon({ shape }: { shape: LogoCard["shape"] }) {
  switch (shape) {
    case "firefly":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M12 3c2.5 3.2 5 5.4 5 9a5 5 0 1 1-10 0c0-3.6 2.5-5.8 5-9Z" />
        </svg>
      );
    case "bolt":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
        </svg>
      );
    case "cube":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
        </svg>
      );
    case "spark":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        </svg>
      );
    case "hex":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M12 3 4.5 7.5v9L12 21l7.5-4.5v-9L12 3Z" />
        </svg>
      );
    case "layers":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3 3 8l9 5 9-5-9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" />
        </svg>
      );
    case "figma":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="8" r="2.5" />
          <circle cx="9.5" cy="14" r="2.5" />
          <circle cx="14.5" cy="14" r="2.5" />
        </svg>
      );
    case "shield":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M12 3 4.5 6.5V12c0 4.5 3.2 8 7.5 9 4.3-1 7.5-4.5 7.5-9V6.5L12 3Z" />
        </svg>
      );
    case "compass":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="8.5" />
          <path d="m14.8 9.2-1.8 4.6-4.6 1.8 1.8-4.6 4.6-1.8Z" />
        </svg>
      );
    case "nodes":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="2.5" />
          <path d="M12 4v5.5M12 14.5V20M4 12h5.5M14.5 12H20" />
        </svg>
      );
    case "globe":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.5 12h17M12 3.5a12 12 0 0 1 0 17M12 3.5a12 12 0 0 0 0 17" />
        </svg>
      );
    case "eye":
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );
  }
}

function MarqueeTrack({
  items,
  direction,
  speedPxPerSec = 42,
}: {
  items: LogoCard[];
  direction: "left-to-right" | "right-to-left";
  speedPxPerSec?: number;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!track || !firstSet) return;

    let rafId = 0;
    let lastTime = performance.now();
    let distance = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const setWidth = firstSet.offsetWidth;
      if (setWidth > 0) {
        distance = (distance + speedPxPerSec * dt) % setWidth;
        const x =
          direction === "left-to-right" ? distance - setWidth : -distance;
        track.style.transform = `translate3d(${x}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [direction, speedPxPerSec]);

  const renderSet = (
    keyPrefix: string,
    hidden: boolean,
    ref?: React.RefObject<HTMLDivElement | null>
  ) => (
    <div
      ref={ref}
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
    >
      {items.map((item) => (
        <div
          key={`${keyPrefix}-${item.name}`}
          className="group flex shrink-0 cursor-default items-center gap-3 py-2"
        >
          <span
            className={`text-zinc-500 transition-colors duration-300 ${item.hoverColor}`}
          >
            <CardIcon shape={item.shape} />
          </span>
          <div className="min-w-0">
            <p className="whitespace-nowrap text-xs font-medium leading-tight text-zinc-400 transition-colors duration-300 group-hover:text-white sm:text-[13px]">
              {item.name}
            </p>
            <p className="whitespace-nowrap text-[10px] font-light leading-tight text-zinc-600 transition-colors duration-300 group-hover:text-zinc-400">
              {item.subtitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        ref={trackRef}
        className="flex w-max will-change-transform"
      >
        {renderSet("a", false, firstSetRef)}
        {renderSet("b", true)}
        {renderSet("c", true)}
      </div>
    </div>
  );
}

export default function LogoMarqueeSection() {
  return (
    <section
      aria-label="Enterprise Neural Network Partners"
      className="relative w-full overflow-hidden bg-gradient-to-b from-black via-[#06030d] to-[#05030a] py-20 sm:py-28"
    >
      {/* Subtle cosmic purple/pink ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[260px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/12 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1520px] px-4 sm:px-8">
        <div className="mb-10 flex flex-col items-center text-center sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-950/30 px-3.5 py-1 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              <span className="text-[10px] font-medium tracking-[0.16em] text-violet-200/90 uppercase">
                Enterprise Neural Network
              </span>
            </div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] font-normal tracking-[0.2em] text-zinc-400 uppercase sm:text-xs"
          >
            Powering Next-Gen Creative Studios &amp; Global AI Labs
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-5 sm:gap-7"
        >
          {/* First lane: moves left -> right */}
          <MarqueeTrack
            items={TOP_ROW_LOGOS}
            direction="left-to-right"
            speedPxPerSec={40}
          />

          {/* Second lane: moves right -> left */}
          <MarqueeTrack
            items={BOTTOM_ROW_LOGOS}
            direction="right-to-left"
            speedPxPerSec={36}
          />
        </motion.div>
      </div>
    </section>
  );
}
