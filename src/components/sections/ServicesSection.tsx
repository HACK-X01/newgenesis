"use client";

import { ArrowRight, CheckCircle2, Cpu, Globe, Smartphone } from "lucide-react";
import { SERVICES_DATA, ServiceItem } from "@/data/agency";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface ServicesSectionProps {
  onSelectService?: (serviceValue: string) => void;
}

function LaptopMockup() {
  return (
    <div className="relative mx-auto w-full max-w-md py-4">
      <div className="relative rounded-2xl border border-[#D4AF37]/35 bg-[#0A0A0A] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_32px_rgba(212,175,55,0.14)] transition-transform duration-500 group-hover:[transform:perspective(900px)_rotateY(-6deg)_rotateX(4deg)]">
        {/* Top Browser Bar */}
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#D4AF37]/60" />
            <span className="h-2 w-2 rounded-full bg-[#F5D76E]/50" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
          </div>
          <span className="font-mono-label text-[10px] text-[#A1A1A1]">
            brand-experience.web
          </span>
        </div>

        {/* Website Layout Mockup */}
        <div className="space-y-3 rounded-xl bg-gradient-to-br from-[#14120d] to-[#050505] p-4 border border-[#D4AF37]/20">
          <div className="flex items-center justify-between">
            <span className="font-mono-label text-[10px] uppercase tracking-widest text-[#F5D76E]">
              Responsive Web UI
            </span>
            <Globe className="h-4 w-4 text-[#D4AF37]" />
          </div>
          <div className="h-3 w-3/4 rounded bg-gradient-to-r from-[#D4AF37]/60 to-[#F5D76E]/30" />
          <div className="h-2 w-1/2 rounded bg-white/15" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="rounded-lg border border-[#D4AF37]/20 bg-white/[0.03] p-2 text-center">
              <div className="text-[10px] font-semibold text-[#F5D76E]">Menu</div>
              <div className="text-[9px] text-[#A1A1A1]">QR &amp; Order</div>
            </div>
            <div className="rounded-lg border border-[#D4AF37]/20 bg-white/[0.03] p-2 text-center">
              <div className="text-[10px] font-semibold text-[#F5D76E]">Booking</div>
              <div className="text-[9px] text-[#A1A1A1]">Instant</div>
            </div>
            <div className="rounded-lg border border-[#D4AF37]/20 bg-white/[0.03] p-2 text-center">
              <div className="text-[10px] font-semibold text-[#F5D76E]">Pay</div>
              <div className="text-[9px] text-[#A1A1A1]">Gateway</div>
            </div>
          </div>
        </div>
      </div>
      {/* Laptop Base */}
      <div className="mx-auto mt-1 h-2.5 w-11/12 rounded-b-xl border-x border-b border-[#D4AF37]/30 bg-gradient-to-r from-[#1a160c] via-[#8C6A18]/40 to-[#1a160c]" />
    </div>
  );
}

