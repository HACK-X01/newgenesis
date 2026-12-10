"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/config/site";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const timer = window.setTimeout(
      () => setVisible(false),
      prefersReduced ? 250 : 1200
    );
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="newgenesis-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#050505] px-6 text-center"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-5"
          >
            {/* Geometric NEWGENESIS Emblem */}
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F5D76E]/50 bg-gradient-to-br from-[#8C6A18] via-[#F5D76E] to-[#8C6A18] shadow-[0_0_40px_rgba(212,175,55,0.45)]">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#050505"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>

            <div className="space-y-1.5">
              <p className="font-display text-2xl font-extrabold tracking-[0.28em] text-gold-gradient sm:text-3xl">
                {SITE_CONFIG.brandName}
              </p>
              <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#A1A1A1]">
                {SITE_CONFIG.tagline}
              </p>
            </div>

            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#8C6A18] via-[#F5D76E] to-[#D4AF37]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
