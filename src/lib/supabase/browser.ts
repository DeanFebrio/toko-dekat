"use client";

import { createBrowserClient } from "@supabase/ssr";
import { supabaseConfig } from "./config";
import type { Database } from "./database.types";

export function createSupabaseBrowserClient() {
  const config = supabaseConfig();
  return config ? createBrowserClient<Database>(config.url, config.key) : null;
}
