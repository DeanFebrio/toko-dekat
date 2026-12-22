-- Pesanan per toko. Nama toko, alamat, dan rincian barang disalin saat checkout
-- agar perubahan katalog tidak mengubah pesanan lama (PRD §6).
create sequence public.orders_code_seq start 1001;

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  code text not null unique default ('TD-' || nextval('public.orders_code_seq')),
  buyer_id uuid not null references auth.users on delete restrict,
  store_id uuid not null references public.stores on delete restrict,
  store_name text not null check (length(btrim(store_name)) > 0),
  pickup_address text not null,
  status text not null default 'menunggu_pembayaran' check (
    status in ('menunggu_pembayaran', 'dibayar', 'diproses', 'siap_diambil', 'selesai', 'dibatalkan')
  ),
  total_rupiah integer not null check (total_rupiah >= 0),
  created_at timestamptz not null default now(),
  payment_expires_at timestamptz,
  picked_up_at timestamptz,
  cancelled_at timestamptz,
  cancelled_by uuid references auth.users on delete set null,
  cancel_reason text,
  check ((status = 'selesai') = (picked_up_at is not null)),
  check (
    (status = 'dibatalkan') = (cancelled_at is not null)
    and (status <> 'dibatalkan' or length(btrim(coalesce(cancel_reason, ''))) > 0)
  )
);
alter sequence public.orders_code_seq owned by public.orders.code;
create index orders_buyer_id_created_at_idx on public.orders (buyer_id, created_at desc);
create index orders_store_id_created_at_idx on public.orders (store_id, created_at desc);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders on delete cascade,
  product_id uuid references public.products on delete set null,
  name text not null check (length(btrim(name)) > 0),
  variant text,
  quantity integer not null check (quantity > 0),
  price_rupiah integer not null check (price_rupiah >= 0)
);
create index order_items_order_id_idx on public.order_items (order_id);
create index order_items_product_id_idx on public.order_items (product_id);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Pembuatan dan perubahan status pesanan dilakukan oleh fungsi checkout,
-- pembayaran, dan antrean yang ditambahkan kemudian. Klien hanya membaca.
revoke all on public.orders, public.order_items from anon, authenticated;
revoke all on sequence public.orders_code_seq from anon, authenticated;
grant select on public.orders, public.order_items to authenticated;

create policy "Buyers read own orders" on public.orders
  for select to authenticated using (buyer_id = (select auth.uid()));

create policy "Store members read store orders" on public.orders
  for select to authenticated using (
    exists (
      select 1 from public.store_members
      where store_id = orders.store_id and user_id = (select auth.uid())
    )
  );

-- Kebijakan orders di atas ikut berlaku pada subquery ini.
create policy "Read items of readable orders" on public.order_items
  for select to authenticated using (
    exists (select 1 from public.orders where id = order_items.order_id)
  );
