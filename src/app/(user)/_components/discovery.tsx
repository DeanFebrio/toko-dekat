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
        <SearchForm />
      </div>
    </section>
  );
}
