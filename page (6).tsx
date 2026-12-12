"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CalendarDays, CheckCircle2, Clock3, Loader2, LogOut, Mail, ShieldCheck, Trash2, UserCircle2 } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import EnrollButton from "@/components/EnrollButton";
import CourseArt from "@/components/CourseArt";
import { COURSES, formatPrice, getCourse } from "@/lib/courses";
import { getSupabase } from "@/lib/supabase";
import { friendlyAuthError, validateName, validatePassword } from "@/lib/validation";

const EASE = [0.22, 1, 0.36, 1] as const;

function Card({ title, icon, children, id }: { title: string; icon: React.ReactNode; children: React.ReactNode; id?: string }) {
  return (
    <motion.section
      id={id}
      aria-labelledby={`${id}-h`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: EASE }}
      className="glass scroll-mt-28 rounded-3xl p-6 sm:p-8"
    >
      <h2 id={`${id}-h`} className="mb-6 flex items-center gap-3 font-display text-xl font-semibold">
        <span className="grid h-10 w-10 place-items-center rounded-xl border border-electric/40 bg-electric/15 text-cyan-soft">{icon}</span>
        {title}
      </h2>
      {children}
    </motion.section>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, configured, enrollments, enrollmentsLoading, enroll, unenroll, signOut } = useAuth();

  const [name, setName] = useState("");
  const [nameMsg, setNameMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [savingName, setSavingName] = useState(false);

  const [pw, setPw] = useState("");
  const [pwMsg, setPwMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [savingPw, setSavingPw] = useState(false);

  const [signingOut, setSigningOut] = useState(false);
  const [enrollNote, setEnrollNote] = useState<string | null>(null);
  const autoEnrolled = useRef(false);

  // protect the route
  useEffect(() => {
    if (!loading && !user) router.replace("/connect#account");
  }, [loading, user, router]);

  useEffect(() => {
    if (user) setName((user.user_metadata?.full_name as string) || (user.user_metadata?.name as string) || "");
  }, [user]);

  // finish an enrollment started before sign-in (?enroll=slug)
  useEffect(() => {
    if (!user || autoEnrolled.current) return;
    const slug = new URLSearchParams(window.location.search).get("enroll");
    if (!slug) return;
    autoEnrolled.current = true;
    const course = getCourse(slug);
    window.history.replaceState(null, "", "/dashboard");
    if (!course) return;
    enroll(slug).then((res) => {
      setEnrollNote(
        !res.ok
          ? (res.error ?? "Could not complete enrollment.")
          : res.status === "enrolled"
            ? `You're enrolled in ${course.name}.`
            : `Your request for ${course.name} is saved. Message us on WhatsApp to complete payment.`,
      );
    });
  }, [user, enroll]);

  if (loading || !user) {
    return (
      <div className="grid min-h-[100svh] place-items-center" role="status" aria-label="Loading dashboard">
        <Loader2 className="animate-spin text-cyan-soft" size={32} />
      </div>
    );
  }

  const provider = (user.app_metadata?.provider as string | undefined) ?? "email";
  const displayName = name.trim() || (user.user_metadata?.full_name as string) || user.email?.split("@")[0] || "Learner";
  const memberSince = user.created_at ? new Date(user.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "—";
  const enrolledSlugs = new Set(enrollments.map((e) => e.course_slug));
  const available = COURSES.filter((c) => !enrolledSlugs.has(c.slug));

  async function saveName(e: FormEvent) {
    e.preventDefault();
    setNameMsg(null);
    const v = validateName(name);
    if (v) return setNameMsg({ kind: "error", text: v });
    const supabase = getSupabase();
    if (!supabase || !user) return;
    setSavingName(true);
    const { error } = await supabase.auth.updateUser({ data: { full_name: name.trim() } });
    if (error) setNameMsg({ kind: "error", text: friendlyAuthError(error.message) });
    else {
      await supabase.from("profiles").upsert({ id: user.id, full_name: name.trim() });
      setNameMsg({ kind: "ok", text: "Profile updated." });
    }
    setSavingName(false);
  }

  async function savePassword(e: FormEvent) {
    e.preventDefault();
    setPwMsg(null);
    const v = validatePassword(pw);
    if (v) return setPwMsg({ kind: "error", text: v });
    const supabase = getSupabase();
    if (!supabase) return;
    setSavingPw(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    if (error) setPwMsg({ kind: "error", text: friendlyAuthError(error.message) });
    else {
      setPw("");
      setPwMsg({ kind: "ok", text: "Password updated." });
    }
    setSavingPw(false);
  }

  async function doSignOut() {
    setSigningOut(true);
    await signOut();
    router.replace("/connect#account");
  }

  return (
    <div className="container-x pb-10 pt-32 sm:pt-40">
      <motion.header initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-4">Your Dashboard</p>
          <h1 className="font-display text-[clamp(2.2rem,6vw,4.2rem)] font-bold leading-[1.05] tracking-tight">
            Welcome, <span className="text-gradient break-words">{displayName}</span>
          </h1>
          <p className="mt-3 flex items-center gap-2 break-all text-silver"><Mail size={16} className="shrink-0" /> {user.email}</p>
        </div>
        <button type="button" onClick={doSignOut} disabled={signingOut} className="btn btn-ghost">
          {signingOut ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />} Sign Out
        </button>
      </motion.header>

      {!configured && <p role="alert" className="mb-6 text-amber-200">Supabase is not configured.</p>}
      {enrollNote && (
        <p role="status" className="mb-8 flex items-start gap-3 rounded-2xl border border-cyan-soft/40 bg-cyan-soft/10 px-5 py-4 text-cyan-soft">
          <CheckCircle2 size={20} className="mt-0.5 shrink-0" /> {enrollNote}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <Card id="profile" title="Account profile" icon={<UserCircle2 size={20} />}>
            <dl className="mb-6 grid gap-4 text-sm">
              <div><dt className="text-silver">Email</dt><dd className="mt-0.5 break-all font-medium">{user.email}</dd></div>
              <div><dt className="text-silver">Sign-in method</dt><dd className="mt-0.5 font-medium capitalize">{provider === "google" ? "Google" : "Email & password"}</dd></div>
              <div><dt className="flex items-center gap-1.5 text-silver"><CalendarDays size={14} /> Member since</dt><dd className="mt-0.5 font-medium">{memberSince}</dd></div>
            </dl>
            <form onSubmit={saveName} noValidate className="space-y-3">
              <label htmlFor="dash-name" className="block font-display text-[11px] uppercase tracking-[0.2em] text-silver">Display name</label>
              <input id="dash-name" className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" />
              <button type="submit" disabled={savingName} className="btn btn-primary w-full">
                {savingName && <Loader2 size={16} className="animate-spin" />} Save profile
              </button>
              {nameMsg && <p role={nameMsg.kind === "error" ? "alert" : "status"} className={`text-sm ${nameMsg.kind === "error" ? "text-red-300" : "text-cyan-soft"}`}>{nameMsg.text}</p>}
            </form>
          </Card>

          <Card id="settings" title="Account settings" icon={<ShieldCheck size={20} />}>
            <form onSubmit={savePassword} noValidate className="space-y-3">
              <label htmlFor="dash-pw" className="block font-display text-[11px] uppercase tracking-[0.2em] text-silver">
                {provider === "google" ? "Set a password (optional)" : "Change password"}
              </label>
              <input id="dash-pw" type="password" className="field" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" placeholder="At least 8 characters" />
              <button type="submit" disabled={savingPw} className="btn btn-ghost w-full">
                {savingPw && <Loader2 size={16} className="animate-spin" />} Update password
              </button>
              {pwMsg && <p role={pwMsg.kind === "error" ? "alert" : "status"} className={`text-sm ${pwMsg.kind === "error" ? "text-red-300" : "text-cyan-soft"}`}>{pwMsg.text}</p>}
            </form>
            <div className="mt-6 border-t border-white/10 pt-6">
              <button type="button" onClick={doSignOut} disabled={signingOut} className="btn btn-ghost w-full">
                {signingOut ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />} Sign Out
              </button>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card id="enrollments" title="My courses" icon={<CheckCircle2 size={20} />}>
            {enrollmentsLoading && enrollments.length === 0 ? (
              <div className="grid place-items-center py-10"><Loader2 className="animate-spin text-cyan-soft" /></div>
            ) : enrollments.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-white/15 p-6 text-center text-silver">
                You haven&apos;t enrolled in any course yet. Pick one below to begin.
              </p>
            ) : (
              <ul className="space-y-3">
                {enrollments.map((en) => {
                  const c = getCourse(en.course_slug);
                  if (!c) return null;
                  return (
                    <li key={en.course_slug} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                      <CourseArt art={c.art} accent={c.accent} uid={`enr-${c.slug}`} className="h-16 w-24 shrink-0 rounded-xl" />
                      <div className="min-w-0 flex-1">
                        <Link href={`/courses/${c.slug}`} className="block truncate font-display text-lg font-semibold hover:text-cyan-soft">{c.name}</Link>
                        <p className={`flex items-center gap-1.5 text-xs ${en.status === "enrolled" ? "text-cyan-soft" : "text-amber-200"}`}>
                          {en.status === "enrolled" ? <CheckCircle2 size={13} /> : <Clock3 size={13} />}
                          {en.status === "enrolled" ? "Enrolled" : "Request saved — complete payment via WhatsApp"}
                        </p>
                      </div>
                      <button type="button" onClick={() => unenroll(c.slug)} aria-label={`Remove ${c.name}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-silver transition hover:bg-red-500/15 hover:text-red-300">
                        <Trash2 size={17} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          <Card id="available" title="Available courses" icon={<UserCircle2 size={20} />}>
            {available.length === 0 ? (
              <p className="text-silver">You&apos;ve added every course. Great work!</p>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {available.map((c) => (
                  <li key={c.slug} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-xs uppercase tracking-[0.2em] text-silver">{c.category}</p>
                        <Link href={`/courses/${c.slug}`} className="font-display text-lg font-semibold hover:text-cyan-soft">{c.name}</Link>
                      </div>
                      <span className={`font-display font-bold ${c.price === 0 ? "text-cyan-soft" : ""}`}>{formatPrice(c.price)}</span>
                    </div>
                    <EnrollButton slug={c.slug} variant="ghost" />
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
