import { SITE_CONFIG } from "@/config/site";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-[#D4AF37]/20 bg-[#050505] py-14">
      <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-10 pb-10 border-b border-[#D4AF37]/15 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3 font-display text-xl font-extrabold tracking-[0.2em]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#F5D76E]/55 bg-gradient-to-br from-[#8C6A18] via-[#F5D76E] to-[#8C6A18] text-sm font-black text-[#050505]">
                N
              </span>
              <span className="text-gold-gradient">{SITE_CONFIG.brandName}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A1A1]">
              {SITE_CONFIG.footerTagline}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Navigation
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-[#A1A1A1]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#F5D76E]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Connect
            </h3>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wider text-[#A1A1A1]">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[#D4AF37]/25 px-3 py-1.5 transition-colors hover:border-[#F5D76E] hover:text-[#F5D76E]"
              >
                Instagram
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[#D4AF37]/25 px-3 py-1.5 transition-colors hover:border-[#F5D76E] hover:text-[#F5D76E]"
              >
                LinkedIn
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[#D4AF37]/25 px-3 py-1.5 transition-colors hover:border-[#F5D76E] hover:text-[#F5D76E]"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-7 text-xs text-[#A1A1A1] sm:flex-row sm:items-center">
          <p>© 2026 {SITE_CONFIG.brandName}. All Rights Reserved.</p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Direct Contact:</span>
            {SITE_CONFIG.contacts.map((person, index) => (
              <span key={person.phoneHref} className="inline-flex items-center gap-3">
                {index > 0 && <span className="text-[#D4AF37]/50">•</span>}
                <a
                  href={person.phoneHref}
                  className="font-semibold text-[#F5D76E] hover:underline"
                >
                  {person.name} ({person.phoneDisplay})
                </a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
