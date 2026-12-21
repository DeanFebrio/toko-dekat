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
