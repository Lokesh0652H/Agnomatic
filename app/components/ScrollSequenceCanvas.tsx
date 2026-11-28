"use client";

import { useEffect, useRef } from "react";

const TOTAL_FRAMES = 238;
const CONCURRENT_LOADS = 6;

function getFramePath(frameNumber: number): string {
  const padded = String(frameNumber).padStart(3, "0");
  return `/frames/ezgif-frame-${padded}.png`;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number
) {
  const imgWidth = img.naturalWidth;
  const imgHeight = img.naturalHeight;
  if (!imgWidth || !imgHeight || !width || !height) return;

  const scale = Math.max(width / imgWidth, height / imgHeight);
  const drawWidth = imgWidth * scale;
  const drawHeight = imgHeight * scale;
  const offsetX = (width - drawWidth) * 0.5;
  const offsetY = (height - drawHeight) * 0.5;

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

interface ScrollSequenceCanvasProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

export default function ScrollSequenceCanvas({
  containerRef,
}: ScrollSequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const targetFrameRef = useRef<number>(1);
  const currentFrameRef = useRef<number>(1);
  const lastDrawnFrameRef = useRef<number>(0);
  const needsRedrawRef = useRef<boolean>(true);
  const canvasSizeRef = useRef<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let isDisposed = false;
    let rafId = 0;
    let lastTimestamp = performance.now();

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let prefersReducedMotion = reducedMotionQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      needsRedrawRef.current = true;
    };
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    // Resize canvas with DPR support (capped at 2 for crisp retina + performance)
    const updateCanvasSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      canvasSizeRef.current = { width, height };
      needsRedrawRef.current = true;
    };

    updateCanvasSize();

    const resizeObserver = new ResizeObserver(() => {
      updateCanvasSize();
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Recalculate target frame from scroll container position
    const updateTargetFromScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollableDistance = container.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) {
        targetFrameRef.current = 1;
        return;
      }

      const progress = clamp(-rect.top / scrollableDistance, 0, 1);
      targetFrameRef.current = 1 + progress * (TOTAL_FRAMES - 1);
    };

    updateTargetFromScroll();
    window.addEventListener("scroll", updateTargetFromScroll, { passive: true });
    window.addEventListener("resize", updateTargetFromScroll, { passive: true });

    // Find exact frame or closest loaded frame to avoid flicker/blank frames
    const getBestAvailableFrame = (
      desiredIndex: number
    ): HTMLImageElement | null => {
      const exact = framesRef.current.get(desiredIndex);
      if (exact && exact.complete && exact.naturalWidth > 0) {
        return exact;
      }

      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = desiredIndex - offset;
        if (prev >= 1) {
          const img = framesRef.current.get(prev);
          if (img && img.complete && img.naturalWidth > 0) return img;
        }
        const next = desiredIndex + offset;
        if (next <= TOTAL_FRAMES) {
          const img = framesRef.current.get(next);
          if (img && img.complete && img.naturalWidth > 0) return img;
        }
      }
      return null;
    };

    // Progressive preloading: priority keyframes first, then sequential fill
    const priorityOrder: number[] = [];
    const seen = new Set<number>();
    const addFrame = (n: number) => {
      if (n >= 1 && n <= TOTAL_FRAMES && !seen.has(n)) {
        seen.add(n);
        priorityOrder.push(n);
      }
    };

    addFrame(1);
    for (let step = 16; step >= 2; step = Math.floor(step / 2)) {
      for (let i = 1; i <= TOTAL_FRAMES; i += step) {
        addFrame(i);
      }
    }
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      addFrame(i);
    }

    let queueCursor = 0;
    const loadNextBatch = () => {
      if (isDisposed || queueCursor >= priorityOrder.length) return;
      const frameIndex = priorityOrder[queueCursor++];
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (isDisposed) return;
        framesRef.current.set(frameIndex, img);
        // Redraw if this frame is near what we're currently displaying
        if (
          Math.abs(frameIndex - Math.round(currentFrameRef.current)) <= 2 ||
          lastDrawnFrameRef.current === 0
        ) {
          needsRedrawRef.current = true;
        }
        loadNextBatch();
      };
      img.onerror = () => {
        if (isDisposed) return;
        loadNextBatch();
      };
      img.src = getFramePath(frameIndex);
    };

    for (let c = 0; c < CONCURRENT_LOADS; c++) {
      loadNextBatch();
    }

    // Persistent requestAnimationFrame loop with frame-rate independent lerp
    const renderLoop = (now: number) => {
      if (isDisposed) return;

      const dt = Math.min((now - lastTimestamp) / 1000, 0.1);
      lastTimestamp = now;

      const target = targetFrameRef.current;
      if (prefersReducedMotion) {
        currentFrameRef.current = target;
      } else {
        const ease = 1 - Math.exp(-10 * dt);
        currentFrameRef.current += (target - currentFrameRef.current) * ease;
        if (Math.abs(target - currentFrameRef.current) < 0.01) {
          currentFrameRef.current = target;
        }
      }

      const desiredFrame = clamp(
        Math.round(currentFrameRef.current),
        1,
        TOTAL_FRAMES
      );

      if (
        desiredFrame !== lastDrawnFrameRef.current ||
        needsRedrawRef.current
      ) {
        const img = getBestAvailableFrame(desiredFrame);
        const { width, height } = canvasSizeRef.current;
        if (img && width > 0 && height > 0) {
          drawImageCover(ctx, img, width, height);
          lastDrawnFrameRef.current = desiredFrame;
          needsRedrawRef.current = false;
        }
      }

      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTargetFromScroll);
      window.removeEventListener("resize", updateTargetFromScroll);
      resizeObserver.disconnect();
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [containerRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#060504]"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full brightness-[1.08] saturate-[1.05]"
      />
      {/* Light, subtle edge vignette so the artwork stays bright and vibrant */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_45%,rgba(0,0,0,0.28)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/45 to-transparent" />
    </div>
  );
}
