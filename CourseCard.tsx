"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import CourseArt from "./CourseArt";
import EnrollButton from "./EnrollButton";
import { formatPrice, type Course } from "@/lib/courses";

export default function CourseCard({ course, index = 0 }: { course: Course; index?: number }) {
  const free = course.price === 0;
  const [a, b] = course.accent;
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group glass relative flex h-full flex-col overflow-hidden rounded-3xl"
      style={{ boxShadow: `0 30px 80px -50px ${a}` }}
    >
      <Link href={`/courses/${course.slug}`} className="relative block aspect-[5/3] overflow-hidden" tabIndex={-1} aria-hidden="true">
        <CourseArt art={course.art} accent={course.accent} uid={`card-${course.slug}`} className="h-full w-full transition duration-700 group-hover:scale-110" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060d22] via-transparent to-transparent" />
        <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition duration-700 group-hover:translate-x-[420%] group-hover:opacity-100" />
      </Link>

      <div className="absolute left-4 top-4 flex gap-2">
        <span className="rounded-full border border-white/15 bg-midnight/70 px-3 py-1 font-display text-[10px] font-medium uppercase tracking-[0.2em] text-silver backdrop-blur">
          {course.category}
        </span>
      </div>
      <span
        className={`absolute right-4 top-4 rounded-full px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.2em] ${
          free ? "bg-cyan-soft text-midnight" : "border border-electric/50 bg-electric/20 text-white"
        }`}
      >
        {free ? "Free" : "Paid"}
      </span>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl font-semibold leading-tight">{course.name}</h3>
          <p className="shrink-0 font-display text-2xl font-bold" style={{ color: free ? "#6FE3FF" : "#fff" }} aria-label={`Price ${formatPrice(course.price)}`}>
            {formatPrice(course.price)}
          </p>
        </div>
        <p className="flex-1 text-[15px] leading-relaxed text-silver">{course.description}</p>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <Link href={`/courses/${course.slug}`} className="btn btn-ghost btn-sm w-full" aria-label={`Explore ${course.name}`}>
            Explore Course <ArrowUpRight size={16} />
          </Link>
          <EnrollButton slug={course.slug} compact />
        </div>
      </div>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${a}, ${b}, transparent)` }} />
    </motion.article>
  );
}