function SmartphonesMockup() {
  return (
    <div className="relative mx-auto flex w-full max-w-md items-center justify-center gap-4 py-4">
      {/* Phone 1 */}
      <div className="w-44 rounded-[26px] border border-[#D4AF37]/45 bg-[#090909] p-2.5 shadow-[0_22px_50px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-2">
        <div className="mx-auto mb-2.5 h-1.5 w-10 rounded-full bg-[#D4AF37]/35" />
        <div className="space-y-2.5 rounded-[18px] border border-[#D4AF37]/20 bg-gradient-to-b from-[#15120b] to-[#050505] p-3">
          <div className="flex items-center justify-between text-[10px] text-[#F5D76E]">
            <span>Gym &amp; Member</span>
            <Smartphone className="h-3.5 w-3.5" />
          </div>
          <div className="rounded-lg bg-[#D4AF37]/15 p-2 text-[10px] text-white">
            QR Check-In &amp; Plan
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-white/15" />
            <div className="h-2 w-2/3 rounded bg-white/10" />
          </div>
        </div>
      </div>

      {/* Phone 2 */}
      <div className="mt-8 w-44 rounded-[26px] border border-[#F5D76E]/45 bg-[#090909] p-2.5 shadow-[0_22px_50px_rgba(0,0,0,0.85),0_0_26px_rgba(212,175,55,0.16)] transition-transform duration-500 group-hover:-translate-y-3 group-hover:rotate-2">
        <div className="mx-auto mb-2.5 h-1.5 w-10 rounded-full bg-[#D4AF37]/35" />
        <div className="space-y-2.5 rounded-[18px] border border-[#D4AF37]/20 bg-gradient-to-b from-[#17140b] to-[#050505] p-3">
          <div className="flex items-center justify-between text-[10px] text-[#F5D76E]">
            <span>Store &amp; Clinic</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5D76E]" />
          </div>
          <div className="rounded-lg border border-[#D4AF37]/25 bg-white/[0.03] p-2 text-[10px] text-white">
            Live Inventory &amp; Rx
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded bg-[#D4AF37]/15 p-1.5 text-center text-[9px] text-[#F5D76E]">
              Staff Panel
            </div>
            <div className="rounded bg-white/[0.05] p-1.5 text-center text-[9px] text-[#A1A1A1]">
              Alerts
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConnectedModulesMockup() {
  const modules = ["CRM Core", "ERP / Billing", "AI Engine", "Custom API"];
  return (
    <div className="relative mx-auto w-full max-w-md py-4">
      <div className="relative rounded-2xl border border-[#D4AF37]/40 bg-[#080809] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_36px_rgba(212,175,55,0.16)]">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#F5D76E]">
            Modular Architecture
          </span>
          <Cpu className="h-4 w-4 text-[#D4AF37]" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {modules.map((mod) => (
            <div
              key={mod}
              className="flex items-center gap-2 rounded-xl border border-[#D4AF37]/25 bg-gradient-to-br from-[#D4AF37]/10 to-transparent px-3 py-3 transition-colors group-hover:border-[#F5D76E]/55"
            >
              <span className="h-2 w-2 rounded-full bg-[#F5D76E] shadow-[0_0_10px_#F5D76E]" />
              <span className="text-xs font-semibold text-white">{mod}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#D4AF37]/30 bg-white/[0.02] py-2.5 text-[11px] text-[#A1A1A1]">
          <span>Connected Cloud Database &amp; Role Access</span>
        </div>
      </div>
    </div>
  );
}

function renderServiceVisual(type: ServiceItem["visualType"]) {
  if (type === "laptop") return <LaptopMockup />;
  if (type === "smartphones") return <SmartphonesMockup />;
  return <ConnectedModulesMockup />;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const mapServiceToDropdown = (id: string) => {
    if (id === "website-development") return "Website Development";
    if (id === "mobile-web-apps") return "Mobile Application";
    return "Custom Software";
  };

  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-8 lg:px-14">
        <div className="gsap-reveal max-w-3xl">
          <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            Our Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Engineered Digital Capabilities for{" "}
            <span className="text-gold-gradient">Modern Brands</span>
          </h2>
          <p className="mt-4 text-base text-[#A1A1A1] sm:text-lg">
            Whether you need an elegant website, a dedicated Android/iOS &amp;
            web platform, or bespoke software built from scratch — we deliver
            complete end-to-end systems.
          </p>
        </div>

        <div className="mt-14 space-y-10">
          {SERVICES_DATA.map((service, index) => {
            const isEven = index % 2 === 1;
            const bgImage =
              service.id === "website-development"
                ? "/images/cafe.jpg"
                : service.id === "mobile-web-apps"
                ? "/images/gym.jpg"
                : "/images/custom.jpg";
            return (
              <TiltCard
                key={service.id}
                maxTilt={3.5}
                backgroundImage={bgImage}
                backgroundOpacity="opacity-22 group-hover:opacity-30"
                className="gsap-reveal p-6 sm:p-10 lg:p-12"
              >
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                  {/* Details Column */}
                  <div className={`lg:col-span-7 ${isEven ? "lg:order-2" : ""}`}>
                    <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3.5 py-1.5">
                      <span className="font-mono-label text-xs font-bold text-[#F5D76E]">
                        {service.code}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-[#D4AF37]" />
                      <span className="font-mono-label text-[11px] tracking-wider text-[#A1A1A1]">
                        {service.categoryLabel}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-extrabold text-white sm:text-4xl">
                      {service.headline}
                    </h3>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#DFDBD2] drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)] sm:text-base">
                      {service.description}
                    </p>

                    <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <div>
                        <h4 className="font-mono-label text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                          {service.listTitlePrimary}
                        </h4>
                        <div className="mt-3.5 flex flex-wrap gap-2">
                          {service.industriesOrSolutions.map((item) => (
                            <span
                              key={item.label}
                              className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#050505]/75 py-1.5 pl-1.5 pr-3 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:border-[#F5D76E]/65"
                            >
                              <img
                                src={item.image}
                                alt={item.label}
                                width={24}
                                height={24}
                                loading="lazy"
                                decoding="async"
                                className="h-6 w-6 shrink-0 rounded-md border border-[#D4AF37]/40 object-cover"
                              />
                              <span>{item.label}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {service.features && service.listTitleSecondary && (
                        <div>
                          <h4 className="font-mono-label text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                            {service.listTitleSecondary}
                          </h4>
                          <ul className="mt-3.5 grid grid-cols-1 gap-2">
                            {service.features.map((feat) => (
                              <li
                                key={feat}
                                className="flex items-center gap-2 text-xs text-[#DFDBD2] sm:text-sm"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <MagneticButton
                        href="#contact"
                        variant={service.ctaLabel ? "gold" : "glass"}
                        onClick={() =>
                          onSelectService?.(mapServiceToDropdown(service.id))
                        }
                      >
                        {service.ctaLabel || `Inquire About ${service.code}`}
                        <ArrowRight className="h-4 w-4" />
                      </MagneticButton>
                    </div>
                  </div>

                  {/* 3D Device / Visual Mockup Column */}
                  <div className={`lg:col-span-5 ${isEven ? "lg:order-1" : ""}`}>
                    {renderServiceVisual(service.visualType)}
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
