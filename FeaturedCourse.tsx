"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Gift } from "lucide-react";
import CourseArt from "./CourseArt";
import EnrollButton from "./EnrollButton";
import type { Course } from "@/lib/courses";

export default function FeaturedCourse({ course }: { course: Course }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
      aria-label={`Free course: ${course.name}`}
    >
      <div aria-hidden="true" className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-cyan-soft via-electric to-transparent opacity-70 blur-[1px]" />
      <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[3rem] bg-cyan-soft/10 blur-3xl" />
      <div className="relative grid overflow-hidden rounded-[2rem] bg-[#050b1c] lg:grid-cols-[1.1fr_1fr]">
        <div className="relative min-h-[260px] lg:min-h-[420px]">
          <CourseArt art={course.art} accent={course.accent} uid="featured" className="absolute inset-0 h-full w-full" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#050b1c] via-transparent to-transparent lg:bg-gradient-to-r" />
          <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-cyan-soft px-4 py-2 font-display text-[11px] font-bold uppercase tracking-[0.24em] text-midnight shadow-[0_0_40px_rgba(111,227,255,0.7)]">
            <Gift size={14} /> Free Course
          </span>
        </div>
        <div className="flex flex-col justify-center gap-6 p-7 sm:p-12">
          <div>
            <p className="eyebrow mb-3">{course.category}</p>
            <h3 className="font-display text-4xl font-bold leading-tight sm:text-5xl">{course.name}</h3>
          </div>
          <p className="text-[17px] leading-relaxed text-silver">{course.description}</p>
          <div className="flex items-end gap-4">
            <p className="font-display text-6xl font-bold text-gradient" aria-label="Price: free">FREE</p>
            <p className="pb-2 text-sm uppercase tracking-[0.2em] text-silver">No cost to enroll</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link href={`/courses/${course.slug}`} className="btn btn-ghost" aria-label={`Explore ${course.name}`}>
              Explore Course <ArrowUpRight size={16} />
            </Link>
            <EnrollButton slug={course.slug} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
