import type { Metadata } from "next";
import { COURSES, FREE_COURSE } from "@/lib/courses";
import CourseCard from "@/components/CourseCard";
import FeaturedCourse from "@/components/FeaturedCourse";
import Reveal from "@/components/Reveal";
import JourneyNav from "@/components/JourneyNav";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Explore all UPNEX DIGITAL courses: free Affiliate Marketing, English Speaking, Digital Marketing, Video Editing, Reels Marketing, Sales Marketing, AI Automation, Canva Graphics, Facebook Ads, Excel, Tally, MS Word and Typography.",
};

export default function CoursesPage() {
  const paid = COURSES.filter((c) => c.price > 0);
  return (
    <>
      <section className="relative isolate overflow-hidden pb-10 pt-36 sm:pt-44">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(47,123,255,0.25),transparent_60%)]" />
        <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 h-full w-[min(70vw,600px)] -translate-x-1/2 bg-gradient-to-b from-cyan-soft/15 to-transparent [clip-path:polygon(46%_0,54%_0,100%_100%,0_100%)]" />
        <div className="container-x text-center">
          <Reveal>
            <p className="eyebrow mb-5">The Collection</p>
            <h1 className="mx-auto max-w-4xl font-display text-[clamp(2.6rem,7vw,5.5rem)] font-bold leading-[1.02] tracking-tight">
              Every skill is a <span className="text-gradient">step forward.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-silver">
              Thirteen practical courses across marketing, creativity, technology and business — starting with one that costs nothing.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Free course" className="container-x overflow-x-clip py-10">
        <FeaturedCourse course={FREE_COURSE} />
      </section>

      <section aria-labelledby="premium-heading" className="container-x pt-16">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-3">Paid Courses</p>
            <h2 id="premium-heading" className="font-display text-3xl font-bold sm:text-4xl">Build your skill set</h2>
          </div>
          <p className="text-sm text-silver">English Speaking — $10 · All other courses — $12</p>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {paid.map((c, i) => (
            <CourseCard key={c.slug} course={c} index={i} />
          ))}
        </div>
      </section>

      <JourneyNav current="/courses" />
    </>
  );
}
