export const SITE = {
  name: "UPNEX DIGITAL",
  tagline: "Learn Skills. Build Your Future.",
  description:
    "UPNEX DIGITAL offers practical digital courses — from Affiliate Marketing and Digital Marketing to Video Editing, AI Automation, Excel and more. Learn Skills. Build Your Future.",
  instagram: "https://www.instagram.com/upnex_digitall?cnvx=MWZremh6YW5lcGIzNQ==",
  tiktok: "https://www.tiktok.com/@upnexdigitall",
  // Editable configuration value: set NEXT_PUBLIC_WHATSAPP_URL (never hard-code a number here).
  whatsappUrl: (process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "").trim(),
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/$/, ""),
} as const;

export const isWhatsAppConfigured = /^https:\/\//i.test(SITE.whatsappUrl);

export const JOURNEY = [
  { href: "/", label: "Intro" },
  { href: "/founder", label: "Co-Founder" },
  { href: "/courses", label: "Courses" },
  { href: "/connect", label: "Connect & Account" },
] as const;
