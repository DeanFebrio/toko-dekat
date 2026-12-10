"use client";

import type { RefObject } from "react";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";

export type Feedback = "Selesai" | "QR tidak valid" | "QR sudah digunakan";

export function PickupPreview({
  dialog,
  code,
  feedback,
  onResult,
  onClose,
}: {
  dialog: RefObject<HTMLDialogElement | null>;
  code: string;
  feedback: Feedback | null;
  onResult: (result: Feedback) => void;
  onClose: () => void;
}) {
  const color =
    feedback === "Selesai"
      ? "bg-success text-success-ink"
      : feedback === "QR tidak valid"
        ? "bg-error text-destructive"
        : "bg-warning text-warning-ink";

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="pickup-preview-title"
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-auto rounded-admin border border-border bg-card p-6 text-foreground backdrop:bg-foreground/40"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 id="pickup-preview-title" className="text-lg font-bold">
            Simulasi QR pengambilan
          </h2>
          <p className="text-xs text-muted-foreground">
            Pratinjau untuk {code}. Kamera tidak digunakan.
          </p>
        </div>
        <form method="dialog">
          <Button
            type="submit"
            aria-label="Tutup dialog"
            size="icon"
            variant="outline"
          >
            <Icon name="close" />
          </Button>
        </form>
      </div>
      <div className="my-4 grid justify-items-center gap-2 rounded-control border border-border bg-background p-6">
        <Icon name="qr_code_scanner" className="text-[56px]! text-map" />
        <span className="text-xs font-semibold tabular-nums">{code}</span>
      </div>
      <div role="status" aria-live="polite">
        {feedback && (
          <p className={`mb-4 rounded-chip p-3 text-sm font-semibold ${color}`}>
            {feedback} · {code}
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => onResult("Selesai")}>
          QR valid
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onResult("QR tidak valid")}
        >
          QR salah
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onResult("QR sudah digunakan")}
        >
          Sudah dipakai
        </Button>
      </div>
    </dialog>
  );
}
