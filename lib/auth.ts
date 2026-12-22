import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type UserRole = "super_admin" | "nazim" | "teacher" | "parent";

export interface UserProfile {
  id: string;
  full_name: string;
  role: UserRole;
  phone: string | null;
  preferred_lang: "ur" | "en" | "ar";
  is_active: boolean;
}

export async function getCurrentProfile(): Promise<UserProfile | null> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, role, phone, preferred_lang, is_active")
    .eq("id", user.id)
    .single();

  if (!profile || !profile.is_active) return null;
  return profile as UserProfile;
}

export async function requireRole(allowedRoles: UserRole[]): Promise<UserProfile> {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");
  if (!allowedRoles.includes(profile.role)) {
    redirect(getDashboardPath(profile.role));
  }
  return profile;
}

export function getDashboardPath(role: UserRole): string {
  switch (role) {
    case "super_admin":
      return "/dashboard/admin";
    case "nazim":
      return "/dashboard/nazim";
    case "teacher":
      return "/dashboard/teacher";
    case "parent":
      return "/dashboard/parent";
  }
}
