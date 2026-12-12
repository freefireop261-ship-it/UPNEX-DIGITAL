import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, Users } from "lucide-react";
import { COURSES, formatPrice, getCourse, neighbours } from "@/lib/courses";
import CourseArt from "@/components/CourseArt";
import EnrollButton from "@/components/EnrollButton";
import Reveal from "@/components/Reveal";
import { SITE, isWhatsAppConfigured } from "@/lib/config";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const course = getCourse(params.slug);
  if (!course) return { title: "Course not found" };
  return {
    title: `${course.name} — ${formatPrice(course.price)}`,
    description: course.description,
    openGraph: { title: `${course.name} · UPNEX DIGITAL`, description: course.description },
  };
}

export default function CourseDetailPage({ params }: Props) {
  const course = getCourse(params.slug);
  if (!course) notFound();
  const { prev, next } = neighbours(course.slug);
  const free = course.price === 0;
  const [a] = course.accent;

  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 sm:pt-32">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: `radial-gradient(ellipse at 70% 10%, ${a}33, transparent 60%)` }} />
        <div className="container-x">
          <Link href="/courses" className="mb-8 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.2em] text-silver transition hover:text-white">
            <ArrowLeft size={14} /> All courses
          </Link>

          <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <Reveal>
                <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
                  <CourseArt art={course.art} accent={course.accent} uid="detail" className="aspect-[5/3] w-full" />
                  <span
                    className={`absolute left-5 top-5 rounded-full px-4 py-2 font-display text-[11px] font-bold uppercase tracking-[0.22em] ${
                      free ? "bg-cyan-soft text-midnight" : "border border-electric/50 bg-electric/25 text-white backdrop-blur"
                    }`}
                  >
                    {free ? "Free Course" : "Paid Course"}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="mt-10">
                <p className="eyebrow mb-3">{course.category}</p>
                <h1 className="font-display text-[clamp(2.4rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-tight">{course.name}</h1>
                <p className="mt-6 text-lg leading-[1.8] text-silver">{course.overview}</p>
              </Reveal>

              <Reveal delay={0.1} className="mt-12">
                <h2 className="mb-5 font-display text-2xl font-semibold">What you will explore</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {course.focus.map((f) => (
                    <li key={f} className="glass flex items-start gap-3 rounded-2xl p-4 text-[15px] leading-snug">
                      <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-cyan-soft" />
                      {f}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.1} className="mt-12">
                <div className="glass flex items-start gap-4 rounded-3xl p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-electric/40 bg-electric/15 text-cyan-soft">
                    <Users size={22} />
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-semibold">Who it is for</h2>
                    <p className="mt-1 text-silver">{course.audience}</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <aside className="lg:sticky lg:top-28" aria-label="Enrollment">
              <Reveal delay={0.15}>
                <div className="glass relative overflow-hidden rounded-[2rem] p-7">
                  <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl" style={{ background: `${a}44` }} />
                  <p className="eyebrow relative">Price</p>
                  <p className={`relative mt-2 font-display text-6xl font-bold ${free ? "text-gradient" : "text-white"}`}>{formatPrice(course.price)}</p>
                  <p className="relative mt-1 text-sm text-silver">{free ? "Free — no cost to enroll" : "Paid course · one-time price in US dollars"}</p>
                  <div className="relative mt-7 space-y-3">
                    <EnrollButton slug={course.slug} />
                    {isWhatsAppConfigured ? (
                      <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full">
                        <MessageCircle size={16} /> Ask on WhatsApp
                      </a>
                    ) : (
                      <Link href="/connect" className="btn btn-ghost w-full">
                        <MessageCircle size={16} /> Contact us
                      </Link>
                    )}
                  </div>
                  {!free && (
                    <p className="relative mt-5 text-xs leading-relaxed text-silver/80">
                      Enrolling saves your request to your account. Contact us on WhatsApp to complete payment and get started.
                    </p>
                  )}
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <nav aria-label="More courses" className="container-x mt-20 grid gap-4 sm:grid-cols-2">
        {prev ? (
          <Link href={`/courses/${prev.slug}`} className="glass group flex items-center gap-4 rounded-2xl p-5 transition hover:border-cyan-soft/40">
            <ArrowLeft className="text-cyan-soft transition group-hover:-translate-x-1" />
            <span>
              <span className="block font-display text-[10px] uppercase tracking-[0.25em] text-silver">Previous</span>
              <span className="font-display text-lg font-semibold">{prev.name}</span>
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/courses/${next.slug}`} className="glass group flex items-center justify-end gap-4 rounded-2xl p-5 text-right transition hover:border-cyan-soft/40">
            <span>
              <span className="block font-display text-[10px] uppercase tracking-[0.25em] text-silver">Next</span>
              <span className="font-display text-lg font-semibold">{next.name}</span>
            </span>
            <ArrowRight className="text-cyan-soft transition group-hover:translate-x-1" />
          </Link>
        )}
      </nav>
    </>
  );
}
