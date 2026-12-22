begin;
create extension if not exists pgtap with schema extensions;
select plan(11);

insert into auth.users (id, email) values
  ('20000000-0000-4000-8000-000000000001', 'anggota@example.test'),
  ('20000000-0000-4000-8000-000000000002', 'pembeli@example.test');

insert into public.store_members (store_id, user_id, role) values
  ('10000000-0000-4000-8000-000000000003', '20000000-0000-4000-8000-000000000001', 'staff'),
  ('10000000-0000-4000-8000-000000000001', '20000000-0000-4000-8000-000000000002', 'owner');

update public.stores set photo_path = slug || '.jpg';
update public.products set photo_path = null; -- foto seed tidak ikut dihitung
insert into storage.objects (bucket_id, name) values
  ('catalog', 'warung-sumber-rejeki.jpg'), ('catalog', 'contoh-draf.jpg');

set local role anon;
select is((select count(*) from public.stores), 2::bigint, 'Pengunjung hanya melihat toko terbit');
select is((select count(*) from public.products), 3::bigint, 'Produk draf dan produk di toko draf tidak muncul');
select is((select array_agg(name) from storage.objects where bucket_id = 'catalog'), array['warung-sumber-rejeki.jpg'], 'Foto toko draf tidak terlihat');
select throws_ok('select * from public.store_members', '42501', 'permission denied for table store_members', 'Pengunjung tidak dapat membaca keanggotaan');

set local role authenticated;
set local request.jwt.claim.sub = '20000000-0000-4000-8000-000000000001';
select is((select array_agg(store_id) from public.store_members), array['10000000-0000-4000-8000-000000000003'::uuid], 'Petugas hanya melihat keanggotaannya');
select is((select count(*) from public.stores where not is_published), 1::bigint, 'Petugas dapat membaca toko draf miliknya');
select is((select count(*) from public.products where slug = 'kaus-draf'), 1::bigint, 'Petugas dapat membaca produk toko yang dikelolanya');
select is((select count(*) from public.products where slug = 'produk-draf'), 0::bigint, 'Petugas tidak dapat membaca produk draf toko lain');
select ok(not has_table_privilege('public.products', 'UPDATE'), 'Tidak ada mutasi katalog pada tahap inisialisasi');

set local request.jwt.claim.sub = '20000000-0000-4000-8000-000000000003';
select is((select count(*) from public.store_members), 0::bigint, 'Akun tanpa keanggotaan tidak memperoleh akses');
select is((select count(*) from public.products), 3::bigint, 'Akun tanpa keanggotaan hanya melihat katalog publik');

select * from finish();
rollback;
