"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2 } from "lucide-react";
import { getSupabase } from "@/lib/supabase";
import { friendlyAuthError } from "@/lib/validation";

/**
 * OAuth / email-confirmation landing page.
 * The Supabase client (PKCE) exchanges the ?code= for a session automatically; we wait for it, then continue.
 */
export default function AuthCallbackPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    const hash = new URLSearchParams(url.hash.replace(/^#/, ""));
    const err = url.searchParams.get("error_description") || hash.get("error_description") || url.searchParams.get("error");
    const rawNext = url.searchParams.get("next") || "/dashboard";
    // only allow same-site relative paths
    const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/dashboard";

    if (err) {
      setError(friendlyAuthError(err));
      return;
    }
    const supabase = getSupabase();
    if (!supabase) {
      setError("Authentication is not configured. Add your Supabase keys (see README).");
      return;
    }

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      router.replace(next);
    };
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (session && (event === "SIGNED_IN" || event === "INITIAL_SESSION" || event === "TOKEN_REFRESHED")) finish();
    });
    supabase.auth.getSession().then(({ data, error: e }) => {
      if (e) setError(friendlyAuthError(e.message));
      else if (data.session) finish();
    });
    const timeout = window.setTimeout(() => {
      if (!done) setError("We couldn't complete sign-in. The link may have expired — please try again.");
    }, 12000);
    return () => {
      sub.subscription.unsubscribe();
      window.clearTimeout(timeout);
    };
  }, [router]);

  return (
    <div className="grid min-h-[100svh] place-items-center px-5">
      <div className="glass max-w-md rounded-3xl p-10 text-center">
        {error ? (
          <>
            <AlertCircle className="mx-auto mb-4 text-red-300" size={36} />
            <h1 className="font-display text-2xl font-semibold">Sign-in problem</h1>
            <p role="alert" className="mt-3 text-silver">{error}</p>
            <Link href="/connect#account" className="btn btn-primary mt-8">Back to sign in</Link>
          </>
        ) : (
          <div role="status">
            <Loader2 className="mx-auto mb-4 animate-spin text-cyan-soft" size={36} />
            <h1 className="font-display text-2xl font-semibold">Signing you in…</h1>
            <p className="mt-2 text-silver">Just a moment while we secure your session.</p>
          </div>
        )}
      </div>
    </div>
  );
}
