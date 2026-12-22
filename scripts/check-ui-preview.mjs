import assert from "node:assert/strict";

// Run against next dev with the local catalogue fixture enabled.
const base = process.argv[2] ?? "http://127.0.0.1:3000";
const [home, orders, buyerOrders, buyerOrder] = await Promise.all(
  ["/", "/admin/pratinjau/pesanan", "/pesanan", "/pesanan/TD-2043"].map(
    async (path) => {
      const response = await fetch(new URL(path, base));
      assert.equal(response.status, 200, path);
      return (await response.text()).replace(
        /<script\b[^>]*>[\s\S]*?<\/script>/gi,
        "",
      );
    },
  ),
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

console.log("Pratinjau katalog, antrean, dan pesanan lulus.");
