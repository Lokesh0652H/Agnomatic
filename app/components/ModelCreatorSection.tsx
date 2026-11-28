"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const R3FModelCanvas = dynamic(() => import("./R3FModelCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[460px] w-full items-center justify-center sm:h-[520px]">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-300 border-t-violet-500" />
    </div>
  ),
});

interface PresetItem {
  id: string;
  title: string;
  meta: string;
  badge: string;
  gradient: string;
  yawDeg: number;
  exposureBoost: number;
}

const MODEL_PRESETS: PresetItem[] = [
  {
    id: "360-bio-pod",
    title: "360 Bio Pod",
    meta: "48k Poly · PBR",
    badge: "360",
    gradient: "from-zinc-800 to-neutral-950",
    yawDeg: 0,
    exposureBoost: 1.0,
  },
  {
    id: "wild-robot",
    title: "The Wild Robot",
    meta: "120k Poly · Rigged",
    badge: "WR",
    gradient: "from-slate-600 to-slate-900",
    yawDeg: 45,
    exposureBoost: 1.08,
  },
  {
    id: "aether-drone",
    title: "Aether Drone V4",
    meta: "86k Poly · SubD",
    badge: "AD",
    gradient: "from-sky-600 to-indigo-900",
    yawDeg: -45,
    exposureBoost: 1.04,
  },
  {
    id: "cyber-visor",
    title: "Cyber Visor X-1",
    meta: "64k Poly · Glass",
    badge: "CV",
    gradient: "from-violet-600 to-slate-950",
    yawDeg: 120,
    exposureBoost: 1.12,
  },
  {
    id: "quantum-maglev",
    title: "Quantum Maglev",
    meta: "95k Poly · Quad",
    badge: "QM",
    gradient: "from-amber-700 to-stone-950",
    yawDeg: 210,
    exposureBoost: 0.96,
  },
];

const TEXTURE_PRESETS: PresetItem[] = [
  {
    id: "pbr-ceramic",
    title: "Ceramic Gloss",
    meta: "4K PBR · Coat",
    badge: "CG",
    gradient: "from-zinc-300 to-slate-500",
    yawDeg: 25,
    exposureBoost: 1.15,
  },
  {
    id: "brushed-alloy",
    title: "Brushed Alloy",
    meta: "4K PBR · Metal",
    badge: "BA",
    gradient: "from-slate-500 to-zinc-800",
    yawDeg: -60,
    exposureBoost: 0.95,
  },
  {
    id: "obsidian-shell",
    title: "Obsidian Shell",
    meta: "8K PBR · Normal",
    badge: "OS",
    gradient: "from-neutral-700 to-black",
    yawDeg: 150,
    exposureBoost: 0.85,
  },
  {
    id: "iridescent-film",
    title: "Iridescent Film",
    meta: "4K PBR · Thin",
    badge: "IF",
    gradient: "from-fuchsia-500 to-violet-700",
    yawDeg: -120,
    exposureBoost: 1.1,
  },
  {
    id: "frosted-acrylic",
    title: "Frosted Acrylic",
    meta: "4K PBR · Alpha",
    badge: "FA",
    gradient: "from-sky-400 to-indigo-600",
    yawDeg: 80,
    exposureBoost: 1.05,
  },
];

const AMBIENCE_SWATCHES = [
  {
    id: "amber",
    value: 70,
    bg: "bg-amber-500",
    border: "border-amber-500",
    dot: "bg-amber-500",
    stroke: "#f59e0b",
    lightColor: "#fbbf24",
    glow: "bg-amber-400/35",
  },
  {
    id: "pink",
    value: 85,
    bg: "bg-pink-500",
    border: "border-pink-500",
    dot: "bg-pink-500",
    stroke: "#ec4899",
    lightColor: "#f472b6",
    glow: "bg-pink-400/35",
  },
  {
    id: "orange",
    value: 95,
    bg: "bg-orange-500",
    border: "border-orange-500",
    dot: "bg-orange-500",
    stroke: "#ea580c",
    lightColor: "#fb923c",
    glow: "bg-orange-400/35",
  },
  {
    id: "slate",
    value: 50,
    bg: "bg-slate-600",
    border: "border-slate-600",
    dot: "bg-slate-600",
    stroke: "#475569",
    lightColor: "#93c5fd",
    glow: "bg-slate-400/35",
  },
] as const;

