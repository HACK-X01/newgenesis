"use client";

import {
  Cpu,
  Dumbbell,
  GraduationCap,
  Landmark,
  Rocket,
  ShoppingBag,
  Stethoscope,
  Utensils,
} from "lucide-react";
import { INDUSTRIES_WE_SERVE, IndustryCard } from "@/data/agency";
import { TiltCard } from "@/components/ui/TiltCard";

const ICON_MAP: Record<IndustryCard["iconName"], React.ComponentType<{ className?: string }>> = {
  Utensils,
  Dumbbell,
  Stethoscope,
  GraduationCap,
  ShoppingBag,
  Landmark,
  Rocket,
  Cpu,
};

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="relative border-t border-[#D4AF37]/15 bg-[#0A0A0A]/55 py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-8 lg:px-14">
        <div className="gsap-reveal mx-auto max-w-3xl text-center">
          <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            Industries We Serve
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            TECHNOLOGY FOR{" "}
            <span className="text-gold-gradient">EVERY INDUSTRY</span>
          </h2>
          <p className="mt-4 text-base text-[#A1A1A1] sm:text-lg">
            Purpose-built digital ecosystems tailored to the real workflows of
            local enterprises, institutions, and high-growth startups.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES_WE_SERVE.map((industry) => {
            const Icon = ICON_MAP[industry.iconName];
            return (
              <TiltCard key={industry.id} className="gsap-reveal p-7">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#D4AF37]/20 to-transparent text-[#F5D76E] shadow-[0_0_20px_rgba(212,175,55,0.18)] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-[#050505] shadow-[0_0_18px_rgba(212,175,55,0.16)]">
                    <img
                      src={industry.image}
                      alt={industry.name}
                      width={56}
                      height={56}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-white">
                  {industry.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1A1]">
                  {industry.description}
                </p>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
