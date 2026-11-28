"use client";

import React, { useEffect, useRef, useState } from "react";

type RevealVariant =
  | "blur-up"
  | "scale-depth"
  | "slide-left"
  | "slide-right"
  | "zoom-in";

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
}

const HIDDEN_STYLES: Record<RevealVariant, string> = {
  "blur-up": "opacity-0 translate-y-7 scale-[0.98] blur-[10px]",
  "scale-depth":
    "opacity-0 translate-y-9 scale-[0.94] blur-[8px] [transform:perspective(1100px)_rotateX(7deg)_translateY(36px)_scale(0.95)]",
  "slide-left": "opacity-0 -translate-x-8 scale-[0.98] blur-[8px]",
  "slide-right": "opacity-0 translate-x-8 scale-[0.98] blur-[8px]",
  "zoom-in": "opacity-0 scale-[0.9] blur-[12px]",
};

const VISIBLE_STYLE =
  "opacity-100 translate-x-0 translate-y-0 scale-100 blur-0 [transform:perspective(1100px)_rotateX(0deg)_translateY(0)_scale(1)]";

export function ScrollReveal({
  children,
  variant = "blur-up",
  delay = 0,
  duration = 800,
  once = false,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      const id = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) observer.unobserve(node);
          } else if (!once) {
            setIsVisible(false);
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${isVisible ? delay : 0}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all will-change-transform ${
        isVisible ? VISIBLE_STYLE : HIDDEN_STYLES[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Applies smooth scroll-linked parallax translateY to a target ref based on its
 * position relative to the viewport center.
 */
export function useParallaxOffset(
  ref: React.RefObject<HTMLElement | null>,
  speed = 28
) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let rafId = 0;

    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const centerProgress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const clamped = Math.max(-1, Math.min(1, centerProgress));
      setOffset(clamped * speed);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, speed]);

  return offset;
}
