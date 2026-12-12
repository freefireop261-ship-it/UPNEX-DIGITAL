"use client";

import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2, Lock, LogOut, Mail, User as UserIcon } from "lucide-react";
import { useAuth } from "./AuthProvider";
import { GoogleIcon } from "./Icons";
import { getSupabase } from "@/lib/supabase";
import { friendlyAuthError, validateEmail, validateName, validatePassword } from "@/lib/validation";
import { getCourse } from "@/lib/courses";

type Mode = "signin" | "signup" | "forgot";

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string | null;
  icon: ReactNode;
  autoComplete?: string;
  placeholder?: string;
  trailing?: ReactNode;
}

function Field({ label, name, type = "text", value, onChange, error, icon, autoComplete, placeholder, trailing }: FieldProps) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-display text-[11px] font-medium uppercase tracking-[0.2em] text-silver">
        {label}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-silver/70">{icon}</span>
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          className={`field !pl-11 ${trailing ? "!pr-12" : ""} ${error ? "!border-red-400/70" : ""}`}
        />
        {trailing && <span className="absolute right-2 top-1/2 -translate-y-1/2">{trailing}</span>}
      </div>
      {error && (
        <p id={errId} role="alert" className="mt-1.5 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

function Banner({ kind, children }: { kind: "error" | "success" | "info"; children: ReactNode }) {
  const styles = {
    error: "border-red-400/40 bg-red-500/10 text-red-200",
    success: "border-cyan-soft/40 bg-cyan-soft/10 text-cyan-soft",
    info: "border-amber-300/40 bg-amber-300/10 text-amber-200",
  }[kind];
  const Icon = kind === "success" ? CheckCircle2 : AlertCircle;
  return (
    <div role={kind === "error" ? "alert" : "status"} className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${styles}`}>
      <Icon size={18} className="mt-0.5 shrink-0" />
      <div>{children}</div>
    </div>
  );
}

export default function AuthPanel() {
  const router = useRouter();
  const { user, loading, configured, signOut } = useAuth();
  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<{ name?: string | null; email?: string | null; password?: string | null }>({});
  const [busy, setBusy] = useState<null | "form" | "google" | "signout">(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [enrollSlug, setEnrollSlug] = useState<string | null>(null);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("enroll");
    if (slug && getCourse(slug)) setEnrollSlug(slug);
  }, []);

  const next = enrollSlug ? `/dashboard?enroll=${encodeURIComponent(enrollSlug)}` : "/dashboard";
  const enrollCourse = enrollSlug ? getCourse(enrollSlug) : undefined;

  function switchMode(m: Mode) {
    setMode(m);
    setErrors({});
    setError(null);
    setNotice(null);
  }

  async function google() {
    setError(null);
    setNotice(null);
    const supabase = getSupabase();
    if (!supabase) return setError("Authentication is not configured yet. Add your Supabase keys (see README).");
    setBusy("google");
    const { error: err } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
        queryParams: { prompt: "select_account" },
      },
    });
    if (err) {
      setError(friendlyAuthError(err.message));
      setBusy(null);
    }
    // on success the browser is redirected to Google
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    const supabase = getSupabase();
    if (!supabase) return setError("Authentication is not configured yet. Add your Supabase keys (see README).");

    const next_errors = {
      name: mode === "signup" ? validateName(name) : null,
      email: validateEmail(email),
      password: mode === "forgot" ? null : mode === "signup" ? validatePassword(password) : password ? null : "Please enter your password.",
    };
    setErrors(next_errors);
    if (next_errors.name || next_errors.email || next_errors.password) return;

    setBusy("form");
    try {
      const cleanEmail = email.trim().toLowerCase();
      if (mode === "signin") {
        const { error: err } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
        if (err) throw err;
        router.push(next);
      } else if (mode === "signup") {
        const { data, error: err } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            data: { full_name: name.trim() },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
          },
        });
        if (err) throw err;
        if (data.user && data.user.identities?.length === 0) {
          setError("An account with this email already exists. Try signing in instead.");
        } else if (data.session) {
          router.push(next);
        } else {
          setNotice("Account created! Please check your email and click the confirmation link to finish signing up.");
        }
      } else {
        const { error: err } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (err) throw err;
        setNotice("If an account exists for that email, a password reset link is on its way. Please check your inbox.");
      }
    } catch (err) {
      setError(friendlyAuthError(err instanceof Error ? err.message : "Something went wrong. Please try again."));
    } finally {
      setBusy(null);
    }
  }

  async function doSignOut() {
    setBusy("signout");
    await signOut();
    setBusy(null);
    setNotice("You have been signed out securely.");
  }

  const title = mode === "signin" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset your password";
  const subtitle =
    mode === "signin"
      ? "Sign in to reach your dashboard and courses."
      : mode === "signup"
        ? "Join UPNEX DIGITAL and start your learning journey."
        : "Enter your email and we'll send you a secure reset link.";

  return (
    <section id="account" aria-labelledby="account-heading" className="relative scroll-mt-24 py-20 sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_20%,rgba(47,123,255,0.18),transparent_60%)]" />
      <div className="container-x">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow mb-4">Account Access</p>
          <h2 id="account-heading" className="font-display text-4xl font-bold sm:text-5xl">
            Your <span className="text-gradient">learning space</span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="glass relative mx-auto w-full max-w-lg overflow-hidden rounded-[2rem] p-6 sm:p-9"
        >
          <div aria-hidden="true" className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-soft to-transparent" />

          {loading ? (
            <div className="grid place-items-center py-16" role="status" aria-label="Loading account">
              <Loader2 className="animate-spin text-cyan-soft" />
            </div>
          ) : user ? (
            <div className="space-y-6 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-cyan-soft to-electric font-display text-2xl font-bold text-midnight">
                {(user.user_metadata?.full_name || user.email || "U").toString().charAt(0).toUpperCase()}
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold">You&apos;re signed in</h3>
                <p className="mt-1 break-all text-silver">{user.email}</p>
              </div>
              {notice && <Banner kind="success">{notice}</Banner>}
              <div className="grid gap-3 sm:grid-cols-2">
                <Link href={next} className="btn btn-primary">Open Dashboard</Link>
                <button type="button" onClick={doSignOut} disabled={busy === "signout"} className="btn btn-ghost">
                  {busy === "signout" ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />} Sign Out
                </button>
              </div>
            </div>
          ) : (
            <>
              {mode !== "forgot" && (
                <div role="tablist" aria-label="Account mode" className="mb-7 grid grid-cols-2 rounded-full border border-white/10 bg-white/[0.04] p-1">
                  {(["signin", "signup"] as const).map((m) => (
                    <button
                      key={m}
                      role="tab"
                      type="button"
                      aria-selected={mode === m}
                      onClick={() => switchMode(m)}
                      className={`relative min-h-[44px] rounded-full font-display text-xs font-semibold uppercase tracking-[0.16em] transition ${mode === m ? "text-white" : "text-silver hover:text-white"}`}
                    >
                      {mode === m && <motion.span layoutId="auth-tab" className="absolute inset-0 rounded-full bg-gradient-to-r from-electric to-[#1a56d6] shadow-[0_0_30px_-4px_rgba(47,123,255,0.9)]" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                      <span className="relative">{m === "signin" ? "Sign In" : "Create Account"}</span>
                    </button>
                  ))}
                </div>
              )}

              <AnimatePresence mode="wait">
                <motion.div key={mode} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                  <h3 className="font-display text-2xl font-semibold">{title}</h3>
                  <p className="mb-6 mt-1 text-sm text-silver">{subtitle}</p>

                  {enrollCourse && mode !== "forgot" && (
                    <div className="mb-5">
                      <Banner kind="success">Sign in or create an account to enroll in <strong>{enrollCourse.name}</strong>.</Banner>
                    </div>
                  )}
                  {!configured && (
                    <div className="mb-5">
                      <Banner kind="info">
                        Sign-in is not connected yet. The site owner needs to add the Supabase keys (see README → Supabase setup).
                      </Banner>
                    </div>
                  )}

                  {mode !== "forgot" && (
                    <>
                      <button
                        type="button"
                        onClick={google}
                        disabled={busy !== null || !configured}
                        className="btn w-full !normal-case !tracking-normal !text-[15px] border border-white/20 bg-white !font-semibold text-[#1f1f1f] hover:-translate-y-0.5 hover:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.5)]"
                      >
                        {busy === "google" ? <Loader2 size={18} className="animate-spin" /> : <GoogleIcon className="h-5 w-5" />}
                        Continue with Google
                      </button>
                      <div className="my-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.25em] text-silver/60">
                        <span className="h-px flex-1 bg-white/10" /> or with email <span className="h-px flex-1 bg-white/10" />
                      </div>
                    </>
                  )}

                  <form onSubmit={submit} noValidate className="space-y-4">
                    {mode === "signup" && (
                      <Field label="Full name" name="name" value={name} onChange={setName} error={errors.name} icon={<UserIcon size={17} />} autoComplete="name" placeholder="Your name (optional)" />
                    )}
                    <Field label="Email" name="email" type="email" value={email} onChange={setEmail} error={errors.email} icon={<Mail size={17} />} autoComplete="email" placeholder="you@example.com" />
                    {mode !== "forgot" && (
                      <Field
                        label="Password"
                        name="password"
                        type={show ? "text" : "password"}
                        value={password}
                        onChange={setPassword}
                        error={errors.password}
                        icon={<Lock size={17} />}
                        autoComplete={mode === "signup" ? "new-password" : "current-password"}
                        placeholder={mode === "signup" ? "At least 8 characters" : "Your password"}
                        trailing={
                          <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="grid h-10 w-10 place-items-center rounded-full text-silver hover:text-white">
                            {show ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        }
                      />
                    )}

                    {mode === "signin" && (
                      <div className="text-right">
                        <button type="button" onClick={() => switchMode("forgot")} className="text-sm text-cyan-soft underline-offset-4 hover:underline">
                          Forgot password?
                        </button>
                      </div>
                    )}

                    {error && <Banner kind="error">{error}</Banner>}
                    {notice && <Banner kind="success">{notice}</Banner>}

                    <button type="submit" disabled={busy !== null || !configured} className="btn btn-primary w-full !min-h-[54px]">
                      {busy === "form" && <Loader2 size={18} className="animate-spin" />}
                      {mode === "signin" ? "Sign In" : mode === "signup" ? "Create Account" : "Send Reset Link"}
                    </button>
                  </form>

                  {mode === "forgot" && (
                    <button type="button" onClick={() => switchMode("signin")} className="mt-5 w-full text-center text-sm text-silver hover:text-white">
                      ← Back to sign in
                    </button>
                  )}
                </motion.div>
              </AnimatePresence>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
