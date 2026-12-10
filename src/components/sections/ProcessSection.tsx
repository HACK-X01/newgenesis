"use client";

import { useState } from "react";
import { DEVELOPMENT_PROCESS } from "@/data/agency";
import { TiltCard } from "@/components/ui/TiltCard";

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="relative py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-8 lg:px-14">
        <div className="gsap-reveal mx-auto max-w-3xl text-center">
          <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            Our Development Process
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            FROM VISION TO{" "}
            <span className="text-gold-gradient">LAUNCH &amp; BEYOND</span>
          </h2>
          <p className="mt-4 text-base text-[#A1A1A1] sm:text-lg">
            A structured six-stage engineering workflow engineered for clarity,
            speed, and reliability.
          </p>
        </div>

        {/* Interactive Timeline Track */}
        <div className="relative mt-16">
          {/* Desktop Animated Golden Connecting Line */}
          <div
            className="pointer-events-none absolute left-6 right-6 top-9 hidden h-[2px] bg-[#D4AF37]/15 lg:block"
            aria-hidden="true"
          >
            <div className="gsap-process-line h-full w-full origin-left bg-gradient-to-r from-[#8C6A18] via-[#F5D76E] to-[#D4AF37] shadow-[0_0_16px_rgba(245,215,110,0.65)]" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {DEVELOPMENT_PROCESS.map((stage, index) => {
              const isSelected = activeStep === index;
              return (
                <div
                  key={stage.step}
                  onMouseEnter={() => setActiveStep(index)}
                  onClick={() => setActiveStep(index)}
                  className="gsap-reveal relative cursor-pointer"
                >
                  {/* Node Circle */}
                  <div className="mb-5 flex items-center gap-3 lg:justify-center">
                    <div
                      className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border font-mono-label text-xs font-bold transition-all duration-300 ${
                        isSelected
                          ? "border-[#F5D76E] bg-gradient-to-br from-[#F5D76E] to-[#D4AF37] text-[#050505] shadow-[0_0_26px_rgba(245,215,110,0.6)] scale-110"
                          : "border-[#D4AF37]/40 bg-[#0A0A0A] text-[#F5D76E]"
                      }`}
                    >
                      {stage.step}
                    </div>
                    <span className="h-[1px] flex-1 bg-gradient-to-r from-[#D4AF37]/50 to-transparent lg:hidden" />
                  </div>

                  <TiltCard
                    maxTilt={4}
                    className={`p-6 ${
                      isSelected ? "!border-[#F5D76E]/60" : ""
                    }`}
                  >
                    <h3 className="font-display text-base font-extrabold tracking-wider text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1A1]">
                      {stage.description}
                    </p>
                  </TiltCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
