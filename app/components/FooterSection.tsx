"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Neural Studio", href: "#studio" },
      { label: "3D Model Creator", href: "#models" },
      { label: "Latent Engine", href: "#studio" },
      { label: "Enterprise", href: "#models" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#studio" },
      { label: "API Reference", href: "#models" },
      { label: "Model Weights", href: "#models" },
      { label: "Release Notes", href: "#studio" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "DreamFrame Lab", href: "#studio" },
      { label: "San Francisco · Tokyo", href: "#studio" },
      { label: "Careers", href: "#studio" },
      { label: "Contact", href: "#models" },
    ],
  },
];

export default function FooterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full overflow-hidden border-t border-white/[0.08] bg-black px-6 pb-10 pt-16 text-white sm:px-10 sm:pt-20 lg:px-14">
      {/* Subtle cosmic violet/pink ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[220px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/12 blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 h-[180px] w-[320px] rounded-full bg-fuchsia-500/8 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1320px]">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Newsletter Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex flex-col items-start">
              <a
                href="#"
                className="inline-flex items-center gap-2.5 text-sm font-medium tracking-[0.02em] text-white/95"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-orange-500/40 bg-orange-500/10 text-orange-400">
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

              <p className="mt-4 max-w-[340px] text-xs font-light leading-relaxed text-zinc-400 sm:text-[13px]">
                Synthesize photorealistic AI visuals, interactive 3D assets, and
                studio-grade imagery in seconds.
              </p>

              <form
                onSubmit={handleSubscribe}
                className="mt-6 flex w-full max-w-[360px] items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] p-1.5 pl-4 backdrop-blur-md"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder={
                    subscribed
                      ? "You're on the early-access list"
                      : "Enter email for studio updates..."
                  }
                  aria-label="Email address for updates"
                  className="w-full bg-transparent text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-full bg-gradient-to-r from-[#ff7a18] to-[#f05206] px-4 py-2 text-[11px] font-medium text-white transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  {subscribed ? "Joined" : "Join"}
                </button>
              </form>
            </div>
          </motion.div>

          {/* Navigation Columns */}
          {FOOTER_COLUMNS.map((col, idx) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: (idx + 1) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={idx === 2 ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <div>
                <h3 className="text-[11px] font-medium tracking-[0.16em] text-zinc-300 uppercase">
                  {col.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-xs font-light text-zinc-500 transition-colors hover:text-white sm:text-[13px]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-7 text-[11px] text-zinc-500 sm:flex-row sm:items-center">
          <p>© 2026 DreamFrame AI. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#" className="transition-colors hover:text-zinc-300">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-zinc-300">
              Terms
            </a>
            <a href="#" className="transition-colors hover:text-zinc-300">
              Status
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 text-[11px] text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <span>Back to top</span>
              <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
