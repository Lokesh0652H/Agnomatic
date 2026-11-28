<div align="center">

# DREAMFRAME (Agnomatic)

**Cinematic Scroll-Driven AI Image Synthesis & Interactive 3D Asset Studio**

*"Imagination is not the boundary. Frame by frame, it becomes reality."*

<p align="center">
  <img src="public/frames/ezgif-frame-001.png" alt="DreamFrame Fantasy Portal Hero" width="560" />
</p>

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.0-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.3.3-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=flat-square&logo=greensock&logoColor=black)](https://gsap.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Motion_UI-0055FF?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![React Three Fiber](https://img.shields.io/badge/React_Three_Fiber-3D_WebGL-000000?style=flat-square&logo=threedotjs&logoColor=white)](https://docs.pmnd.rs/react-three-fiber)

<p align="center">
  <a href="#section-02--overview">Overview</a> •
  <a href="#section-03--core-capabilities">Capabilities</a> •
  <a href="#section-04--experience-sections">Sections</a> •
  <a href="#section-05--system-architecture">Architecture</a> •
  <a href="#section-06--technology-stack">Tech Stack</a> •
  <a href="#section-07--project-structure">Structure</a> •
  <a href="#section-08--installation-and-setup">Quickstart</a> •
  <a href="#section-09--interactive-3d-controls">3D Controls</a> •
  <a href="#section-10--performance-and-engineering">Performance</a>
</p>

---

</div>

## SECTION 01 — PREMIUM PROJECT HEADER

**DreamFrame (Agnomatic)** is a cinematic, scroll-driven creative technology showcase built for AI image synthesis and interactive 3D asset inspection. It combines a 238-frame scroll-linked HTML5 canvas sequence with GSAP `ScrollTrigger` choreography, Framer Motion micro-interactions, an asymmetric dark editorial Bento Grid, and a real-time React Three Fiber WebGL 3D studio.

Designed around a seamless transition from a vibrant fantasy portal hero into a deep obsidian cosmic showcase and finally into a clean light-gray 3D studio workspace, DreamFrame delivers smooth, hardware-accelerated motion with full `prefers-reduced-motion` support.

---

## SECTION 02 — OVERVIEW

Creative AI platforms often suffer from static, disconnected landing pages that fail to communicate depth, motion, and real-time interactivity.

DreamFrame addresses this through four cohesive architectural pillars:

1. **Scroll-Linked Frame Interpolation**: A sticky `400vh` HTML5 `<canvas>` engine progressively preloads 238 high-resolution `.png` frames and interpolates between them using a persistent `requestAnimationFrame` loop with frame-rate-independent exponential lerp.
2. **Choreographed Scroll Transitions**: GSAP `ScrollTrigger` drives doorway portal scaling, editorial typography parallax, staggered Bento card depth reveals, and a continuous dark-to-light background transition (`#05030a` → `#eff0f4`) into the 3D studio.
3. **Real-Time WebGL 3D Inspection**: A dedicated React Three Fiber (`@react-three/fiber` + `@react-three/drei`) viewport renders a Meshopt-compressed `.glb` model with live PBR lighting, color swatch tinting, thermal motion modes, camera presets, and one-click `.glb` export.
4. **Accessibility & Responsiveness**: Every animation respects `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">` and `gsap.matchMedia()`, while layouts scale cleanly across desktop, tablet, and mobile viewports.

---

## SECTION 03 — CORE CAPABILITIES

| Pillar | Implementation | Key Files |
| :--- | :--- | :--- |
| **Scroll Sequence Canvas** | 238-frame progressive loader + DPR-aware `requestAnimationFrame` lerp | [`ScrollSequenceCanvas.tsx`](app/components/ScrollSequenceCanvas.tsx) |
| **Fantasy Portal Hero** | `400vh` sticky stage, GSAP doorway zoom, Framer Motion navbar & CTA | [`HeroSection.tsx`](app/components/HeroSection.tsx) |
| **Dual Counter-Scrolling Marquee** | Opposing `requestAnimationFrame` lanes, borderless monochrome-to-color hover | [`LogoMarqueeSection.tsx`](app/components/LogoMarqueeSection.tsx) |
| **Dark Editorial Bento Grid** | 12-column asymmetric layout, staggered GSAP reveals & media parallax | [`BentoGridSection.tsx`](app/components/BentoGridSection.tsx) |
| **Interactive 3D Studio** | React Three Fiber `<Canvas>`, `MeshoptDecoder`, live lighting & turntable | [`ModelCreatorSection.tsx`](app/components/ModelCreatorSection.tsx), [`R3FModelCanvas.tsx`](app/components/R3FModelCanvas.tsx) |
| **Minimal Cosmic Footer** | Framer Motion `whileInView` columns, newsletter join state & smooth scroll-top | [`FooterSection.tsx`](app/components/FooterSection.tsx) |

---

## SECTION 04 — EXPERIENCE SECTIONS

### 1. Fantasy Portal Hero
- **238-Frame Doorway Sequence**: Scroll progress (`0%` → `100%`) maps continuously to `ezgif-frame-001.png` through `ezgif-frame-238.png` with nearest-loaded-frame fallback to eliminate blank flickers.
- **Typography & Parallax**: Oversized `DREAMFRAME` wordmark (`90vw`) and editorial split columns subtly lift, scale, and blur as the camera approaches the portal threshold.

### 2. Infinite Logo Carousel
- **Two Opposing Lanes**: First lane glides **left → right** (`40 px/s`); second lane glides **right → left** (`36 px/s`) with edge-fade masking.
- **Monochrome-to-Color Hover**: Partner marks sit borderless in monochrome by default and transition to their brand accent colors on hover.

### 3. Dark Editorial Bento Grid
- **Asymmetric 6-Card Grid**: Features `Top Latent Creative Pro`, `Realtime Spatial Rendering`, `Cinematic Generative Control`, `Neural Art Directors & VFX Synthesis`, `Official AI Neural Mastery Certification`, and `DreamFrame Lab / San Francisco · Tokyo`.
- **Staggered Depth**: GSAP `ScrollTrigger` animates cards with controlled scale/depth and subtle vertical image parallax.

### 4. Interactive 3D Model Creator
- **Dark-to-Light Scrub**: Smoothly transitions from `#05030a` to `#eff0f4` as you enter the workspace.
- **Live React Three Fiber Scene**: Renders `tripo_texture_28f8e84f-243d-4518-a66d-3f5c64fc03bb_meshopt.glb` with procedural `<Environment>` lightformers, `<ContactShadows>`, and damped `<OrbitControls>`.

### 5. Minimal Black Footer
- **Editorial Navigation & Newsletter**: Clean 4-column layout with interactive early-access signup and smooth `Back to top ↑` action.

---

## SECTION 05 — SYSTEM ARCHITECTURE

```mermaid
flowchart TD
  Page["app/page.tsx (MotionProvider)"] --> Hero["HeroSection (400vh Sticky + GSAP)"]
  Hero --> Canvas["ScrollSequenceCanvas (238 PNGs + Lerp rAF)"]
  Page --> Marquee["LogoMarqueeSection (Dual rAF Lanes)"]
  Page --> Bento["BentoGridSection (GSAP Stagger + Parallax)"]
  Page --> Creator["ModelCreatorSection (Dark-to-Light Scrub)"]
  Creator --> R3F["R3FModelCanvas (WebGL + MeshoptDecoder)"]
  Page --> Footer["FooterSection (Framer Motion)"]
```

---

## SECTION 06 — TECHNOLOGY STACK

- **Framework**: Next.js `16.4.6` (App Router, Turbopack, Cache Components)
- **UI Library**: React `19.3.0`, TypeScript `5`
- **Styling**: Tailwind CSS `v4.3.3`, `Inter` & `Geist_Mono` via `next/font/google`
- **Scroll & Motion**: `gsap` (`ScrollTrigger`), `framer-motion`
- **3D & WebGL**: `three`, `@react-three/fiber`, `@react-three/drei`, `meshoptimizer`

---

## SECTION 07 — PROJECT STRUCTURE

```text
agnomatic/
├── app/
│   ├── components/
│   │   ├── BentoGridSection.tsx       # Asymmetric dark editorial bento grid
│   │   ├── FooterSection.tsx          # Minimal black footer with newsletter
│   │   ├── HeroSection.tsx            # 400vh sticky hero + GSAP/Framer Motion
│   │   ├── LogoMarqueeSection.tsx     # Dual opposing rAF logo marquee
│   │   ├── ModelCreatorSection.tsx    # 3D studio controls & dark-to-light scrub
│   │   ├── MotionProvider.tsx         # Global MotionConfig (reducedMotion="user")
│   │   ├── R3FModelCanvas.tsx         # React Three Fiber + Meshopt GLB renderer
│   │   ├── ScrollReveal.tsx           # Reusable IntersectionObserver & parallax hooks
│   │   └── ScrollSequenceCanvas.tsx   # 238-frame progressive HTML5 canvas player
│   ├── globals.css                    # Tailwind v4 theme & marquee keyframes
│   ├── layout.tsx                     # Root layout, fonts & metadata
│   └── page.tsx                       # Main DreamFrame landing experience
├── public/
│   ├── 3D-Model/                      # Meshopt-compressed .glb 3D asset
│   ├── frames/                        # 238 doorway sequence PNG frames
│   ├── bento-tall.jpg                 # Bento grid vertical artwork
│   ├── bento-top-right.jpg            # Bento grid stage artwork
│   ├── bento-wide.jpg                 # Bento grid wide artwork
│   └── hero-visual.jpg                # Hero visual asset
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## SECTION 08 — INSTALLATION AND SETUP

1. **Clone the repository**
   ```bash
   git clone https://github.com/Lokesh0652H/Agnomatic.git
   cd Agnomatic
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Lint & production build**
   ```bash
   npm run lint
   npm run build
   npm run start
   ```

---

## SECTION 09 — INTERACTIVE 3D CONTROLS

Every control inside **ModelCreatorSection** directly updates the live React Three Fiber scene:

- **Customizable Ambience (`PBR LIGHT`)**: Click the `70% Lumen` dial or any of the 4 color swatches (**Amber**, **Pink**, **Orange**, **Slate**) to change directional/point light colors, environment lightformers, material tinting, and gauge arc color.
- **Set Temperature (`THERMAL V2`)**: Switch between **Cool** (`18°C`, icy-blue rim light & calm glide), **Wind** (`24°C`, floating breeze-sway animation), and **Denoise** (`32°C`, crisp high-contrast `envMapIntensity` & sharpened contact shadows).
- **Search, Export & Reset**: Filter presets in real time, download the `.glb` asset with one click, or click the `DF` avatar to reset the orbit camera.
- **3D Models | Textures & Turntable**: Switch presets, jump between 4 camera angles via the pagination dots, step prev/next, nudge orbit `±45°`, or toggle `auto-rotate`.

---

## SECTION 10 — PERFORMANCE AND ENGINEERING

- **Progressive Frame Loading**: Keyframe-first priority queue (`step = 16 → 8 → 4 → 2 → 1`) with 6-way concurrent image decoding ensures immediate scroll responsiveness without waiting for all 238 frames.
- **Retina & Zero-CLS Rendering**: Canvas backing dimensions scale cleanly with `Math.min(window.devicePixelRatio, 2)` and `ResizeObserver` without layout shifts.
- **Offline Studio Lighting**: `<R3FModelCanvas>` uses procedural `<Lightformer>` geometry inside `<Environment>` rather than external HDRI network fetches.
- **Clean Prerendering**: Verified against Next.js `16.4.6` Turbopack production builds (`cacheComponents: true`) with zero ESLint or TypeScript errors.

---

<div align="center">
  <sub>DreamFrame (Agnomatic) © 2026 · Built with Next.js, GSAP, Framer Motion & React Three Fiber.</sub>
</div>
