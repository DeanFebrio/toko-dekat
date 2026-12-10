import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Discovery() {
  return (
    <section className="grid gap-2 rounded-panel bg-accent p-4 md:grid-cols-[1fr_auto] md:items-end md:gap-x-6 md:p-6">
      <div className="space-y-1 md:col-span-2">
        <h1 className="text-xl leading-7 font-bold tracking-tight text-balance md:text-2xl">
          Temukan toko di sekitarmu
        </h1>
        <p className="text-xs leading-[18px] text-muted-foreground md:text-sm">
          Pesan dari UMKM Kemanggisan. Ambil di toko.
        </p>
      </div>
      <form
        action="/cari"
        role="search"
        className="flex min-w-0 items-end gap-2"
      >
        <div className="min-w-0 flex-1">
          <label
            htmlFor="cari-katalog"
            className="mb-1 block text-xs font-semibold"
          >
            Cari produk atau toko
          </label>
          <div className="relative">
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
              placeholder="Contoh: Kaus katun"
              aria-describedby="discovery-status"
              className="pl-10"
            />
          </div>
        </div>
        <Button
          type="submit"
          variant="outline"
          size="lg"
          aria-describedby="discovery-status"
        >
          Cari
        </Button>
      </form>
      <Link
        href="/peta"
        aria-describedby="discovery-status"
        className={buttonVariants({ variant: "map", size: "lg" })}
      >
        <Icon name="map" className="text-[20px]!" /> Buka peta
      </Link>
      <p
        id="discovery-status"
        className="text-xs text-muted-foreground md:col-span-2"
      >
        Pencarian dan peta masih disiapkan.
      </p>
    </section>
  );
}