const THERMAL_CONFIG = {
  cool: {
    temp: "18°C",
    label: "Cooling",
    r3fSpeed: 0.9,
    dot: "bg-sky-500",
    shadow: 0.85,
  },
  wind: {
    temp: "24°C",
    label: "Sampling",
    r3fSpeed: 1.8,
    dot: "bg-rose-500",
    shadow: 1.0,
  },
  denoise: {
    temp: "32°C",
    label: "Refining",
    r3fSpeed: 3.0,
    dot: "bg-violet-500",
    shadow: 1.25,
  },
} as const;

const CAMERA_ANGLES = [0, 90, 180, 270];

const WAVEFORM_BARS = [
  24, 42, 65, 38, 82, 54, 92, 46, 74, 34, 88, 60, 40, 76, 52, 95, 44, 68, 30,
  58, 84, 48, 36,
];

export default function ModelCreatorSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [ambience, setAmbience] = useState(70);
  const [selectedSwatchId, setSelectedSwatchId] =
    useState<(typeof AMBIENCE_SWATCHES)[number]["id"]>("amber");
  const [thermalMode, setThermalMode] = useState<"cool" | "wind" | "denoise">(
    "wind"
  );
  const [activeTab, setActiveTab] = useState<"models" | "textures">("models");
  const [selectedId, setSelectedId] = useState<string>(MODEL_PRESETS[0].id);
  const [autoRotate, setAutoRotate] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activePageDot, setActivePageDot] = useState(0);
  const [targetYawDeg, setTargetYawDeg] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);
  const [exported, setExported] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Smooth dark-to-light background transition from Section 2 (#05030a) -> Section 3 (#eff0f4)
        gsap.fromTo(
          section,
          { backgroundColor: "#05030a" },
          {
            backgroundColor: "#eff0f4",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              end: "top 25%",
              scrub: 0.6,
            },
          }
        );

        // Staggered panel entrance
        gsap.from("[data-creator-panel]", {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 68%",
            toggleActions: "play none none reverse",
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const activeList = activeTab === "models" ? MODEL_PRESETS : TEXTURE_PRESETS;
  const filteredList = activeList.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );
  const currentIndex = Math.max(
    0,
    activeList.findIndex((item) => item.id === selectedId)
  );
  const activeItem = activeList[currentIndex] ?? activeList[0];

  const activeSwatch =
    AMBIENCE_SWATCHES.find((s) => s.id === selectedSwatchId) ??
    AMBIENCE_SWATCHES[0];
  const thermal = THERMAL_CONFIG[thermalMode];

  // Dynamic SVG arc math for Customizable Ambience gauge
  const cx = 90;
  const cy = 78;
  const r = 62;
  const startAngleDeg = 155;
  const totalSweepDeg = 230;
  const progressRatio = Math.min(Math.max(ambience / 100, 0), 1);
  const currentAngleDeg = startAngleDeg + totalSweepDeg * progressRatio;

  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const startX = cx + r * Math.cos(toRad(startAngleDeg));
  const startY = cy + r * Math.sin(toRad(startAngleDeg));
  const endTrackX = cx + r * Math.cos(toRad(startAngleDeg + totalSweepDeg));
  const endTrackY = cy + r * Math.sin(toRad(startAngleDeg + totalSweepDeg));
  const handleX = cx + r * Math.cos(toRad(currentAngleDeg));
  const handleY = cy + r * Math.sin(toRad(currentAngleDeg));
  const activeLargeArc = totalSweepDeg * progressRatio > 180 ? 1 : 0;

  const handleSelectItem = (item: PresetItem) => {
    setSelectedId(item.id);
    setTargetYawDeg(item.yawDeg);
  };

  const handleStepItem = (delta: number) => {
    const nextIdx =
      (currentIndex + delta + activeList.length) % activeList.length;
    handleSelectItem(activeList[nextIdx]);
  };

  const handleNudgeOrbit = (deltaDeg: number) => {
    setTargetYawDeg((prev) => prev + deltaDeg);
  };

  const handleExportGlb = () => {
    const link = document.createElement("a");
    link.href =
      "/3D-Model/tripo_texture_28f8e84f-243d-4518-a66d-3f5c64fc03bb_meshopt.glb";
    link.download = `${activeItem.id}.glb`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setExported(true);
    window.setTimeout(() => setExported(false), 1800);
  };

  const handleResetView = () => {
    setTargetYawDeg(0);
    setActivePageDot(0);
    setResetSignal((prev) => prev + 1);
    setAutoRotate(true);
  };

  return (
    <section
      ref={sectionRef}
      id="models"
      aria-label="3D Model Creator"
      className="relative w-full overflow-hidden bg-[#eff0f4] px-4 py-16 text-slate-900 sm:px-8 sm:py-24 lg:px-10"
    >
      {/* Subtle pastel ambient backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-[360px] w-[360px] rounded-full bg-pink-200/35 blur-[130px]" />
        <div className="absolute right-0 top-1/4 h-[380px] w-[380px] rounded-full bg-violet-200/30 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-[320px] w-[420px] rounded-full bg-sky-200/25 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* LEFT COLUMN (3 cols) */}
        <div
          data-creator-panel
          className="flex flex-col gap-4 lg:col-span-3 lg:gap-5"
        >
          {/* Top-Left Card: Customizable Ambience */}
          <div className="flex flex-1 flex-col items-center justify-between rounded-[26px] border border-white bg-white/90 p-5 shadow-[0_12px_36px_rgba(15,23,42,0.05)] backdrop-blur-xl">
            <div className="flex w-full items-center justify-between">
              <p className="text-[13px] font-semibold text-slate-800">
                Customizable Ambience
              </p>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[8px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
                PBR LIGHT
              </span>
            </div>

            {/* Dynamic Semi-circular arc gauge */}
            <div className="relative my-3 flex h-32 w-44 items-center justify-center">
              <svg
                className="h-full w-full"
                viewBox="0 0 180 120"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d={`M ${startX.toFixed(1)} ${startY.toFixed(1)} A ${r} ${r} 0 1 1 ${endTrackX.toFixed(1)} ${endTrackY.toFixed(1)}`}
                  stroke="#e5e7eb"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${startX.toFixed(1)} ${startY.toFixed(1)} A ${r} ${r} 0 ${activeLargeArc} 1 ${handleX.toFixed(1)} ${handleY.toFixed(1)}`}
                  stroke={activeSwatch.stroke}
                  strokeOpacity="0.45"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <circle
                  cx={handleX}
                  cy={handleY}
                  r="6"
                  fill="#ffffff"
                  stroke={activeSwatch.stroke}
                  strokeWidth="3"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center pt-5">
                <button
                  type="button"
                  onClick={() =>
                    setAmbience((prev) => (prev >= 95 ? 50 : prev + 15))
                  }
                  title="Click to adjust luminance"
                  className="flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-full bg-white shadow-[0_6px_20px_rgba(15,23,42,0.08)] transition-transform hover:scale-105"
                >
                  <span className="text-lg font-bold leading-none text-slate-900">
                    {ambience}%
                  </span>
                  <span className="mt-1 text-[7px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                    Lumen
                  </span>
                </button>
              </div>
            </div>

            {/* 4 Color swatches */}
            <div className="flex items-center gap-3">
              {AMBIENCE_SWATCHES.map((swatch) => {
                const active = selectedSwatchId === swatch.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    aria-label={`Set ${swatch.id} ambience`}
                    onClick={() => {
                      setSelectedSwatchId(swatch.id);
                      setAmbience(swatch.value);
                    }}
                    className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-transform ${
                      active
                        ? `scale-110 border-2 ${swatch.border} bg-white p-0.5`
                        : `${swatch.bg} hover:scale-105`
                    }`}
                  >
                    {active && (
                      <span
                        className={`h-2 w-2 rounded-full ${swatch.dot}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-3 text-[8px] font-medium tracking-[0.14em] text-slate-400 uppercase">
              Diffuse · Ray Trace · Ambience
            </p>
          </div>

          {/* Bottom-Left Card: Set Temperature */}
          <div className="flex flex-1 flex-col items-center justify-between rounded-[26px] border border-white bg-white/90 p-5 shadow-[0_12px_36px_rgba(15,23,42,0.05)] backdrop-blur-xl">
            <div className="flex w-full items-center justify-between">
              <p className="text-[13px] font-semibold text-slate-800">
                Set Temperature
              </p>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[8px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
                THERMAL V2
              </span>
            </div>

            {/* Circular dial */}
            <button
              type="button"
              onClick={() =>
                setThermalMode((prev) =>
                  prev === "cool"
                    ? "wind"
                    : prev === "wind"
                    ? "denoise"
                    : "cool"
                )
              }
              title="Click to cycle sampling mode"
              className="relative my-3 flex h-32 w-32 cursor-pointer items-center justify-center rounded-full border border-slate-100 bg-slate-50/70 shadow-inner transition-transform hover:scale-[1.03]"
            >
              <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border border-dashed border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.07)]">
                <span className="text-[8px] tracking-widest text-slate-300">
                  •••
                </span>
                <span className="mt-0.5 text-xl font-bold leading-none text-slate-900">
                  {thermal.temp}
                </span>
                <span className="mt-1 text-[7px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                  {thermal.label}
                </span>
              </div>
              <span
                className={`absolute bottom-4 right-3 h-2.5 w-2.5 rounded-full ${thermal.dot} ring-4 ring-white transition-colors`}
              />
            </button>

            {/* 3 bottom mode buttons */}
            <div className="grid w-full grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setThermalMode("cool")}
                className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border py-2.5 text-[9px] font-semibold tracking-wider uppercase transition-all ${
                  thermalMode === "cool"
                    ? "border-violet-600 bg-violet-600 text-white shadow-[0_8px_20px_rgba(124,58,237,0.3)]"
                    : "border-slate-100 bg-slate-50 text-slate-500 hover:bg-slate-100"
                }`}
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
                </svg>
                <span>Cool</span>
              </button>

              <button
                type="button"
                onClick={() => setThermalMode("wind")}
                className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border py-2.5 text-[9px] font-semibold tracking-wider uppercase transition-all ${
                  thermalMode === "wind"
                    ? "border-violet-600 bg-violet-600 text-white shadow-[0_8px_20px_rgba(124,58,237,0.35)]"
                    : "border-slate-100 bg-slate-50 text-slate-500 hover:bg-slate-100"
                }`}
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M3 8h13a2.5 2.5 0 1 0-2.5-2.5M3 12h16a2.5 2.5 0 1 1-2.5 2.5M3 16h9a2 2 0 1 1-2 2" />
                </svg>
                <span>Wind</span>
              </button>

              <button
                type="button"
                onClick={() => setThermalMode("denoise")}
                className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border py-2.5 text-[9px] font-semibold tracking-wider uppercase transition-all ${
                  thermalMode === "denoise"
                    ? "border-violet-600 bg-violet-600 text-white shadow-[0_8px_20px_rgba(124,58,237,0.3)]"
                    : "border-slate-100 bg-slate-50 text-slate-500 hover:bg-slate-100"
                }`}
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
                </svg>
                <span>Denoise</span>
              </button>
            </div>
          </div>
        </div>

        {/* CENTER COLUMN (6 cols): Open space with interactive React Three Fiber 3D GLB model */}
        <motion.div
          data-creator-panel
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex min-h-[460px] items-center justify-center lg:col-span-6 lg:min-h-[540px]"
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute h-72 w-72 rounded-full blur-[90px] transition-colors duration-500 ${activeSwatch.glow}`}
          />
          <R3FModelCanvas
            ambience={ambience * activeItem.exposureBoost}
            tintColor={activeSwatch.lightColor}
            thermalMode={thermalMode}
            autoRotate={autoRotate}
            rotationSpeed={thermal.r3fSpeed}
            shadowIntensity={thermal.shadow}
            targetYawDeg={targetYawDeg}
            resetSignal={resetSignal}
          />
        </motion.div>

        {/* RIGHT COLUMN (3 cols) */}
        <div
          data-creator-panel
          className="flex flex-col gap-4 lg:col-span-3 lg:gap-5"
        >
          {/* Top Search & Profile Row */}
          <div className="flex items-center gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-full border border-white bg-white/90 px-4 py-2.5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 3D models..."
                aria-label="Search 3D models"
                className="w-full bg-transparent text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="cursor-pointer text-xs text-slate-400 hover:text-slate-700"
                >
                  ✕
                </button>
              ) : (
                <svg
                  className="h-3.5 w-3.5 shrink-0 text-slate-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              )}
            </div>

            <button
              type="button"
              onClick={handleExportGlb}
              title={exported ? "Downloaded GLB!" : "Download GLB model"}
              aria-label="Download 3D GLB Model"
              className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all ${
                exported
                  ? "border-emerald-400 bg-emerald-500 text-white"
                  : "border-white bg-white/90 text-slate-600 hover:text-slate-900"
              }`}
            >
              {exported ? (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
                  <path d="M12 12v9M12 12l8-4.5M12 12 4 7.5" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={handleResetView}
              title="Reset 3D camera view"
              aria-label="Reset 3D camera view"
              className="relative flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-to-tr from-slate-700 to-slate-900 text-[10px] font-semibold text-white shadow-sm transition-transform hover:scale-105"
            >
              DF
              <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400" />
            </button>
          </div>

          {/* Middle Card: 3D Models | Textures */}
          <div className="flex flex-1 flex-col justify-between rounded-[26px] border border-white bg-white/90 p-4 shadow-[0_12px_36px_rgba(15,23,42,0.05)] backdrop-blur-xl">
            <div>
              <div className="mb-3.5 flex items-center justify-center gap-4 border-b border-slate-100 pb-2.5 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("models");
                    handleSelectItem(MODEL_PRESETS[0]);
                  }}
                  className={`flex cursor-pointer items-center gap-1.5 font-semibold transition-colors ${
                    activeTab === "models"
                      ? "text-slate-900"
                      : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  <span>3D Models</span>
                </button>
                <span className="h-3 w-px bg-slate-200" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("textures");
                    handleSelectItem(TEXTURE_PRESETS[0]);
                  }}
                  className={`flex cursor-pointer items-center gap-1.5 font-semibold transition-colors ${
                    activeTab === "textures"
                      ? "text-slate-900"
                      : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  <span>Textures</span>
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {filteredList.length === 0 ? (
                  <p className="py-6 text-center text-xs text-slate-400">
                    No matching presets
                  </p>
                ) : (
                  filteredList.map((item) => {
                    const isSelected = item.id === selectedId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectItem(item)}
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2 text-left transition-all ${
                          isSelected
                            ? "bg-white shadow-[0_6px_20px_rgba(15,23,42,0.07)] ring-1 ring-slate-100"
                            : "hover:bg-slate-50"
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr ${item.gradient} text-[9px] font-bold text-white`}
                        >
                          {item.badge}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11px] font-semibold text-slate-800">
                            {item.title}
                          </p>
                          <p className="truncate text-[9px] text-slate-400">
                            {item.meta}
                          </p>
                        </div>
                        {isSelected && (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Interactive Pagination dots */}
            <div className="mt-3 flex items-center justify-center gap-1.5">
              {CAMERA_ANGLES.map((angle, idx) => (
                <button
                  key={angle}
                  type="button"
                  aria-label={`Camera angle ${idx + 1}`}
                  onClick={() => {
                    setActivePageDot(idx);
                    setTargetYawDeg(angle);
                  }}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    activePageDot === idx
                      ? "w-4 bg-slate-800"
                      : "w-1.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Bottom Card: Waveform & Playback Controls */}
          <div className="flex flex-col items-center justify-between rounded-[26px] border border-white bg-white/90 px-5 py-4 text-center shadow-[0_12px_36px_rgba(15,23,42,0.05)] backdrop-blur-xl">
            <p className="text-xs font-semibold text-slate-800">
              {activeItem.title}
            </p>

            {/* Waveform bars */}
            <div className="my-3 flex h-6 w-full items-center justify-center gap-1">
              {WAVEFORM_BARS.map((height, i) => (
                <span
                  key={i}
                  style={{ height: `${height}%` }}
                  className={`w-1 rounded-full transition-opacity ${
                    i < 13 ? "bg-amber-600/80" : "bg-rose-400/60"
                  } ${autoRotate ? "opacity-100" : "opacity-50"}`}
                />
              ))}
            </div>

            {/* Playback controls */}
            <div className="flex items-center justify-center gap-4 text-slate-500">
              <button
                type="button"
                onClick={() => handleStepItem(-1)}
                aria-label="Previous model"
                className="cursor-pointer transition-colors hover:text-slate-900"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => handleNudgeOrbit(-45)}
                aria-label="Rotate left 45 degrees"
                className="cursor-pointer transition-colors hover:text-slate-900"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                aria-label={autoRotate ? "Pause orbit" : "Play orbit"}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-900 text-white shadow-md transition-transform hover:scale-105"
              >
                {autoRotate ? (
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 5h3v14H7zm7 0h3v14h-3z" />
                  </svg>
                ) : (
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleNudgeOrbit(45)}
                aria-label="Rotate right 45 degrees"
                className="cursor-pointer transition-colors hover:text-slate-900"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
                  <path d="M21 3v5h-5" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => handleStepItem(1)}
                aria-label="Next model"
                className="cursor-pointer transition-colors hover:text-slate-900"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 6h2v12h-2zm-1.5 6L6 6v12z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
