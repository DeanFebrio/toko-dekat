import type { Metadata } from "next";
import Link from "next/link";
import { RoutePlaceholder } from "@/components/shared/route-placeholder";
import { Button, buttonVariants } from "@/components/ui/button";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { signOut } from "./actions";
import { SignInForm } from "./_components/sign-in-form";
import { safeNextPath } from "./next-path";

export const metadata: Metadata = { title: "Masuk" };

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const next = safeNextPath((await searchParams).next);
  const supabase = await createSupabaseServerClient();
  if (!supabase)
    return (
      <RoutePlaceholder
        title="Masuk"
        description="Supabase belum terhubung. Pengelola perlu menyiapkan koneksi akun."
      />
    );

  const { data } = await supabase.auth.getUser();
  if (data.user)
    return (
      <section className="grid max-w-md justify-items-start gap-4 rounded-card border border-border bg-card p-6">
        <div className="space-y-1">
          <h1 className="text-xl font-bold tracking-tight">Kamu sudah masuk</h1>
          <p className="text-sm wrap-break-word text-muted-foreground">
            Masuk sebagai{" "}
            <span className="font-semibold text-foreground">
              {data.user.email}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={next} className={buttonVariants()}>
            Lanjutkan
          </Link>
          <form action={signOut}>
            <Button type="submit" variant="outline">
              Keluar
            </Button>
          </form>
        </div>
      </section>
    );

  return (
    <section className="grid max-w-md gap-4 rounded-card border border-border bg-card p-6">
      <div className="space-y-1">
        <h1 className="text-xl font-bold tracking-tight">Masuk</h1>
        <p className="text-sm text-muted-foreground">
          Masuk untuk memesan dan memantau pesananmu.
        </p>
      </div>
      <SignInForm next={next} />
    </section>
  );
}
