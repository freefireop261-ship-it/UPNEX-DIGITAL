"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, Sparkles } from "lucide-react";
import { useAuth } from "./AuthProvider";
import { getCourse } from "@/lib/courses";

export default function EnrollButton({
  slug,
  variant = "primary",
  className = "",
  compact = false,
}: {
  slug: string;
  variant?: "primary" | "ghost";
  className?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const { user, loading, configured, enrollments, enroll } = useAuth();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; kind: "ok" | "error" } | null>(null);

  const existing = enrollments.find((e) => e.course_slug === slug);
  const course = getCourse(slug);

  async function onClick() {
    setMessage(null);
    if (!user) {
      router.push(`/connect?enroll=${encodeURIComponent(slug)}#account`);
      return;
    }
    setBusy(true);
    const res = await enroll(slug);
    setBusy(false);
    if (!res.ok) {
      setMessage({ text: res.error ?? "Something went wrong. Please try again.", kind: "error" });
      return;
    }
    setMessage({
      kind: "ok",
      text:
        res.status === "enrolled"
          ? "You're enrolled in this free course. Find it in your dashboard."
          : "Your enrollment request is saved. Message us on WhatsApp to complete payment.",
    });
  }

  const style = `${variant === "primary" ? "btn btn-primary" : "btn btn-ghost"}${compact ? " btn-sm" : ""}`;

  if (existing) {
    return (
      <div className={className}>
        <span className={`btn btn-ghost w-full cursor-default !border-cyan-soft/40 !text-cyan-soft${compact ? " btn-sm" : ""}`} role="status">
          <Check size={16} /> {existing.status === "enrolled" ? "Enrolled" : "Request saved"}
        </span>
        {message && <p role="status" className="mt-2 text-xs text-silver">{message.text}</p>}
      </div>
    );
  }

  return (
    <div className={className}>
      <button
        type="button"
        onClick={onClick}
        disabled={busy || loading || (!configured && !!user)}
        className={`${style} w-full`}
        aria-label={`Enroll now in ${course?.name ?? "this course"}`}
      >
        {busy ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
        {busy ? "Enrolling…" : "Enroll Now"}
      </button>
      {message && (
        <p role={message.kind === "error" ? "alert" : "status"} className={`mt-2 text-xs ${message.kind === "error" ? "text-red-300" : "text-cyan-soft"}`}>
          {message.text}
        </p>
      )}
    </div>
  );
}
