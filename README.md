# TokoDekat

Aplikasi Next.js untuk menjelajahi toko dan produk UMKM di Kemanggisan. Tahap ini mencakup katalog pembeli dan pratinjau antrean pesanan untuk pengelola toko.

## Jalankan di komputer lokal

Gunakan Node.js 24 dan pnpm 12.21.0. Jalankan perintah berikut dari folder `toko-dekat`:

```sh
pnpm install
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000), atau gunakan alamat yang ditampilkan Next.js di terminal jika port 3000 sedang dipakai.

| Halaman           | URL                                           | Yang bisa dicoba                                                                                                                                                                     |
| ----------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Jelajahi          | `/`                                           | Katalog toko dan produk, dengan filter kategori. Tanpa konfigurasi Supabase, mode pengembangan memakai data contoh.                                                                  |
| Peta              | `/peta`                                       | Pin dan daftar toko, filter kategori, dan ringkasan toko. Memakai OpenStreetMap, tanpa API key. Titik toko contoh bukan lokasi sebenarnya.                                           |
| Pencarian         | `/cari?q=kopi`                                | Pencarian nama toko dan produk.                                                                                                                                                      |
| Toko              | `/toko/warung-sumber-rejeki`                  | Jam buka, alamat pengambilan, dan katalog satu toko.                                                                                                                                 |
| Produk            | `/toko/warung-sumber-rejeki/produk/teh-botol` | Harga, ketersediaan, dan toko penjual. Keranjang dan pemesanan masih disiapkan.                                                                                                      |
| Masuk             | `/masuk`                                      | Masuk, buat akun, dan keluar dengan email dan kata sandi. Membutuhkan Supabase.                                                                                                      |
| Pesanan saya      | `/pesanan`                                    | Daftar pesanan berjalan dan riwayat, detail status, rincian barang, dan QR pengambilan. Dengan Supabase, pembeli perlu masuk. Tanpa Supabase, mode pengembangan memakai data contoh. |
| Pratinjau antrean | `/admin/pratinjau/pesanan`                    | Pencarian kode, filter status, pengurutan, dan simulasi QR. Perubahan hanya berlaku selama pratinjau dan tidak disimpan.                                                             |
| Area admin        | `/admin/pesanan`                              | Pemeriksaan sesi dan keanggotaan toko. Form masuk dan penyimpanan pesanan masih disiapkan.                                                                                           |

## Hubungkan Supabase lokal

1. Nyalakan Docker Desktop atau layanan Docker Engine. Dari folder proyek, jalankan:

   ```sh
   pnpm exec supabase start
   pnpm exec supabase status -o env
   ```

   Saat pertama kali dijalankan, Supabase mengunduh image Docker, menerapkan migrasi dari `supabase/migrations/`, mengisi data contoh dari `supabase/seed.sql`, dan mengunggah foto contoh dari `public/pratinjau/` ke bucket `catalog`. Jika foto tidak muncul pada database lokal yang sudah ada, jalankan `pnpm exec supabase seed buckets --yes`.

2. Salin `.env.example` menjadi `.env.local`. Isi variabel berikut dengan nilai dari output `status`:

   | Variabel di `.env.local`               | Nilai dari output `status`                   |
   | -------------------------------------- | -------------------------------------------- |
   | `NEXT_PUBLIC_SUPABASE_URL`             | `API_URL`, biasanya `http://127.0.0.1:54321` |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `PUBLISHABLE_KEY`                            |

   Gunakan publishable key. `.env.local` dikecualikan dari Git.

3. Jalankan ulang `pnpm dev` setelah mengubah `.env.local`. Halaman Jelajahi sekarang membaca data dari Supabase lokal. Jika konfigurasi sudah diisi tetapi katalog gagal dimuat, periksa apakah Supabase masih berjalan dan URL serta key sesuai dengan output `status`.

4. Untuk mencoba Pesanan, buka `/masuk` dan masuk dengan akun contoh dari `supabase/seed.sql`: `pembeli@tokodekat.test` atau `pembeli2@tokodekat.test`, kata sandi `tokodekat123`. Akun ini hanya ada di Supabase lokal. Jika database lokal dibuat sebelum migrasi pesanan, jalankan `pnpm exec supabase db reset` untuk menerapkan migrasi dan data contoh terbaru. Perintah ini menghapus isi database lokal.

## Pemeriksaan dan build

```sh
pnpm lint
pnpm typecheck
pnpm format:check
pnpm build
```

Jalankan `pnpm check:supabase` saat Supabase lokal aktif untuk menguji kebijakan akses katalog. Untuk mencoba hasil build, hentikan server pengembangan lalu jalankan `pnpm exec next start`. Pratinjau antrean tersedia hanya dalam mode pengembangan.

Saat `pnpm dev` berjalan dengan data contoh, jalankan `node scripts/check-ui-preview.mjs http://localhost:3000` untuk memeriksa halaman katalog dan antrean.
