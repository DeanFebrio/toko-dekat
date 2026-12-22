"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createSupabaseActionClient } from "@/lib/supabase/server";
import { safeNextPath } from "./next-path";

export type SignInState = { message: string; email: string };

const credentials = z.object({
  intent: z.enum(["masuk", "daftar"]).catch("masuk"),
  email: z.email().max(254),
  password: z.string().min(8).max(72),
  next: z.unknown().transform(safeNextPath),
});

export async function signIn(
  _previous: SignInState,
  formData: FormData,
): Promise<SignInState> {
  const email = String(formData.get("email") ?? "").trim();
  const parsed = credentials.safeParse({
    intent: formData.get("intent"),
    email,
    password: formData.get("password"),
    next: formData.get("next"),
  });
  if (!parsed.success)
    return {
      email,
      message: "Masukkan email yang valid dan kata sandi minimal 8 karakter.",
    };

  const supabase = await createSupabaseActionClient();
  if (!supabase)
    return { email, message: "Supabase belum terhubung. Hubungi pengelola." };

  const { intent, password, next } = parsed.data;
  if (intent === "daftar") {
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password,
    });
    if (error) {
      if (error.code === "user_already_exists")
        return { email, message: "Email sudah terdaftar. Silakan masuk." };
      console.error(error);
      return { email, message: "Akun belum dapat dibuat. Coba lagi." };
    }
    if (!data.session)
      return {
        email,
        message: "Akun dibuat. Buka email konfirmasi, lalu masuk kembali.",
      };
  } else {
    const { error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password,
    });
    if (error) {
      if (error.code === "invalid_credentials")
        return { email, message: "Email atau kata sandi salah." };
      console.error(error);
      return { email, message: "Belum dapat masuk. Coba lagi sebentar lagi." };
    }
  }
  redirect(next);
}

export async function signOut() {
  const supabase = await createSupabaseActionClient();
  if (supabase) {
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) console.error(error);
  }
  redirect("/masuk");
}
