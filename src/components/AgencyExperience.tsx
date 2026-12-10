"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Preloader } from "@/components/ui/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";

const CustomCursor = dynamic(
  () =>
    import("@/components/ui/CustomCursor").then((mod) => mod.CustomCursor),
  { ssr: false }
);

const GoldParticleField = dynamic(
  () =>
    import("@/components/three/GoldParticleField").then(
      (mod) => mod.GoldParticleField
    ),
  { ssr: false }
);

export function AgencyExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      gsap.fromTo(
        ".gsap-process-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#process",
            start: "top 75%",
            once: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#050505] text-white">
      <Preloader />
      <CustomCursor />
      <GoldParticleField />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={setPreselectedService} />
        <IndustriesSection />
        <PortfolioSection onBuildSimilar={setPreselectedService} />
        <WhyChooseSection />
        <ProcessSection />
        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer />
    </div>
  );
}
