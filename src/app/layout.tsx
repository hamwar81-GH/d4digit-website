import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { SchemaMarkup } from "@/components/SchemaMarkup";

const SITE_URL = "https://d4digit.com";
const SITE_NAME = "D4 Digit";
const SITE_DESCRIPTION = "D4 Digit offers 50+ free digital tools for SEO, text, images, coding, and productivity. The best online digital tools platform trusted by 100K+ users in 2026.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "D4 Digit — Best Free Digital Tools Online 2026",
    template: "%s | D4 Digit",
  },
  description: SITE_DESCRIPTION,
  keywords: ["digital tools","free online tools","SEO tools","text tools","image tools","productivity tools","web developer tools","d4digit","free tools 2026"],
  authors: [{ name: "D4 Digit Team", url: SITE_URL }],
  creator: "D4 Digit",
  publisher: "D4 Digit",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "D4 Digit — Best Free Digital Tools Online 2026",
    description: SITE_DESCRIPTION,
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: "D4 Digit — Free Digital Tools Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@d4digit",
    creator: "@d4digit",
    title: "D4 Digit — Best Free Digital Tools Online 2026",
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}/og-image.png`],
  },
  alternates: { canonical: SITE_URL },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" }, { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/site.webmanifest",
  verification: { google: "your-google-verification-code" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#6366f1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <SchemaMarkup />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
