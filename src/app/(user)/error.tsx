"use client";

import { Button } from "@/components/ui/button";

export default function BuyerError({ retry }: { retry: () => void }) {
  return (
    <section className="grid justify-items-start gap-3 rounded-card border border-border bg-card p-6">
      <h1 className="text-xl font-bold">Halaman tidak dapat dimuat</h1>
      <p role="alert" className="text-sm text-muted-foreground">
        Terjadi gangguan saat memuat halaman. Coba lagi sebentar lagi.
      </p>
      <Button onClick={retry}>Coba lagi</Button>
    </section>
  );
}
