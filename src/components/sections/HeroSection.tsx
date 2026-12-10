"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

const HeroGoldSculpture = dynamic(
  () =>
    import("@/components/three/HeroGoldSculpture").then(
      (mod) => mod.HeroGoldSculpture
    ),
  {
    ssr: false,
    loading: () => (
      <div
        className="relative flex h-[340px] w-full items-center justify-center sm:h-[430px] lg:h-[540px]"
        aria-hidden="true"
      >
        <div className="h-56 w-56 animate-pulse rounded-full border border-[#D4AF37]/30 bg-gradient-to-br from-[#D4AF37]/15 via-transparent to-[#F5D76E]/10 shadow-[0_0_80px_rgba(212,175,55,0.2)] sm:h-72 sm:w-72" />
      </div>
    ),
  }
);

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Subtle Radial Studio Lighting */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[8%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#F5D76E]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1680px] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-14">
        {/* Left Copy */}
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/30 bg-[#0A0A0A]/80 px-4 py-2 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#F5D76E]" />
            <span className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#F5D76E]">
              {SITE_CONFIG.tagline}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl xl:text-7xl"
          >
            WE BUILD{" "}
            <span className="block text-gold-gradient">WHAT&apos;S NEXT.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1A1] sm:text-lg lg:text-xl"
          >
            From stunning websites to powerful applications and custom digital
            solutions, we transform your ideas into reality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <MagneticButton href="#services" variant="gold">
              Explore Our Services
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="glass">
              Start Your Project
              <ArrowRight className="h-4 w-4 text-[#F5D76E]" />
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#D4AF37]/15 pt-6 text-xs uppercase tracking-[0.18em] text-[#A1A1A1]"
          >
            <span>Websites</span>
            <span className="h-1 w-1 rounded-full bg-[#D4AF37]" />
            <span>Android &amp; iOS Apps</span>
            <span className="h-1 w-1 rounded-full bg-[#D4AF37]" />
            <span>Bespoke Software</span>
          </motion.div>
        </div>

        {/* Right Interactive 3D Golden Structure */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6 xl:col-span-6"
        >
          <div className="relative mx-auto max-w-[600px]">
            <HeroGoldSculpture />
            <div className="pointer-events-none mt-2 flex items-center justify-center gap-2 text-center font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#A1A1A1]/80">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F5D76E] shadow-[0_0_8px_#F5D76E]" />
              Move pointer to interact with 3D core
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
