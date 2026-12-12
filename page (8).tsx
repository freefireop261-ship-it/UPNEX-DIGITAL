"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, Lock } from "lucide-react";
import { getSupabase } from "@/lib/supabase";
import { friendlyAuthError, validatePassword } from "@/lib/validation";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [ready, setReady] = useState<"checking" | "ok" | "invalid">("checking");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) {
      setReady("invalid");
      return;
    }
    let active = true;
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (active && session && (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN")) setReady("ok");
    });
    // the recovery link carries a code that the client exchanges automatically
    supabase.auth.getSession().then(({ data }) => {
      if (active) setReady(data.session ? "ok" : "invalid");
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const v = validatePassword(password);
    if (v) return setError(v);
    if (password !== confirm) return setError("The two passwords don't match.");
    const supabase = getSupabase();
    if (!supabase) return;
    setBusy(true);
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) return setError(friendlyAuthError(err.message));
    setDone(true);
    window.setTimeout(() => router.replace("/dashboard"), 1800);
  }

  return (
    <div className="grid min-h-[100svh] place-items-center px-5 pt-20">
      <div className="glass w-full max-w-md rounded-[2rem] p-8 sm:p-10">
        {ready === "checking" && (
          <div className="grid place-items-center py-10" role="status"><Loader2 className="animate-spin text-cyan-soft" size={32} /></div>
        )}
        {ready === "invalid" && (
          <div className="text-center">
            <h1 className="font-display text-2xl font-semibold">Reset link not valid</h1>
            <p className="mt-3 text-silver">This password reset link is invalid or has expired. Please request a new one.</p>
            <Link href="/connect#account" className="btn btn-primary mt-8">Back to sign in</Link>
          </div>
        )}
        {ready === "ok" && !done && (
          <form onSubmit={submit} noValidate className="space-y-4">
            <h1 className="font-display text-2xl font-semibold">Choose a new password</h1>
            <p className="text-sm text-silver">Use at least 8 characters with a letter and a number.</p>
            <div>
              <label htmlFor="np" className="mb-2 block font-display text-[11px] uppercase tracking-[0.2em] text-silver">New password</label>
              <div className="relative">
                <Lock size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/70" />
                <input id="np" type="password" autoComplete="new-password" className="field !pl-11" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </div>
            <div>
              <label htmlFor="cp" className="mb-2 block font-display text-[11px] uppercase tracking-[0.2em] text-silver">Confirm password</label>
              <div className="relative">
                <Lock size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-silver/70" />
                <input id="cp" type="password" autoComplete="new-password" className="field !pl-11" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
              </div>
            </div>
            {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
            <button type="submit" disabled={busy} className="btn btn-primary w-full">
              {busy && <Loader2 size={16} className="animate-spin" />} Update password
            </button>
          </form>
        )}
        {done && (
          <div className="text-center" role="status">
            <CheckCircle2 className="mx-auto mb-4 text-cyan-soft" size={40} />
            <h1 className="font-display text-2xl font-semibold">Password updated</h1>
            <p className="mt-2 text-silver">Taking you to your dashboard…</p>
          </div>
        )}
      </div>
    </div>
  );
}
