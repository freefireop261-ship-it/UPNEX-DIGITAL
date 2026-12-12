import type { Metadata } from "next";
import WhatsAppSection from "@/components/WhatsAppSection";
import AuthPanel from "@/components/AuthPanel";
import JourneyNav from "@/components/JourneyNav";
import { InstagramIcon, TikTokIcon } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Connect & Account",
  description: "Chat with UPNEX DIGITAL on WhatsApp, follow us on Instagram and TikTok, and create or access your learning account.",
};

export default function ConnectPage() {
  return (
    <>
      <WhatsAppSection />
      <AuthPanel />

      <section aria-label="Social media" className="container-x pb-4">
        <Reveal className="glass mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-3xl p-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="eyebrow mb-2">Follow the journey</p>
            <p className="font-display text-xl font-semibold">Stay connected on social media</p>
          </div>
          <div className="flex gap-3">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <InstagramIcon className="h-4 w-4" /> Instagram
            </a>
            <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <TikTokIcon className="h-4 w-4" /> TikTok
            </a>
          </div>
        </Reveal>
      </section>

      <JourneyNav current="/connect" />
    </>
  );
}
