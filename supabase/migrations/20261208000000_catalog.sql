create table public.stores (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (length(btrim(name)) > 0),
  category text not null check (category in ('kuliner', 'warung', 'pakaian')),
  pickup_address text not null,
  hours_label text not null,
  latitude double precision check (latitude between -90 and 90),
  longitude double precision check (longitude between -180 and 180),
  photo_path text,
  is_published boolean not null default false,
  accepts_orders boolean not null default false
);

create table public.store_members (
  store_id uuid not null references public.stores on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  role text not null check (role in ('owner', 'staff')),
  primary key (store_id, user_id)
);
create index store_members_user_id_idx on public.store_members (user_id);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores on delete cascade,
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (length(btrim(name)) > 0),
  description text not null default '',
  price_rupiah integer not null check (price_rupiah >= 0),
  photo_path text,
  is_published boolean not null default false,
  -- ponytail: katalog memakai ketersediaan; reservasi dan jumlah stok ditambah saat checkout.
  is_available boolean not null default false,
  unique (store_id, slug)
);

alter table public.stores enable row level security;
alter table public.store_members enable row level security;
alter table public.products enable row level security;

revoke all on public.stores, public.store_members, public.products from anon, authenticated;
grant select on public.stores, public.products to anon, authenticated;
grant select on public.store_members to authenticated;

create policy "Read own store memberships" on public.store_members
  for select to authenticated using (user_id = (select auth.uid()));

create policy "Read published stores" on public.stores
  for select to anon, authenticated using (is_published);

create policy "Read managed stores" on public.stores
  for select to authenticated using (
    exists (select 1 from public.store_members where store_id = stores.id)
  );

create policy "Read published products in published stores" on public.products
  for select to anon, authenticated using (
    is_published and exists (
      select 1 from public.stores where id = products.store_id and is_published
    )
  );

create policy "Read managed products" on public.products
  for select to authenticated using (
    exists (select 1 from public.store_members where store_id = products.store_id)
  );

insert into storage.buckets (id, name, public) values ('catalog', 'catalog', false);

create policy "Read published catalog photos" on storage.objects
  for select to anon, authenticated using (
    bucket_id = 'catalog' and (
      exists (select 1 from public.stores where photo_path = storage.objects.name and is_published)
      or exists (
        select 1 from public.products join public.stores on stores.id = products.store_id
        where products.photo_path = storage.objects.name and products.is_published and stores.is_published
      )
    )
  );
