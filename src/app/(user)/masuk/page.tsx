import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/shared/route-placeholder";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Masuk" };

export default async function SignInPage() {
  const supabase = await createSupabaseServerClient();
  const session = supabase ? await supabase.auth.getUser() : null;
  return (
    <RoutePlaceholder
      title="Masuk"
      description={
        session?.data.user
          ? "Sesi akun aktif."
          : supabase
            ? "Form masuk masih disiapkan."
            : "Supabase belum terhubung. Form masuk masih disiapkan."
      }
    />
  );
}
