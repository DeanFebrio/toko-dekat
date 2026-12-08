"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type ColumnDef,
  type SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Icon } from "@/components/shared/icon";
import { rupiah } from "@/components/shared/rupiah";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableCell, TableHead, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
  orderSearch,
  orderStatuses,
  type Order,
  type OrderStatus,
} from "../_lib/queue";
import { PickupPreview, type Feedback } from "./pickup-preview";

const queryKey = ["admin-preview", "orders"] as const;
const statusColors: Record<OrderStatus, string> = {
  "Perlu disiapkan": "bg-warning text-warning-ink",
  "Sedang disiapkan": "bg-accent text-map",
  "Siap diambil": "bg-success text-success-ink",
  Selesai: "bg-muted text-muted-foreground",
};

function detailsHref(code: string) {
  return `/admin/pesanan/${encodeURIComponent(code)}`;
}

const columns: ColumnDef<Order>[] = [
  {
    accessorKey: "code",
    header: "Kode",
    cell: ({ row }) => (
      <Link
        href={detailsHref(row.original.code)}
        className="inline-flex min-h-11 items-center font-semibold hover:text-map hover:underline"
      >
        {row.original.code}
      </Link>
    ),
  },
  {
    accessorKey: "time",
    header: "Waktu",
    cell: ({ row }) => `${row.original.time} WIB`,
  },
  {
    accessorKey: "items",
    header: "Jumlah item",
    cell: ({ row }) => `${row.original.items} item`,
  },
  {
    accessorKey: "total",
    header: "Total",
    cell: ({ row }) => (
      <span className="font-semibold">{rupiah(row.original.total)}</span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    filterFn: "equalsString",
    cell: ({ row }) => (
      <Badge className={statusColors[row.original.status]}>
        {row.original.status}
      </Badge>
    ),
  },
];

export function OrderQueue({
  initialOrders,
  initialSearch,
  initialStatus,
}: {
  initialOrders: Order[];
  initialSearch: string;
  initialStatus?: OrderStatus;
}) {
  const client = useQueryClient();
  const { data: orders } = useQuery({
    queryKey,
    queryFn: () => initialOrders,
    initialData: initialOrders,
    staleTime: Infinity,
  });
  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState(initialStatus);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [notice, setNotice] = useState("");
  const [pickupCode, setPickupCode] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const tableRegion = useRef<HTMLDivElement>(null);
  const pickupTrigger = useRef<HTMLButtonElement>(null);
  const nextPickup = orders.find((order) => order.status === "Siap diambil");

  function openPickup(code: string, trigger: HTMLButtonElement) {
    pickupTrigger.current = trigger;
    setPickupCode(code);
    setFeedback(null);
    dialog.current?.showModal();
  }

  function updateStatus(
    code: string,
    previous: OrderStatus,
    next: OrderStatus,
  ) {
    const current = client.getQueryData<Order[]>(queryKey);
    if (
      !current?.some(
        (order) => order.code === code && order.status === previous,
      )
    )
      return false;
    client.setQueryData(
      queryKey,
      current.map((order) =>
        order.code === code ? { ...order, status: next } : order,
      ),
    );
    setNotice(`${code}: ${next}.`);
    return true;
  }

  const actions: ColumnDef<Order> = {
    id: "actions",
    header: "Aksi berikutnya",
    cell: ({ row }) => {
      const { code, status } = row.original;
      if (status === "Selesai")
        return (
          <Link
            href={detailsHref(code)}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Lihat detail
          </Link>
        );
      if (status === "Siap diambil")
        return (
          <Button
            variant="map"
            size="sm"
            aria-label={`Validasi QR ${code}`}
            onClick={(event) => openPickup(code, event.currentTarget)}
          >
            Validasi QR
          </Button>
        );
      const preparing = status === "Perlu disiapkan";
      return (
        <Button
          size="sm"
          onClick={() =>
            updateStatus(
              code,
              status,
              preparing ? "Sedang disiapkan" : "Siap diambil",
            )
          }
        >
          {preparing ? "Mulai siapkan" : "Tandai siap diambil"}
        </Button>
      );
    },
  };

  // TanStack Table v8 owns a mutable table instance; this component uses standard React rendering.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: orders,
    columns: [...columns, actions],
    getRowId: (row) => row.code,
    autoResetPageIndex: false,
    state: {
      globalFilter: orderSearch.parse(search),
      columnFilters: status ? [{ id: "status", value: status }] : [],
      sorting,
    },
    onSortingChange: setSorting,
    getColumnCanGlobalFilter: (column) => column.id === "code",
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });
  const rows = table.getRowModel().rows;

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-xl leading-7 font-bold tracking-tight">
            Antrean pesanan
          </h1>
          <p className="text-sm text-muted-foreground">
            Pantau pesanan masuk dan coba perubahan status persiapan.
          </p>
        </div>
        <Button
          size="lg"
          disabled={!nextPickup}
          onClick={(event) =>
            nextPickup && openPickup(nextPickup.code, event.currentTarget)
          }
        >
          <Icon name="qr_code_scanner" className="text-[20px]!" /> Validasi QR
        </Button>
      </div>
      <p className="-mb-2 w-fit rounded-chip bg-warning px-3 py-2 text-xs font-semibold text-warning-ink">
        Pratinjau lokal · Data contoh. Perubahan tidak disimpan.
      </p>
      <section
        aria-label="Daftar antrean pesanan"
        className="grid min-w-0 gap-4 rounded-admin border border-border bg-card p-4"
      >
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
          <div className="max-w-xs min-w-0 flex-1 basis-64">
            <label
              htmlFor="order-search"
              className="mb-1 block text-xs font-semibold"
            >
              Cari kode pesanan
            </label>
            <Input
              id="order-search"
              type="search"
              maxLength={40}
              placeholder="Contoh: TD-1024"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="bg-background"
            />
          </div>
          <div
            role="group"
            aria-label="Filter status pesanan"
            className="flex flex-wrap gap-2"
          >
            <Button
              variant="filter"
              size="sm"
              aria-pressed={!status}
              onClick={() => setStatus(undefined)}
            >
              Semua
            </Button>
            {orderStatuses.map((value) => (
              <Button
                key={value}
                variant="filter"
                size="sm"
                aria-pressed={status === value}
                onClick={() => setStatus(value)}
              >
                {value}
              </Button>
            ))}
          </div>
        </div>
        <p role="status" className="sr-only">
          {notice} {rows.length} pesanan ditampilkan.
        </p>
        <div
          ref={tableRegion}
          className="overflow-x-auto rounded-chip"
          tabIndex={0}
          role="region"
          aria-label="Tabel pesanan"
        >
          <Table className="min-w-[720px] tabular-nums">
            <thead>
              {table.getHeaderGroups().map((group) => (
                <TableRow key={group.id}>
                  {group.headers.map((header) => {
                    const time = header.column.id === "time";
                    const sort = header.column.getIsSorted();
                    return (
                      <TableHead
                        key={header.id}
                        aria-sort={
                          time
                            ? sort === "asc"
                              ? "ascending"
                              : sort === "desc"
                                ? "descending"
                                : "none"
                            : undefined
                        }
                        className={cn(
                          time && "py-0",
                          header.column.id === "actions" && "text-right",
                        )}
                      >
                        {time ? (
                          <Button
                            variant="outline"
                            size="sm"
                            className="-ml-2 border-transparent bg-transparent px-2"
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            Waktu{" "}
                            <Icon
                              name={
                                sort === "asc"
                                  ? "arrow_upward"
                                  : sort === "desc"
                                    ? "arrow_downward"
                                    : "unfold_more"
                              }
                              className="text-[16px]!"
                            />
                          </Button>
                        ) : (
                          flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )
                        )}
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </thead>
            <tbody>
              {rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="last:border-b-0 hover:bg-background"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={cn(
                        "first:py-1",
                        cell.column.id === "actions" && "text-right",
                      )}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </tbody>
          </Table>
        </div>
        {!rows.length && (
          <div className="grid justify-items-center gap-2 py-6 text-center">
            <Icon
              name="search_off"
              className="text-[32px]! text-muted-foreground"
            />
            <p className="font-semibold">Pesanan tidak ditemukan</p>
            <p className="text-xs text-muted-foreground">
              Periksa kode pesanan atau ubah filter status.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearch("");
                setStatus(undefined);
              }}
            >
              Hapus filter
            </Button>
          </div>
        )}
      </section>
      <PickupPreview
        dialog={dialog}
        code={pickupCode}
        feedback={feedback}
        onResult={(result) => {
          setFeedback(
            result === "Selesai" &&
              !updateStatus(pickupCode, "Siap diambil", "Selesai")
              ? "QR sudah digunakan"
              : result,
          );
        }}
        onClose={() => {
          const trigger = pickupTrigger.current;
          if (trigger?.isConnected && !trigger.disabled) trigger.focus();
          else tableRegion.current?.focus();
        }}
      />
    </>
  );
}
