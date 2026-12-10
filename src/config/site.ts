export const SITE_CONFIG = {
  brandName: "NEWGENESIS",
  tagline: "Your Vision. Our Innovation. Infinite Possibilities.",
  footerTagline: "Building Digital Experiences Beyond Imagination.",
  contactPerson: "Babudi",
  phoneDisplay: "+91 63674 20365",
  phoneHref: "tel:+916367420365",
  whatsappNumber: "916367420365",
  email: "hello@newgenesis.studio",
  emailHref: "mailto:hello@newgenesis.studio",
  siteUrl: "https://newgenesis.studio",
  socials: {
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
    facebook: "https://www.facebook.com/",
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello NEWGENESIS (Babudi), I would like to discuss a website, app, or custom digital project.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
