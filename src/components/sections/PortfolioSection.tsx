"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Monitor, Smartphone, X } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioConcept,
} from "@/data/portfolio";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface PortfolioSectionProps {
  onBuildSimilar?: (serviceType: string) => void;
}

export function PortfolioSection({ onBuildSimilar }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");
  const [selectedConcept, setSelectedConcept] = useState<PortfolioConcept | null>(
    null
  );

  const visibleItems =
    activeCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const mapCategoryToForm = (cat: PortfolioConcept["category"]) => {
    if (cat === "Websites") return "Website Development";
    if (cat === "Mobile Applications") return "Mobile Application";
    if (cat === "Business Software") return "CRM / ERP / HRMS";
    return "Custom Software";
  };

  return (
    <section id="portfolio" className="relative py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-8 lg:px-14">
        <div className="gsap-reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              Our Work &amp; Blueprints
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              IDEAS TRANSFORMED INTO{" "}
              <span className="text-gold-gradient">DIGITAL EXPERIENCES.</span>
            </h2>
            <p className="mt-4 text-sm text-[#A1A1A1] sm:text-base">
              Explore interactive architecture blueprints and device mockups
              showing how we craft solutions across industries. Each showcase
              below is clearly labelled as a{" "}
              <span className="text-[#F5D76E]">Demo Concept</span>.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Filter portfolio concepts"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                  isActive
                    ? "btn-gold-metallic"
                    : "border border-[#D4AF37]/25 bg-white/[0.03] text-[#A1A1A1] hover:border-[#F5D76E]/55 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="gsap-reveal mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {visibleItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <TiltCard maxTilt={4} className="flex h-full flex-col">
              {/* Device Mockup Preview Header */}
              <div className="border-b border-[#D4AF37]/20 bg-gradient-to-br from-[#D4AF37]/10 via-[#0A0A0A] to-[#050505] p-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5D76E]/45 bg-[#D4AF37]/15 px-3 py-1 font-mono-label text-[10px] font-bold uppercase tracking-widest text-[#F5D76E]">
                    {item.isDemoConcept ? "Demo Concept" : "Client Project"}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono-label text-[11px] text-[#A1A1A1]">
                    {item.deviceType === "desktop" && (
                      <Monitor className="h-3.5 w-3.5 text-[#D4AF37]" />
                    )}
                    {item.deviceType === "mobile" && (
                      <Smartphone className="h-3.5 w-3.5 text-[#D4AF37]" />
                    )}
                    {item.deviceType === "suite" && (
                      <Layers className="h-3.5 w-3.5 text-[#D4AF37]" />
                    )}
                    {item.category}
                  </span>
                </div>

                {/* Stylized Device Frame */}
                <div className="rounded-xl border border-[#D4AF37]/25 bg-[#050505]/90 p-4 shadow-inner">
                  <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="font-mono-label text-[10px] tracking-wider text-[#F5D76E]">
                      {item.mockupHeader}
                    </span>
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#D4AF37]/70" />
                      <span className="h-2 w-2 rounded-full bg-white/25" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {item.mockupMetricLabels.map((label) => (
                      <div
                        key={label}
                        className="rounded-lg border border-[#D4AF37]/20 bg-[#D4AF37]/[0.05] px-2.5 py-2 text-center"
                      >
                        <div className="text-[11px] font-semibold text-white">
                          {label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 space-y-2">
                    {item.mockupRows.map((row) => (
                      <div
                        key={row}
                        className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2 text-xs text-[#A1A1A1]"
                      >
                        <span>{row}</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-3.5">
                    <img
                      src={item.image}
                      alt={item.industry}
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="h-11 w-11 shrink-0 rounded-xl border border-[#D4AF37]/45 object-cover shadow-[0_0_14px_rgba(212,175,55,0.2)]"
                    />
                    <div>
                      <span className="font-mono-label text-xs uppercase tracking-widest text-[#D4AF37]">
                        {item.industry}
                      </span>
                      <h3 className="mt-0.5 font-display text-xl font-bold text-white sm:text-2xl">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#A1A1A1]">
                    {item.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-md border border-[#D4AF37]/20 bg-white/[0.02] px-2.5 py-1 text-xs text-white/85"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#D4AF37]/15 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedConcept(item)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5D76E] transition-colors hover:text-white"
                  >
                    Inspect Concept
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <MagneticButton
                    href="#contact"
                    variant="glass"
                    className="!px-4 !py-2 !text-xs"
                    onClick={() =>
                      onBuildSimilar?.(mapCategoryToForm(item.category))
                    }
                  >
                    Build Similar Solution
                  </MagneticButton>
                </div>
              </div>
            </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Concept Inspection Modal */}
      {selectedConcept && (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="concept-modal-title"
          onClick={() => setSelectedConcept(null)}
        >
          <div
            className="glass-gold-card w-full max-w-xl rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-full border border-[#F5D76E]/40 bg-[#D4AF37]/15 px-3 py-1 font-mono-label text-[10px] font-bold uppercase tracking-widest text-[#F5D76E]">
                  {selectedConcept.isDemoConcept
                    ? "Demo Concept Blueprint"
                    : "Project Details"}
                </span>
                <h3
                  id="concept-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-white"
                >
                  {selectedConcept.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedConcept(null)}
                aria-label="Close concept modal"
                className="rounded-lg border border-[#D4AF37]/30 p-2 text-[#A1A1A1] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#A1A1A1]">
              {selectedConcept.summary}
            </p>

            <div className="mt-6 space-y-2.5">
              <div className="font-mono-label text-xs uppercase tracking-widest text-[#D4AF37]">
                Included Architecture Modules
              </div>
              {selectedConcept.capabilities.map((cap) => (
                <div
                  key={cap}
                  className="flex items-center gap-2.5 rounded-xl border border-[#D4AF37]/20 bg-white/[0.03] px-4 py-2.5 text-sm text-white"
                >
                  <span className="h-2 w-2 rounded-full bg-[#F5D76E]" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedConcept(null)}
                className="rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-[#A1A1A1] hover:text-white"
              >
                Close
              </button>
              <MagneticButton
                href="#contact"
                className="!px-5 !py-2.5 !text-xs"
                onClick={() => {
                  onBuildSimilar?.(mapCategoryToForm(selectedConcept.category));
                  setSelectedConcept(null);
                }}
              >
                Request This Architecture
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
