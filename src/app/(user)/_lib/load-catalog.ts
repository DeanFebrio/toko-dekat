import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import type { Catalog } from "./catalog";
import { readCatalog } from "./read-catalog";

export type LoadedCatalog = { catalog: Catalog; isPreview: boolean };

/**
 * Returns null when Supabase is not configured outside development.
 * Every page reads the whole catalog: the pilot has at most two stores.
 */
export const loadCatalog = cache(async (): Promise<LoadedCatalog | null> => {
  await connection();
  const catalog = await readCatalog();
  if (catalog) return { catalog, isPreview: false };
  if (process.env.NODE_ENV !== "development") return null;

  const { catalogFixture } = await import("./catalog-fixture");
  return { catalog: catalogFixture, isPreview: true };
});
