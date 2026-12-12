"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { getCourse } from "@/lib/courses";

export type EnrollmentStatus = "enrolled" | "requested";
export interface Enrollment {
  course_slug: string;
  status: EnrollmentStatus;
  created_at?: string;
}

interface EnrollResult {
  ok: boolean;
  status?: EnrollmentStatus;
  error?: string;
}

interface AuthState {
  user: User | null;
  session: Session | null;
  loading: boolean;
  configured: boolean;
  enrollments: Enrollment[];
  enrollmentsLoading: boolean;
  enroll: (slug: string) => Promise<EnrollResult>;
  unenroll: (slug: string) => Promise<EnrollResult>;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [enrollmentsLoading, setEnrollmentsLoading] = useState(false);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) {
      setLoading(false);
      return;
    }
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      if (!active) return;
      setSession(s);
      setLoading(false);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const user = session?.user ?? null;
  const userId = user?.id;

  const loadEnrollments = useCallback(async () => {
    const supabase = getSupabase();
    if (!supabase || !userId) {
      setEnrollments([]);
      return;
    }
    setEnrollmentsLoading(true);
    const { data, error } = await supabase
      .from("enrollments")
      .select("course_slug,status,created_at")
      .order("created_at", { ascending: false });
    if (!error && data) setEnrollments(data as Enrollment[]);
    setEnrollmentsLoading(false);
  }, [userId]);

  useEffect(() => {
    void loadEnrollments();
  }, [loadEnrollments]);

  const enroll = useCallback(
    async (slug: string): Promise<EnrollResult> => {
      const supabase = getSupabase();
      const course = getCourse(slug);
      if (!supabase || !userId || !course) return { ok: false, error: "Please sign in first." };
      const status: EnrollmentStatus = course.price === 0 ? "enrolled" : "requested";
      const { error } = await supabase
        .from("enrollments")
        .upsert(
          { user_id: userId, course_slug: slug, status },
          { onConflict: "user_id,course_slug", ignoreDuplicates: true },
        );
      if (error) {
        const hint = /relation .* does not exist|schema cache/i.test(error.message)
          ? "The database tables are not set up yet. Run supabase/schema.sql (see README)."
          : error.message;
        return { ok: false, error: hint };
      }
      await loadEnrollments();
      return { ok: true, status };
    },
    [userId, loadEnrollments],
  );

  const unenroll = useCallback(
    async (slug: string): Promise<EnrollResult> => {
      const supabase = getSupabase();
      if (!supabase || !userId) return { ok: false, error: "Please sign in first." };
      const { error } = await supabase.from("enrollments").delete().eq("course_slug", slug);
      if (error) return { ok: false, error: error.message };
      await loadEnrollments();
      return { ok: true };
    },
    [userId, loadEnrollments],
  );

  const signOut = useCallback(async () => {
    const supabase = getSupabase();
    if (supabase) await supabase.auth.signOut();
    setSession(null);
    setEnrollments([]);
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      user,
      session,
      loading,
      configured: isSupabaseConfigured,
      enrollments,
      enrollmentsLoading,
      enroll,
      unenroll,
      signOut,
    }),
    [user, session, loading, enrollments, enrollmentsLoading, enroll, unenroll, signOut],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth(): AuthState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used inside <AuthProvider>");
  return v;
}
