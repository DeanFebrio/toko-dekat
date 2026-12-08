import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function readAdminAccess() {
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return "setup";

    const { data, error } = await supabase.auth.getUser();
    if (error && error.name !== "AuthSessionMissingError") return "error";
    if (!data.user) return "sign-in";

    const { data: memberships, error: membershipError } = await supabase
      .from("store_members")
      .select("store_id")
      .eq("user_id", data.user.id)
      .limit(1);

    if (membershipError) return "error";
    return memberships.length ? "member" : "no-membership";
  } catch {
    return "error";
  }
}
