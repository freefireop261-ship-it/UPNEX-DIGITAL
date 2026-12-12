import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: SITE.siteUrl ? new URL(SITE.siteUrl) : undefined,
  title: { default: "UPNEX DIGITAL — Learn Skills. Build Your Future.", template: "%s · UPNEX DIGITAL" },
  description: SITE.description,
  applicationName: "UPNEX DIGITAL",
  keywords: ["UPNEX DIGITAL", "digital skills", "online courses", "affiliate marketing", "video editing", "digital marketing", "AI automation"],
  openGraph: {
    title: "UPNEX DIGITAL — Learn Skills. Build Your Future.",
    description: SITE.description,
    siteName: "UPNEX DIGITAL",
    type: "website",
  },
  twitter: { card: "summary", title: "UPNEX DIGITAL", description: SITE.tagline },
};

export const viewport: Viewport = {
  themeColor: "#02040A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="grain min-h-screen font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-electric focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <AuthProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
