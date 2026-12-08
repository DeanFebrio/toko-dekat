# Product Requirements Document · TokoDekat

**Versi 1.0 · 8 Desember 2026 · Draf untuk review tim**

## 1. Ringkasan produk

TokoDekat adalah marketplace untuk menemukan dan membeli produk dari UMKM di sekitar pengguna. Pembeli memilih toko lewat peta atau pencarian, melihat katalog dan ketersediaan, memesan serta membayar secara daring per toko, lalu mengambil pesanannya langsung dengan QR pengambilan sekali pakai.

TokoDekat melayani beberapa kategori UMKM, termasuk **kuliner, warung kebutuhan harian, dan toko pakaian**. Kemanggisan menjadi area pilot. Pilot mengikuti batas proposal awal, yaitu satu area dengan maksimal dua toko. Kategori toko peserta ditetapkan saat onboarding. Untuk menguji sifat lintas kategori, tim disarankan memilih dua toko dari kategori berbeda jika mitra tersedia.

Dokumen ini memakai proposal awal sebagai acuan transaksi dan pilot serta keputusan terbaru untuk peta dan cakupan lintas kategori. Usulan yang perlu dikonfirmasi sebelum implementasi tercantum di bagian 12. [Proposal awal Binus Marketplace, hlm. 5–6, 20–21, dan 26](https://chatgpt.com/library?file_id=libfile_ffa16b2ea3888191ade0e0df64a07e20&account_id=personal)

## 2. Masalah, tujuan, dan pengguna

| Pengguna | Masalah yang ingin diselesaikan | Hasil yang dituju |
|---|---|---|
| **Pembeli lokal** | Sulit mengetahui toko mana yang dekat, barang apa yang dijual, dan apakah barang tersedia sebelum datang. | Bisa menemukan toko atau produk, mengetahui biaya serta titik pengambilan, lalu datang saat pesanan siap. |
| **Pemilik atau petugas toko** | Pelanggan baru sulit menemukan toko. Katalog, stok, dan pesanan juga bisa tersebar di beberapa saluran. | Punya profil dan katalog yang dapat ditemukan, serta satu tempat untuk mengelola produk, pesanan, dan pengambilan. |
| **Operator pilot** | Toko peserta perlu didampingi dan transaksi bermasalah perlu ditelusuri. | Bisa menyiapkan akun toko, membantu penyelesaian kasus, serta mengevaluasi hasil pilot. Pekerjaan ini dapat dijalankan melalui prosedur internal selama pilot. |

**Tujuan bisnis.** Membantu UMKM memperoleh pelanggan baru dari area sekitar dan membuka kanal penjualan yang bisa digunakan secara berulang. Kontribusi yang ingin diuji sejalan dengan **SDG 8, target 8.3**, pada aspek kewirausahaan dan peluang pertumbuhan UMKM. Hasil pilot dinilai dari pelanggan baru, pembelian ulang, dan kemampuan toko menjalankan layanan secara mandiri.

## 3. Cakupan rilis

| Prioritas | Cakupan |
|---|---|
| **Wajib untuk MVP** | Peta dan daftar toko, pencarian toko dan produk, kategori toko, profil dan katalog, akun dan hak akses, stok, keranjang lintas toko, checkout per toko, pembayaran online melalui penyedia, pemantauan pesanan, QR pengambilan sekali pakai, dashboard toko untuk produk, stok dan antrean pesanan, serta rekonsiliasi pilot. QRIS menjadi metode pembayaran yang direncanakan. |
| **Wajib jika kebutuhan toko pilot mengharuskannya** | Pilihan ukuran atau warna dan stok per kombinasi. Toko yang menjual satu produk dalam beberapa pilihan perlu dapat menerima pesanan dengan pilihan yang benar. Desain produk dan model stok harus menampung jalur tersebut. Uji prototipe tetap memakai contoh barang sederhana dan barang bervarian. |
| **Setelah MVP** | Pendaftaran toko mandiri, ulasan, favorit, promosi, voucher, notifikasi eksternal, analitik penjualan lanjutan, dan penghitungan rute atau waktu jalan kaki di dalam aplikasi. |
| **Di luar pilot** | Pengantaran, pembayaran gabungan lintas toko, pembiayaan, ekspansi lintas area, dan integrasi akuntansi penuh. |

## 4. Alur utama

1. **Temukan toko atau produk.** Pembeli membuka Jelajahi, memilih kategori atau memasukkan pencarian. Pembeli juga dapat langsung membuka Peta dan memilih toko dari daftar atau titik lokasi.
2. **Pilih barang.** Dari profil toko, pembeli membuka detail produk, memilih jumlah dan varian jika ada, lalu memasukkannya ke keranjang.
3. **Checkout per toko.** Keranjang mengelompokkan barang menurut toko. Pembeli memilih toko yang ingin dibayar, memeriksa ringkasan dan alamat pengambilan, lalu masuk jika diperlukan. Sistem memeriksa harga dan ketersediaan sebelum membuat pesanan.
4. **Bayar dan pantau.** Pembeli membayar lewat QRIS sesuai nominal pesanan. Setelah penyedia mengonfirmasi pembayaran, toko memproses pesanan. Pembeli memantau perkembangan dari halaman Pesanan.
5. **Ambil pesanan.** Saat toko menandai pesanan siap, pembeli menuju alamat yang tercatat dan menunjukkan QR pengambilan. Petugas toko memvalidasinya dan pesanan selesai.

**Contoh keranjang.** Satu bungkus nasi ayam seharga Rp25.000 dari Kedai Bu Sari dan dua teh botol seharga Rp5.000 per buah dari Warung Sumber Rejeki menghasilkan dua kelompok. Pembeli menyelesaikan satu checkout Rp25.000 untuk kedai dan satu checkout Rp10.000 untuk warung. Masing-masing memiliki kode pesanan, pembayaran, dan QR pengambilan. Angka ini contoh tanpa biaya tambahan.

## 5. Requirement fungsional dan kriteria penerimaan

| ID | Fitur | Requirement | Kriteria penerimaan |
|---|---|---|---|
| **FR-01** | Jelajahi dan pencarian | Tampilkan toko sekitar, pencarian berdasarkan nama toko atau produk, kategori seperti Kuliner, Warung & Kebutuhan Harian, dan Pakaian, serta akses yang jelas ke Peta. | Pencarian nama toko menampilkan profil yang cocok. Pencarian nama produk menampilkan produk beserta toko penjual. Hasil kosong memberi pilihan mengubah pencarian atau menghapus filter. |
| **FR-02** | Peta dan daftar toko | Tampilkan pin toko pilot dan daftar toko yang dapat digunakan tanpa izin lokasi perangkat. Gunakan area pilot sebagai tampilan awal. Filter kategori berlaku untuk daftar dan pin. | Memilih pin membuka ringkasan toko dan aksi **Lihat toko**. Memilih toko dari daftar menyorot pin yang sesuai. Jika peta gagal dimuat, daftar dan alamat tetap bisa dibuka. |
| **FR-03** | Profil toko | Tampilkan nama, kategori, jam buka, alamat pengambilan, serta katalog. Petugas berwenang bisa memperbarui data toko dan ketersediaan menerima pesanan. | Alamat dan jam buka bisa dilihat sebelum checkout. Jika toko sedang tidak menerima pesanan, pembeli bisa membaca katalog dan melihat statusnya. Checkout baru diberi penjelasan yang sesuai. Pesanan yang sudah masuk tetap dapat diproses toko. |
| **FR-04** | Produk dan stok | Setiap produk punya toko pemilik, nama, foto, harga, dan ketersediaan. Detail menampilkan deskripsi, jumlah, serta opsi varian jika digunakan. Petugas bisa menambah, mengubah, menonaktifkan produk, dan memperbarui stok. | Produk habis tidak dapat dibeli. Produk nonaktif tidak ditawarkan untuk pesanan baru dan pesanan lama tetap dapat dibuka. Jika varian digunakan, kombinasi yang habis tidak dapat dipilih walaupun kombinasi lain tersedia. |
| **FR-05** | Akun dan akses | Penelusuran publik dapat dilakukan sebelum masuk. Pembeli perlu masuk sebelum mengirim pesanan. Batasi akses pesanan pada pembeli pemilik pesanan dan petugas toko yang terkait. | Pembeli dapat melanjutkan checkout setelah masuk tanpa kehilangan isi keranjang. Pembeli A tidak dapat membuka pesanan pembeli B. Petugas toko A tidak dapat membaca atau mengubah data internal toko B. |
| **FR-06** | Keranjang | Kelompokkan produk menurut toko. Pembeli dapat mengubah jumlah dan menghapus barang. Tampilkan harga, pilihan varian, subtotal, dan aksi checkout pada kelompok yang sesuai. | Checkout satu toko hanya mengambil barang dari toko tersebut. Kelompok toko lain tetap ada. Jika harga atau stok berubah, pembeli melihat perubahan dan dapat menyesuaikan keranjang sebelum menyetujui pesanan. |
| **FR-07** | Checkout dan reservasi | Tampilkan nama toko, alamat pickup, rincian barang, subtotal, biaya jika berlaku, dan total. Sistem memvalidasi harga, stok, serta kesiapan toko dan mencatat pesanan serta reservasi stok secara konsisten. | Dua pembeli yang bersamaan mengincar unit terakhir tidak bisa sama-sama berhasil mereservasinya. Pengiriman ulang konfirmasi checkout yang sama tidak membuat pesanan atau reservasi ganda. |
| **FR-08** | Pembayaran dan rekonsiliasi | Buat pembayaran untuk satu pesanan dari satu toko. Tampilkan kode atau instruksi pembayaran, nominal, masa berlaku, dan status. Konfirmasi pembayaran menggunakan data penyedia yang diverifikasi di server. Simpan referensi dan riwayat pembaruan untuk rekonsiliasi. | Satu pembayaran yang sah mengubah status sekali. Pemberitahuan berulang atau terlambat tidak menggandakan efek transaksi atau menurunkan pembayaran yang sudah sah. Nominal atau referensi yang tidak cocok masuk pemeriksaan. |
| **FR-09** | Antrean dan pengelolaan pesanan | Toko melihat pesanan yang perlu ditindaklanjuti, jumlah dan pilihan barang, kode pesanan, serta status. Petugas menandai pesanan sedang disiapkan dan siap diambil sesuai urutan. Catat alasan jika pesanan dibatalkan. | Pesanan baru masuk antrean penyiapan setelah pembayaran terverifikasi. Perubahan status terlihat dari sisi pembeli. Petugas tidak dapat melewati syarat pembayaran atau pickup saat menyelesaikan pesanan. |
| **FR-10** | Pesanan pembeli dan pickup | Tampilkan daftar pesanan, rincian barang, status, nama dan alamat toko, serta akses ke QR pengambilan ketika pesanan siap. Petugas dari toko terkait memvalidasi QR. | QR berlaku untuk satu pesanan siap diambil dan hanya berhasil digunakan sekali. Validasi sah menyelesaikan pesanan dan mencatat waktu pengambilan. QR salah, milik toko lain, atau sudah dipakai menampilkan umpan balik yang jelas. |
| **FR-11** | Operasional pilot | Operator menyiapkan akun dan profil toko, mengecek titik pickup dan kesiapan pembayaran, lalu mempunyai prosedur untuk mengatasi selisih pembayaran, komplain, dan gangguan penggunaan. | Setiap toko pilot punya penanggung jawab. Riwayat pesanan, pembayaran, dan pickup dapat ditelusuri oleh pihak yang berwenang. Toko mampu menjalankan latihan tanpa dibimbing pada setiap langkah. |

**Aturan kategori.** Kategori toko membantu menemukan lokasi di peta. Nama dan informasi produk membantu menemukan barang di katalog. Contoh data untuk desain dan pengujian mencakup nasi ayam, kebutuhan harian seperti teh botol atau sabun, serta kaus dengan pilihan ukuran dan warna. Contoh lintas kategori tersebut tidak menentukan siapa peserta pilot.

## 6. Aturan transaksi dan status

- **Stok.** Ketersediaan untuk checkout memperhitungkan jumlah yang sudah direservasi. Reservasi dibuat ketika pesanan menunggu pembayaran, lalu dikonversi menjadi pengurangan stok final setelah pembayaran sah. Saat pembayaran dipastikan gagal atau kedaluwarsa, reservasi dapat dilepas sekali. Perubahan stok oleh petugas memperhitungkan komitmen yang masih aktif.
- **Konsistensi riwayat.** Simpan nama barang, varian, jumlah, harga satuan, total, nama toko, dan alamat pengambilan yang berlaku saat order dibuat. Perubahan profil atau katalog setelah checkout tidak mengubah rincian order lama.
- **Konfirmasi pembayaran.** Status dari halaman pengembalian pembeli atau bukti unggahan tidak langsung mengubah pesanan menjadi dibayar. Sistem menyandingkan hasil dari penyedia dengan referensi, nominal, dan pesanan terkait. Jika pembayaran sah baru muncul setelah stok dilepas, tandai untuk rekonsiliasi oleh operator. Pemenuhan pesanan menunggu penyelesaian kasus itu.
- **Pembatalan.** Catat siapa yang membatalkan, kapan, dan alasannya. Untuk pesanan yang sudah dibayar, penyelesaian dana mengikuti prosedur penyedia dan kebijakan toko yang disepakati sebelum pilot. Tampilkan status yang sesuai selama penanganan kasus, agar pembeli bisa membedakan pesanan dibatalkan dan dana sudah dikembalikan.
- **Pickup.** QR pembayaran digunakan untuk membayar. QR pengambilan muncul setelah pesanan siap dan hanya digunakan untuk menyerahkan barang. Validasi tiket pickup dan perubahan status selesai harus tercatat sebagai satu hasil, termasuk saat petugas mencoba memindai pada waktu bersamaan.

| Status pesanan yang diusulkan | Pemicu masuk | Aksi berikutnya |
|---|---|---|
| Menunggu pembayaran | Checkout valid dan pesanan dibuat. | Pembeli membayar, atau sistem menangani pembayaran gagal maupun kedaluwarsa. |
| Dibayar | Pembayaran berhasil diverifikasi. | Petugas mulai menyiapkan barang. |
| Diproses | Petugas mulai menyiapkan pesanan. | Petugas menandai pesanan siap. |
| Siap diambil | Petugas selesai menyiapkan barang. | Pembeli menunjukkan QR dan petugas memvalidasinya. |
| Selesai | QR berhasil digunakan. | Pembeli dan toko melihat bukti pengambilan. |
| Dibatalkan | Pesanan dihentikan menurut aturan pembayaran atau keputusan pihak berwenang, dengan alasan tercatat. | Pembeli melihat alasan dan informasi tindak lanjut yang relevan. |

**Status pembayaran terpisah.** Dasar rancangan mencakup `Menunggu pembayaran`, `Berhasil`, `Gagal`, `Kedaluwarsa`, dan `Perlu pemeriksaan`. Hasil pengembalian dana, jika terjadi, dicatat tersendiri. Nama status internal dan akses yang terlihat di layar dapat disederhanakan dalam desain antarmuka.

## 7. Halaman dan kebutuhan desain

| Area | Layar dan keadaan yang perlu dirancang |
|---|---|
| **Penemuan** | Jelajahi dengan pencarian dan akses Peta, peta dan daftar toko, hasil pencarian, hasil kosong, serta kondisi peta gagal atau lokasi perangkat tidak tersedia. Peta menjadi jalur inti melalui navigasi utama. |
| **Belanja** | Profil toko, katalog, detail produk sederhana dan bervarian, produk habis, toko tidak menerima pesanan, masuk akun, keranjang per toko, dan checkout. |
| **Pembayaran dan pickup** | QRIS dengan nominal dan masa berlaku, hasil pembayaran, daftar dan detail pesanan, QR siap diambil, dan pesanan selesai atau dibatalkan. |
| **Toko** | Profil toko, produk dan stok, daftar dan detail antrean, perubahan status, dan validasi QR dengan hasil berhasil, tidak valid, atau sudah dipakai. |

Desain **mobile-first** dengan tampilan desktop yang responsif. Gunakan bahasa Indonesia, format rupiah seperti **Rp25.000**, dan waktu lokal pilot. Judul **Temukan toko di sekitarmu** dan pencarian **Cari produk atau toko** dapat dipakai pada desain awal. Pertahankan keterbacaan ketika nama toko atau produk panjang, dan beri tindakan pemulihan pada layar kosong atau gagal.

Gunakan Plus Jakarta Sans. Dasar warna memakai putih `#FFFFFF`, kanvas `#F7FAFE`, teks dan tombol transaksi `#18181B`, teks pendukung `#52525B`, serta garis `#E2E8F0`. Aksi eksplorasi dan pilihan aktif memakai biru `#1D64D8` serta latar biru muda `#DDF4FF`. Gunakan pasangan latar dan teks `#DCFCE7` / `#166534` untuk berhasil, `#FEF3C7` / `#92400E` untuk perhatian, dan `#FEE2E2` / `#B91C1C` untuk gagal. Padukan status berwarna dengan teks yang eksplisit.

## 8. Data yang harus dicatat

| Data | Informasi minimum |
|---|---|
| Pengguna dan akses toko | Identitas akun, peran, status akun, serta hubungan petugas dengan toko. |
| Toko | Nama publik, kategori, jam buka, alamat pickup, titik peta, status publikasi, dan kesiapan menerima pesanan. |
| Produk dan varian | Toko pemilik, nama, deskripsi, foto, harga, status aktif, dan stok untuk barang sederhana atau tiap kombinasi yang dijual. |
| Keranjang dan pesanan | Pembeli, toko, barang, varian dan kuantitas, rincian harga saat checkout, total, alamat pengambilan, status, serta riwayat perubahan. |
| Pembayaran | Referensi penyedia, referensi pesanan, nominal, status, masa berlaku, waktu konfirmasi, dan jejak rekonsiliasi. |
| Pengambilan | Identitas pesanan terkait, status kode, waktu validasi, dan petugas yang memvalidasi. |

## 9. Kualitas dan kebutuhan teknis

| Aspek | Kriteria |
|---|---|
| **Akses dan privasi** | Pembatasan akses diterapkan oleh server dan database. Katalog publik hanya memuat data toko dan produk yang dipublikasikan. Simpan data pelanggan sesuai kebutuhan operasional. |
| **Keandalan** | Operasi checkout, pemrosesan pembayaran, dan validasi pickup tahan terhadap pengulangan yang wajar. Kesalahan integrasi dapat ditelusuri menggunakan ID pesanan atau referensi penyedia. |
| **Performa** | Target proposal adalah katalog tampil dalam **kurang dari 3 detik** pada kondisi uji yang dicatat. Saat pilot, tim mencatat perangkat, jaringan, ukuran data, dan cara pengukuran. |
| **Aksesibilitas** | Label kontrol dapat dipahami, fokus keyboard terlihat, status memiliki label selain warna, dan tindakan utama bisa dijangkau di layar kecil. |
| **Pemulihan** | Latih rekonsiliasi, penanganan pembayaran yang statusnya belum pasti, dan pemulihan backup sebelum menerima transaksi pilot. |

**Rencana teknis.** Next.js App Router dan TypeScript untuk web, Vercel untuk deployment, serta Supabase untuk PostgreSQL, autentikasi, dan penyimpanan foto. UI memakai Tailwind dan shadcn/ui. Zod dipakai untuk validasi input. TanStack Query atau Table dapat dipakai ketika layar membutuhkan pembaruan data berkala atau tabel interaktif. Pembacaan katalog dapat dilakukan dari server. Mutasi dari antarmuka dapat memakai Server Actions, webhook pembayaran masuk melalui Route Handler, dan reservasi stok harus dilakukan dalam satu transaksi database. Pilihan penyedia peta, penyedia pembayaran, dan aliran settlement masih ditetapkan di bagian 12.

## 10. Ukuran keberhasilan dan keberlanjutan

| Ukuran | Cara mengukur |
|---|---|
| **Pelanggan baru bagi UMKM** | Pembeli dengan pesanan selesai yang menyatakan pertama kali menemukan atau membeli dari toko lewat TokoDekat. Catat sumber jawaban di pilot. |
| **Konversi penemuan ke transaksi** | Bandingkan pengguna yang membuka profil toko dari peta atau pencarian dengan pengguna dari kelompok tersebut yang menyelesaikan pesanan dalam periode analisis. |
| **Pembelian ulang** | Proporsi pembeli yang melakukan pesanan selesai kedua pada toko yang sama dalam periode pengamatan. Catat panjang periode dan jumlah pembeli yang diukur. |
| **Penyelesaian order** | Target awal **minimal 95%** pesanan berbayar sah selesai. Catat penyebab order yang belum atau gagal selesai. |
| **Kecocokan pembayaran** | Target awal **100% transaksi pilot dapat direkonsiliasi** dengan nominal dan status pada penyedia. |
| **Kemandirian toko** | Saat UAT, petugas mampu memperbarui stok, menyiapkan pesanan, dan memvalidasi pickup. Catat bantuan yang dibutuhkan dan kesediaan toko melanjutkan pemakaian. |

**Keberlanjutan operasional.** Sebelum menyimpulkan layak dilanjutkan, konfirmasi siapa yang mengelola platform setelah semester, siapa yang menangani bantuan dan rekonsiliasi, dan siapa yang menanggung hosting, database, peta, serta biaya pembayaran. Angka target pelanggan baru dan pembelian ulang ditentukan setelah periode dan ukuran pilot disepakati. Target transaksi di atas adalah kriteria evaluasi, bukan hasil yang sudah terukur.

## 11. Tahapan pembangunan dan penerimaan pilot

| Tahap | Hasil yang perlu diperlihatkan |
|---|---|
| **1. Penemuan dan katalog** | Dua toko contoh lintas kategori dapat ditemukan lewat peta dan pencarian. Profil, katalog, stok, dan akses toko berjalan. |
| **2. Transaksi satu toko** | Satu pembeli menyelesaikan checkout, pembayaran sandbox, persiapan pesanan, dan pickup. Uji stok terakhir dan pengiriman ulang checkout. |
| **3. Keranjang lintas toko dan pengujian kondisi gagal** | Keranjang berisi dua toko. Checkout, pembayaran, akses toko, dan pickup diuji terpisah untuk setiap pesanan. Uji varian jika diaktifkan. |
| **4. UAT dan pilot** | Petugas dilatih, kesiapan rilis dan pemulihan diuji, transaksi dapat direkonsiliasi, serta target operasional mulai dicatat. |

**Skenario penerimaan minimum** mencakup checkout dua toko, dua pembeli pada stok terakhir, dua pembeli pada varian terakhir bila berlaku, harga berubah sebelum checkout, pembayaran berhasil, pembayaran gagal atau kedaluwarsa, nominal tidak cocok, konfirmasi yang diterima lebih dari sekali atau tidak berurutan, gangguan setelah pembuatan pesanan, akses lintas toko, dan pemindaian ulang QR. Proposal menargetkan **20 skenario pembayaran sandbox** yang lulus sebelum pilot. Daftar skenario rinci menyesuaikan penyedia yang dipilih. [Proposal awal Binus Marketplace, hlm. 20–21](https://chatgpt.com/library?file_id=libfile_ffa16b2ea3888191ade0e0df64a07e20&account_id=personal)

## 12. Keputusan terbuka sebelum implementasi terkait

| Keputusan | Usulan untuk pilot | Kapan ditetapkan |
|---|---|---|
| Mitra dan varian | Pilih maksimal dua toko, idealnya lintas kategori. Aktifkan varian bila produk toko pilot memang membutuhkannya. | Saat onboarding dan sebelum struktur katalog dikunci. |
| Penyedia peta dan lokasi | Tampilkan pin serta alamat toko. Sediakan daftar toko sebagai alternatif. Penggunaan lokasi perangkat dan tampilan jarak dapat ditambahkan jika kualitas data memadai. | Sebelum integrasi peta. |
| Pembayaran dan settlement | Mulai dengan QRIS melalui penyedia. Tentukan akun merchant yang dipakai, bagaimana dana sampai ke tiap toko, biaya yang ditampilkan, serta siapa yang menangani rekonsiliasi dan pengembalian dana. | Sebelum implementasi pembayaran produksi. |
| Hold stok, pembayaran ulang, dan pembatalan | Selaraskan waktu reservasi dengan masa berlaku pembayaran serta konfirmasi akhir penyedia. Tentukan kapan pembeli boleh memulai pembayaran baru dan siapa yang menangani kasus terlambat atau pesanan berbayar yang dibatalkan. | Sebelum aturan checkout dan pembayaran dikunci. |
| Akun dan pickup | Tetapkan metode masuk, cara pembuatan akun petugas, serta prosedur jika QR tidak dapat ditampilkan atau dipindai. | Sebelum uji end-to-end dan pelatihan toko. |
| Pengelola dan biaya setelah pilot | Sepakati penanggung jawab layanan serta pembiayaan berdasarkan penggunaan dan kesediaan mitra. | Sebelum keputusan melanjutkan pilot. |
