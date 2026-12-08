import type { Metadata } from "next";
import { AdminPage } from "../_components/admin-page";

export const metadata: Metadata = { title: "Profil toko" };

export default function AdminStorePage() {
  return <AdminPage title="Profil toko" />;
}
