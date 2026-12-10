"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#D4AF37]/20 bg-[#050505]/85 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
          : "bg-gradient-to-b from-[#050505]/90 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1680px] items-center justify-between px-4 sm:px-8 lg:px-14">
        <a
          href="#home"
          className="group flex items-center gap-3 font-display text-lg font-extrabold tracking-[0.18em] text-white"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5D76E]/55 bg-gradient-to-br from-[#8C6A18] via-[#F5D76E] to-[#8C6A18] shadow-[0_0_24px_rgba(212,175,55,0.35)] transition-transform duration-300 group-hover:scale-105">
            <svg
              width="20"
              height="20"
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
          </span>
          <span className="text-gold-gradient">{SITE_CONFIG.brandName}</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-[#A1A1A1] transition-colors duration-200 hover:text-[#F5D76E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <MagneticButton href="#contact" className="!px-5 !py-2.5 !text-xs uppercase tracking-wider">
              Start Your Project
            </MagneticButton>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-white/[0.03] text-[#F5D76E] lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-b border-[#D4AF37]/25 bg-[#0A0A0A]/95 px-6 py-5 backdrop-blur-2xl lg:hidden"
        >
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-base font-medium text-[#A1A1A1] transition-colors hover:bg-[#D4AF37]/10 hover:text-[#F5D76E]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-[#D4AF37]/20">
            <MagneticButton
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="w-full"
            >
              Start Your Project
            </MagneticButton>
          </div>
        </nav>
      )}
    </header>
  );
}
