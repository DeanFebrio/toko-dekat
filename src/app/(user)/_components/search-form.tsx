import Form from "next/form";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SearchForm({ query = "" }: { query?: string }) {
  return (
    <Form
      action="/cari"
      role="search"
      className="flex max-w-2xl min-w-0 items-end gap-2"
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
            key={query}
            id="cari-katalog"
            type="search"
            name="q"
            maxLength={80}
            required
            defaultValue={query}
            placeholder="Contoh: Kaus katun"
            className="pl-10"
          />
        </div>
      </div>
      <Button type="submit" variant="map" size="lg">
        Cari
      </Button>
    </Form>
  );
}
