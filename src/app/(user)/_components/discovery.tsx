import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { buttonVariants } from "@/components/ui/button";
import { Awning } from "./awning";
import { SearchForm } from "./search-form";

export function Discovery() {
  return (
    <section className="overflow-hidden rounded-panel bg-accent">
      <Awning />
      <div className="grid gap-4 p-4 md:p-6">
        <div className="space-y-1">
          <h1 className="text-xl leading-7 font-bold tracking-tight text-balance md:text-2xl">
            Temukan toko di sekitarmu
          </h1>
          <p className="text-sm text-muted-foreground">
            Lihat produk UMKM Kemanggisan, lalu ambil langsung di toko.
          </p>
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <div className="min-w-0 flex-1 md:max-w-2xl">
            <SearchForm />
          </div>
          <Link
            href="/peta"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            <Icon name="map" className="text-[20px]!" /> Buka peta
          </Link>
        </div>
      </div>
    </section>
  );
}
