export function PreviewNotice() {
  return (
    <p className="text-xs text-muted-foreground">
      Pratinjau lokal · Data dan foto contoh.{" "}
      <a
        href="/licenses/catalog-preview.txt"
        className="font-semibold underline underline-offset-2"
      >
        Kredit foto
      </a>
    </p>
  );
}

export function CatalogUnconnected() {
  return (
    <p className="rounded-control border border-border bg-card p-4 text-sm text-muted-foreground">
      Katalog belum terhubung. Pengelola perlu menyiapkan koneksi Supabase.
    </p>
  );
}

export function CatalogSkeleton() {
  return (
    <div role="status" className="grid gap-6">
      <span className="sr-only">Memuat katalog…</span>
      <div className="h-24 rounded-card border border-border bg-card p-3">
        <div className="size-16 rounded-control bg-muted" />
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="grid gap-3 rounded-card border border-border bg-card p-2 pb-4"
          >
            <div className="aspect-4/3 rounded-control bg-muted" />
            <div className="h-4 w-3/4 rounded-chip bg-muted" />
            <div className="h-4 w-1/2 rounded-chip bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}
