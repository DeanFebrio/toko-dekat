import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Discovery() {
  return (
    <section className="grid gap-3 rounded-panel bg-accent p-4 md:grid-cols-[1fr_auto] md:items-end md:gap-x-6 md:p-6">
      <div className="space-y-1 md:col-span-2">
        <h1 className="text-xl leading-7 font-bold tracking-tight text-balance md:text-2xl">
          Temukan toko di sekitarmu
        </h1>
        <p className="text-xs leading-[18px] text-muted-foreground md:text-sm">
          Belanja dari UMKM Kemanggisan, bayar per toko, ambil langsung.
        </p>
      </div>
      <form action="/cari" role="search" className="grid gap-1">
        <label htmlFor="cari-katalog" className="sr-only">
          Cari produk atau toko
        </label>
        <div className="relative flex gap-2">
          <Icon
            name="search"
            className="pointer-events-none absolute top-3.5 left-3 text-[20px]! text-muted-foreground"
          />
          <Input
            id="cari-katalog"
            type="search"
            name="q"
            maxLength={80}
            required
            placeholder="Cari produk atau toko"
            className="pl-10"
          />
          <Button type="submit" variant="outline" size="lg">
            Cari
          </Button>
        </div>
      </form>
      <Link
        href="/peta"
        className={buttonVariants({ variant: "map", size: "lg" })}
      >
        <Icon name="map" className="text-[20px]!" /> Buka peta
      </Link>
    </section>
  );
}
