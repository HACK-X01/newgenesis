"use client";

import {
  Cpu,
  Layers,
  ShieldCheck,
  Sliders,
  Sparkles,
  Workflow,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS, WhyChooseItem } from "@/data/agency";
import { TiltCard } from "@/components/ui/TiltCard";

const ICON_MAP: Record<
  WhyChooseItem["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  Sliders,
  Cpu,
  Sparkles,
  Layers,
  ShieldCheck,
  Workflow,
};

export function WhyChooseSection() {
  return (
    <section
      id="why-us"
      className="relative border-t border-[#D4AF37]/15 bg-[#0A0A0A]/55 py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-8 lg:px-14">
        <div className="gsap-reveal max-w-3xl">
          <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            Why Choose NEWGENESIS?
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            WHY BUSINESSES{" "}
            <span className="text-gold-gradient">CHOOSE US</span>
          </h2>
          <p className="mt-4 text-base text-[#A1A1A1] sm:text-lg">
            Precision engineering, refined design craft, and long-term technical
            accountability on every engagement.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <TiltCard key={item.id} className="gsap-reveal p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#F5D76E] transition-all duration-300 group-hover:border-[#F5D76E]/70 group-hover:shadow-[0_0_24px_rgba(212,175,55,0.28)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
                  {item.description}
                </p>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
