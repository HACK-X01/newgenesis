import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.brandName} — Websites, Apps & Custom Digital Solutions`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "NEWGENESIS is a digital solutions and software development agency crafting modern websites, Android & iOS business applications, and bespoke custom software.",
  keywords: [
    "NEWGENESIS",
    "digital agency",
    "website development",
    "mobile app development",
    "custom software",
    "CRM ERP HRMS",
    "gym management app",
    "hospital management system",
    "school management app",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} — WE BUILD WHAT'S NEXT.`,
    description: SITE_CONFIG.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} — WE BUILD WHAT'S NEXT.`,
    description: SITE_CONFIG.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#050505] text-white antialiased selection:bg-[#D4AF37]/30 selection:text-[#F5D76E]">
        {children}
      </body>
    </html>
  );
}
