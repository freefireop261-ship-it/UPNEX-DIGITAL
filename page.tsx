import type { Metadata } from "next";
import IntroExperience from "@/components/IntroExperience";

export const metadata: Metadata = {
  title: { absolute: "UPNEX DIGITAL — Learn Skills. Build Your Future." },
  description: "Enter the UPNEX DIGITAL experience — practical digital courses for the skills that build your future.",
};

export default function IntroPage() {
  return <IntroExperience />;
}
