"use client";

import { ABOUT_HIGHLIGHTS } from "@/data/agency";
import { TiltCard } from "@/components/ui/TiltCard";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-[#D4AF37]/15 bg-[#0A0A0A]/60 py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-8 lg:px-14">
        <div className="gsap-reveal grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              About Agency
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              WE ARE <span className="text-gold-gradient">NEWGENESIS</span>
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-[#A1A1A1] sm:text-lg">
              At NEWGENESIS, we believe every business deserves powerful digital
              technology. We create modern websites, intelligent applications,
              and customized software solutions that help businesses grow,
              operate smarter, and stand out in the digital world.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {ABOUT_HIGHLIGHTS.map((item) => (
            <TiltCard key={item.number} className="gsap-reveal p-8 lg:p-10">
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-3xl font-bold text-gold-gradient">
                  {item.number}
                </span>
                <span className="h-[1px] w-16 bg-gradient-to-r from-[#D4AF37]/70 to-transparent" />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-white sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
                {item.description}
              </p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
