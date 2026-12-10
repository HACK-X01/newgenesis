export const SITE_CONFIG = {
  brandName: "NEWGENESIS",
  tagline: "Your Vision. Our Innovation. Infinite Possibilities.",
  footerTagline: "Building Digital Experiences Beyond Imagination.",
  contactPerson: "Himanshu",
  phoneDisplay: "+91 7737239757",
  phoneHref: "tel:+917737239757",
  whatsappNumber: "917737239757",
  contacts: [
    {
      name: "Himanshu",
      phoneDisplay: "+91 7737239757",
      phoneHref: "tel:+917737239757",
      whatsappNumber: "917737239757",
    },
    {
      name: "Rishabh",
      phoneDisplay: "+91 8306052165",
      phoneHref: "tel:+918306052165",
      whatsappNumber: "918306052165",
    },
  ],
  email: "hello@newgenesis.studio",
  emailHref: "mailto:hello@newgenesis.studio",
  siteUrl: "https://newgenesis.studio",
  socials: {
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
    facebook: "https://www.facebook.com/",
  },
} as const;

export function buildWhatsAppUrl(
  customMessage?: string,
  whatsappNumber: string = SITE_CONFIG.whatsappNumber,
  contactName: string = SITE_CONFIG.contactPerson
): string {
  const defaultMsg =
    `Hello ${SITE_CONFIG.brandName} (${contactName}), I would like to discuss a website, app, or custom digital project.`;
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${whatsappNumber}?text=${text}`;
}
