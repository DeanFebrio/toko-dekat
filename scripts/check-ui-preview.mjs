import assert from "node:assert/strict";

// Run against next dev with the local catalogue fixture enabled.
const base = process.argv[2] ?? "http://127.0.0.1:3000";
const pages = [
  "/",
  "/admin/pratinjau/pesanan",
  "/toko/warung-sumber-rejeki",
  "/toko/warung-sumber-rejeki/produk/teh-botol",
  "/cari?q=KATUN%20kaus",
  "/cari?q=kain",
  "/cari?q=tidakada",
  "/peta?toko=toko-kain-sore",
  "/toko/tidak-ada",
  "/toko/toko-kain-sore/produk/teh-botol",
  "/pesanan",
  "/pesanan/TD-2043",
];
const [
  home,
  orders,
  store,
  product,
  productSearch,
  storeSearch,
  emptySearch,
  map,
  missingStore,
  foreignProduct,
  buyerOrders,
  buyerOrder,
] = await Promise.all(
  pages.map(async (path) => {
    const response = await fetch(new URL(path, base));
    assert.ok([200, 404].includes(response.status), path);
    return (await response.text()).replace(
      /<script\b[^>]*>[\s\S]*?<\/script>/gi,
      "",
    );
  }),
);

assert.match(home, /Data dan foto contoh/, "Catalogue fixture must be labeled");
assert.match(
  home,
  /<img\b(?=[^>]*fetchPriority="high")(?=[^>]*loading="eager")[^>]*src="\/pratinjau\/nasi-ayam\.webp"/i,
);
assert.match(orders, /Data contoh\. Perubahan tidak disimpan/);
assert.match(orders, /aria-sort="descending"/);
assert.match(
  orders,
  /<tbody>\s*<tr[^>]*>\s*<td[^>]*>[^<]*<button[^>]*>TD-1026<\/button>/,
);
assert.match(orders, /Validasi QR TD-1024/);
assert.match(
  buyerOrders,
  /Berjalan(?:<!-- -->)? \((?:<!-- -->)?3(?:<!-- -->)?\)/,
);
assert.match(buyerOrders, /href="\/pesanan\/TD-2045"/);
assert.match(buyerOrder, /QR pengambilan untuk TD-2043/);

assert.match(store, /Jl\. Anggrek No\. 12, Kemanggisan/);
assert.match(store, /href="\/toko\/warung-sumber-rejeki\/produk\/teh-botol"/);
assert.doesNotMatch(store, /Kaus Katun/, "Only this store's products");
assert.match(product, /Rp5\.000/);
assert.match(product, /Pemesanan lewat TokoDekat masih disiapkan/);
assert.match(productSearch, /produk\/kaus-katun"/, "Any case and word order");
assert.match(storeSearch, /href="\/toko\/toko-kain-sore"/);
assert.match(emptySearch, /Belum ada yang cocok/);
assert.match(
  map,
  /Jl\. Anggrek No\. 12, Kemanggisan/,
  "List works without map",
);
assert.match(
  map,
  /<button[^>]*aria-pressed="true"[^>]*>(?:(?!<\/button>).)*Toko Kain Sore/s,
);
// The not-found text renders in the browser because the page streams first.
const notFound = /<meta name="next-error" content="not-found"/;
assert.match(missingStore, notFound);
assert.match(foreignProduct, notFound, "Product under another store");

console.log("Pratinjau katalog, pencarian, antrean, dan pesanan lulus.");
