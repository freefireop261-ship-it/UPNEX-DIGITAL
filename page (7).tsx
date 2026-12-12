import type { Metadata } from "next";
import { BookOpenCheck, Compass, GraduationCap, Lightbulb, TrendingUp } from "lucide-react";
import FounderHero from "@/components/FounderHero";
import Reveal from "@/components/Reveal";
import JourneyNav from "@/components/JourneyNav";

export const metadata: Metadata = {
  title: "Co-Founder",
  description: "Meet Munib ur Rehman, Co-Founder of UPNEX DIGITAL, and the vision behind practical digital education.",
};

const WHAT_WE_DO = [
  { icon: GraduationCap, title: "Teach practical digital skills", text: "Learning built around skills you can actually put to work." },
  { icon: BookOpenCheck, title: "Introduce modern digital tools", text: "A friendly first look at the tools shaping today's digital world." },
  { icon: Lightbulb, title: "Encourage creativity and independent learning", text: "Space to explore ideas and learn at your own pace." },
  { icon: Compass, title: "Help beginners explore digital disciplines", text: "Discover different fields and find the direction that fits you." },
  { icon: TrendingUp, title: "Promote continuous development", text: "Personal and professional growth that keeps moving forward." },
];

export default function FounderPage() {
  return (
    <>
      <FounderHero />

      {/* Introduction */}
      <section aria-labelledby="intro-heading" className="container-x relative py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.6fr]">
          <Reveal>
            <p className="eyebrow mb-4">Introduction</p>
            <h2 id="intro-heading" className="font-serif text-4xl italic leading-tight text-paper sm:text-5xl">
              Learning that opens <span className="text-gradient">doors.</span>
            </h2>
          </Reveal>
          <div className="space-y-8 text-lg leading-[1.85] text-silver sm:text-xl">
            <Reveal delay={0.1}>
              <p>
                <span className="float-left mr-3 mt-1 font-display text-7xl font-bold leading-[0.8] text-gradient">A</span>
                t UPNEX DIGITAL, our vision is to make practical digital education more accessible, meaningful and
                empowering. We believe that learning the right skills can open doors to new opportunities and help
                individuals build confidence in an evolving digital world.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Through carefully structured learning experiences, we aim to help aspiring learners explore modern
                digital skills, strengthen their capabilities and take meaningful steps towards their ambitions.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Purpose */}
      <section aria-labelledby="purpose-heading" className="container-x py-10">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-14">
            <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-electric/30 blur-3xl" />
            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan-soft via-electric to-transparent" />
            <p className="eyebrow relative mb-5">Our Purpose</p>
            <h2 id="purpose-heading" className="sr-only">Our Purpose</h2>
            <blockquote className="relative max-w-4xl font-serif text-[clamp(1.6rem,4vw,3rem)] italic leading-[1.25] text-paper">
              “We are building a learning environment where curiosity meets practical knowledge, creativity meets
              technology, and ambition is supported by continuous learning.”
            </blockquote>
          </div>
        </Reveal>
      </section>

      {/* What we do */}
      <section aria-labelledby="what-heading" className="container-x py-20 sm:py-28">
        <Reveal>
          <p className="eyebrow mb-4">What We Do</p>
          <h2 id="what-heading" className="max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            Five ways we help you <span className="text-gradient">move forward.</span>
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {WHAT_WE_DO.map((item, i) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
                <Reveal delay={i * 0.07} className="h-full">
                  <div className="glass group relative h-full overflow-hidden rounded-3xl p-7 transition duration-500 hover:-translate-y-1.5 hover:border-cyan-soft/40">
                    <span aria-hidden="true" className="absolute right-5 top-4 font-display text-6xl font-bold text-white/[0.04] transition group-hover:text-electric/20">
                      0{i + 1}
                    </span>
                    <span className="mb-6 grid h-12 w-12 place-items-center rounded-2xl border border-electric/40 bg-electric/15 text-cyan-soft shadow-[0_0_30px_-5px_rgba(47,123,255,0.8)] transition group-hover:scale-110">
                      <Icon size={22} />
                    </span>
                    <h3 className="font-display text-xl font-semibold leading-snug">{item.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-silver">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>

      <JourneyNav current="/founder" />
    </>
  );
}
