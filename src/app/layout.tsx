import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { default: "TokoDekat", template: "%s | TokoDekat" },
  description: "Temukan toko dan produk UMKM di Kemanggisan.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-control focus:bg-card focus:p-3"
        >
          Lewati ke konten
        </a>
        {children}
      </body>
    </html>
  );
}
