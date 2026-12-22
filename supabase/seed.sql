-- Titik peta hanya contoh, bukan lokasi toko sebenarnya.
insert into public.stores (id, slug, name, category, pickup_address, latitude, longitude, hours_label, is_published, accepts_orders)
values
  ('10000000-0000-4000-8000-000000000001', 'warung-sumber-rejeki', 'Warung Sumber Rejeki', 'warung', 'Jl. Anggrek No. 12, Kemanggisan', -6.1943, 106.7899, '08.00–20.00', true, true),
  ('10000000-0000-4000-8000-000000000002', 'kedai-bakmi-kemanggisan', 'Kedai Bakmi Kemanggisan', 'kuliner', 'Kemanggisan', -6.1931, 106.7847, '09.00–21.00', true, true),
  ('10000000-0000-4000-8000-000000000003', 'contoh-draf', 'Contoh draf', 'pakaian', 'Kemanggisan', -6.2006, 106.7856, '10.00–19.00', false, false);

insert into public.products (store_id, slug, name, price_rupiah, is_published, is_available)
values
  ('10000000-0000-4000-8000-000000000001', 'nasi-ayam-sambal', 'Nasi Ayam Sambal', 25000, true, true),
  ('10000000-0000-4000-8000-000000000001', 'teh-botol', 'Teh Botol', 5000, true, true),
  ('10000000-0000-4000-8000-000000000002', 'es-kopi-susu', 'Es Kopi Susu', 18000, true, true),
  ('10000000-0000-4000-8000-000000000002', 'produk-draf', 'Produk draf', 10000, false, false),
  ('10000000-0000-4000-8000-000000000003', 'kaus-draf', 'Kaus draf', 79000, true, false);

-- Foto contoh diunggah dari public/pratinjau lewat [storage.buckets.catalog] di config.toml.
update public.stores set photo_path = photo.path
from (values ('warung-sumber-rejeki', 'warung.webp'), ('kedai-bakmi-kemanggisan', 'kedai.webp')) as photo (slug, path)
where stores.slug = photo.slug;

update public.products set photo_path = photo.path
from (values ('nasi-ayam-sambal', 'nasi-ayam.webp'), ('teh-botol', 'teh-botol.webp'), ('es-kopi-susu', 'es-kopi.webp')) as photo (slug, path)
where products.slug = photo.slug;

-- Akun pembeli lokal untuk mencoba halaman Masuk dan Pesanan. Hanya untuk Supabase lokal.
-- Email: pembeli@tokodekat.test atau pembeli2@tokodekat.test · Kata sandi: tokodekat123
insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, recovery_token, email_change_token_new, email_change
)
select
  '00000000-0000-0000-0000-000000000000', id, 'authenticated', 'authenticated', email,
  extensions.crypt('tokodekat123', extensions.gen_salt('bf')), now(),
  '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', ''
from (values
  ('30000000-0000-4000-8000-000000000001'::uuid, 'pembeli@tokodekat.test'),
  ('30000000-0000-4000-8000-000000000002'::uuid, 'pembeli2@tokodekat.test')
) as buyer (id, email);

insert into auth.identities (provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
select id::text, id, jsonb_build_object('sub', id::text, 'email', email, 'email_verified', true), 'email', now(), now(), now()
from auth.users where id in ('30000000-0000-4000-8000-000000000001', '30000000-0000-4000-8000-000000000002');

insert into public.orders (
  id, buyer_id, store_id, store_name, pickup_address, status, total_rupiah,
  created_at, payment_expires_at, picked_up_at, cancelled_at, cancel_reason
)
select o.id, o.buyer_id, s.id, s.name, s.pickup_address, o.status, o.total_rupiah,
  o.created_at, o.payment_expires_at, o.picked_up_at, o.cancelled_at, o.cancel_reason
from (values
  ('40000000-0000-4000-8000-000000000001'::uuid, '30000000-0000-4000-8000-000000000001'::uuid, 'warung-sumber-rejeki', 'dibatalkan', 25000,
    now() - interval '4 days', now() - interval '4 days' + interval '15 minutes', null::timestamptz, now() - interval '4 days' + interval '15 minutes',
    'Pembayaran kedaluwarsa sebelum diselesaikan. Tidak ada dana yang ditarik.'),
  ('40000000-0000-4000-8000-000000000002'::uuid, '30000000-0000-4000-8000-000000000001'::uuid, 'kedai-bakmi-kemanggisan', 'selesai', 36000,
    now() - interval '2 days', null, now() - interval '2 days' + interval '25 minutes', null, null),
  ('40000000-0000-4000-8000-000000000003'::uuid, '30000000-0000-4000-8000-000000000001'::uuid, 'warung-sumber-rejeki', 'siap_diambil', 30000,
    now() - interval '40 minutes', null, null, null, null),
  ('40000000-0000-4000-8000-000000000004'::uuid, '30000000-0000-4000-8000-000000000001'::uuid, 'kedai-bakmi-kemanggisan', 'diproses', 18000,
    now() - interval '20 minutes', null, null, null, null),
  ('40000000-0000-4000-8000-000000000005'::uuid, '30000000-0000-4000-8000-000000000001'::uuid, 'warung-sumber-rejeki', 'menunggu_pembayaran', 10000,
    now() - interval '5 minutes', now() + interval '10 minutes', null, null, null),
  ('40000000-0000-4000-8000-000000000006'::uuid, '30000000-0000-4000-8000-000000000002'::uuid, 'kedai-bakmi-kemanggisan', 'dibayar', 18000,
    now() - interval '10 minutes', null, null, null, null)
) as o (id, buyer_id, store_slug, status, total_rupiah, created_at, payment_expires_at, picked_up_at, cancelled_at, cancel_reason)
join public.stores s on s.slug = o.store_slug
order by o.created_at;

insert into public.order_items (order_id, product_id, name, quantity, price_rupiah)
select i.order_id, p.id, p.name, i.quantity, p.price_rupiah
from (values
  ('40000000-0000-4000-8000-000000000001'::uuid, 'nasi-ayam-sambal', 1),
  ('40000000-0000-4000-8000-000000000002'::uuid, 'es-kopi-susu', 2),
  ('40000000-0000-4000-8000-000000000003'::uuid, 'nasi-ayam-sambal', 1),
  ('40000000-0000-4000-8000-000000000003'::uuid, 'teh-botol', 1),
  ('40000000-0000-4000-8000-000000000004'::uuid, 'es-kopi-susu', 1),
  ('40000000-0000-4000-8000-000000000005'::uuid, 'teh-botol', 2),
  ('40000000-0000-4000-8000-000000000006'::uuid, 'es-kopi-susu', 1)
) as i (order_id, product_slug, quantity)
join public.orders o on o.id = i.order_id
join public.products p on p.store_id = o.store_id and p.slug = i.product_slug;
