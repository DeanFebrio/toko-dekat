"use client";

import "leaflet/dist/leaflet.css";
import type * as Leaflet from "leaflet";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { categoryIcon } from "../../_components/catalog-cards";
import { hasMapPoint, type Store } from "../../_lib/catalog";

const pilotArea = { center: [-6.1967, 106.7866], zoom: 15 } as const;
const tiles = {
  url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  maxZoom: 19,
};
const loadTimeoutMs = 12_000;

const pinClass =
  "grid size-11 place-items-center rounded-full border-2 border-map shadow-[0_8px_24px_rgb(24_24_27/0.1)] transition-colors";

type Ready = { L: typeof Leaflet; map: Leaflet.Map };

export function StoreMap({
  stores,
  selectedId,
  onSelect,
}: {
  stores: Store[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const markers = useRef(new Map<string, Leaflet.Marker>());
  const [ready, setReady] = useState<Ready | null>(null);
  const [status, setStatus] = useState<"loading" | "shown" | "failed">(
    "loading",
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let map: Leaflet.Map | undefined;
    let cancelled = false;
    // Covers a missing library, blocked tiles, and connections that hang.
    const timeout = setTimeout(() => setStatus("failed"), loadTimeoutMs);

    import("leaflet")
      .then(({ default: L }) => {
        if (cancelled || !container.current) return;
        map = L.map(container.current, {
          center: [...pilotArea.center],
          zoom: pilotArea.zoom,
          zoomControl: false,
          attributionControl: false,
          // The page itself scrolls; the wheel must not get stuck on the map.
          scrollWheelZoom: false,
          // Leaflet throws if the map is removed during a zoom animation.
          zoomAnimation: false,
        });
        L.control
          .zoom({
            position: "topleft",
            zoomInTitle: "Perbesar peta",
            zoomOutTitle: "Perkecil peta",
          })
          .addTo(map);
        // On top, because the store summary covers the bottom edge.
        L.control
          .attribution({ position: "topright", prefix: false })
          .addTo(map);
        L.tileLayer(tiles.url, tiles)
          .once("tileload", () => {
            clearTimeout(timeout);
            setStatus("shown");
          })
          .addTo(map);
        setReady({ L, map });
      })
      .catch((error: unknown) => {
        console.error(error);
        if (!cancelled) setStatus("failed");
      });

    return () => {
      cancelled = true;
      clearTimeout(timeout);
      map?.remove();
    };
  }, [attempt]);

  useEffect(() => {
    if (!ready) return;
    const current = markers.current;
    for (const store of stores) {
      if (!hasMapPoint(store)) continue;
      const marker = ready.L.marker([store.latitude, store.longitude], {
        icon: ready.L.divIcon({
          className: "",
          iconSize: [44, 44],
          html: `<span class="${pinClass}"><span class="material-symbols-outlined" aria-hidden="true">${categoryIcon[store.category]}</span></span>`,
        }),
      }).addTo(ready.map);
      marker.on("click", () => onSelect(store.id));
      const element = marker.getElement();
      element?.setAttribute("aria-label", store.name);
      // Leaflet makes pins focusable but only reacts to pointer clicks.
      element?.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        onSelect(store.id);
      });
      current.set(store.id, marker);
    }
    return () => {
      for (const marker of current.values()) marker.remove();
      current.clear();
    };
  }, [ready, stores, onSelect]);

  useEffect(() => {
    if (!ready) return;
    for (const [id, marker] of markers.current) {
      const isSelected = id === selectedId;
      const element = marker.getElement();
      element?.setAttribute("aria-pressed", String(isSelected));
      const pin = element?.firstElementChild;
      pin?.classList.toggle("bg-map", isSelected);
      pin?.classList.toggle("text-white", isSelected);
      pin?.classList.toggle("bg-card", !isSelected);
      pin?.classList.toggle("text-map", !isSelected);
      marker.setZIndexOffset(isSelected ? 1000 : 0);
    }
    const marker = markers.current.get(selectedId);
    if (!marker) return;
    const { map } = ready;
    const animate = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Center the pin in the area left free by the summary below it.
    const point = map.project(marker.getLatLng()).add([0, 72]);
    map.panTo(map.unproject(point), { animate });
  }, [ready, stores, selectedId]);

  return (
    <>
      <div
        ref={container}
        role="region"
        aria-label="Peta toko di Kemanggisan"
        className="absolute inset-0"
      />
      {status === "loading" && (
        <p
          role="status"
          className="pointer-events-none absolute inset-x-0 top-1/3 z-[1000] text-center text-sm text-muted-foreground"
        >
          Memuat peta…
        </p>
      )}
      {status === "failed" && (
        <div className="absolute inset-0 z-[1000] grid content-start justify-items-center gap-3 bg-muted p-6 text-center">
          <div role="alert" className="space-y-1">
            <p className="font-semibold">Peta gagal dimuat</p>
            <p className="text-sm text-muted-foreground">
              Daftar toko dan alamatnya tetap bisa dipakai.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              setReady(null);
              setStatus("loading");
              setAttempt((count) => count + 1);
            }}
          >
            Muat ulang peta
          </Button>
        </div>
      )}
    </>
  );
}
