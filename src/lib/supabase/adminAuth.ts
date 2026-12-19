import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface AdminProfile {
  id: string;
  email: string;
  full_name: string;
  role: "super_admin" | "admin" | "editor";
  is_active: boolean;
  avatar_url?: string | null;
}

export async function requireServerAdmin(): Promise<{
  userId: string;
  email: string;
  profile: AdminProfile;
} | null> {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: profile, error } = await supabase
      .from("admin_profiles")
      .select("id, email, full_name, role, is_active, avatar_url")
      .eq("id", user.id)
      .eq("is_active", true)
      .single();

    if (error || !profile) return null;
    return {
      userId: user.id,
      email: user.email || profile.email,
      profile: profile as AdminProfile,
    };
  } catch {
    return null;
  }
}
