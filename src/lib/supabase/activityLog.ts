import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export async function logAdminActivity(params: {
  action: string;
  entity_type: string;
  entity_id?: string;
  details?: Record<string, unknown>;
}) {
  try {
    const supabase = createSupabaseBrowserClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from("activity_logs").insert({
      admin_id: user.id,
      admin_email: user.email,
      action: params.action,
      entity_type: params.entity_type,
      entity_id: params.entity_id || null,
      details: params.details || {},
    });
  } catch {
    // Non-blocking audit log
  }
}
