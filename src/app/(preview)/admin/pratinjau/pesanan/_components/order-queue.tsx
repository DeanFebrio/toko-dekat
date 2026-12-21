"use client";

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
import { Button } from "@/components/ui/button";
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

const columns: ColumnDef<Order>[] = [
  {
    accessorKey: "code",
    header: "Kode",
  },
  {
    accessorKey: "time",
    header: "Waktu",
    sortDescFirst: true,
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
  {
    id: "actions",
    header: "Aksi berikutnya",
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
  const [sorting, setSorting] = useState<SortingState>([
    { id: "time", desc: true },
  ]);
  const [notice, setNotice] = useState("");
  const [pickupCode, setPickupCode] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const detailDialog = useRef<HTMLDialogElement>(null);
  const [detail, setDetail] = useState<Order | null>(null);
  const detailTrigger = useRef<HTMLButtonElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const queueSection = useRef<HTMLElement>(null);
  const pickupTrigger = useRef<HTMLButtonElement>(null);
  const nextPickup = orders.find((order) => order.status === "Siap diambil");

  function openPickup(code: string, trigger: HTMLButtonElement) {
    pickupTrigger.current = trigger;
    setPickupCode(code);
    setFeedback(null);
    dialog.current?.showModal();
  }

  function openDetail(order: Order, trigger: HTMLButtonElement) {
    detailTrigger.current = trigger;
    setDetail(order);
    detailDialog.current?.showModal();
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

  // Called directly, not through flexRender: an inline cell would remount the
  // button on every render and lose keyboard focus.
  function renderAction(order: Order) {
    const { code, status: orderStatus } = order;
    if (orderStatus === "Selesai")
      return (
        <Button
          variant="outline"
          size="sm"
          aria-label={`Lihat detail ${code}`}
          onClick={(event) => openDetail(order, event.currentTarget)}
        >
          Lihat detail
        </Button>
      );
    if (orderStatus === "Siap diambil")
      return (
        <Button
          variant="outline"
          size="sm"
          aria-label={`Validasi QR ${code}`}
          onClick={(event) => openPickup(code, event.currentTarget)}
        >
          Validasi QR
        </Button>
      );
    const preparing = orderStatus === "Perlu disiapkan";
    const nextStatus = preparing ? "Sedang disiapkan" : "Siap diambil";
    const label = preparing ? "Mulai siapkan" : "Tandai siap diambil";
    return (
      <Button
        size="sm"
        aria-label={`${label} ${code}`}
        onClick={() => {
          if (updateStatus(code, orderStatus, nextStatus) && status) {
            searchInput.current?.focus();
          }
        }}
      >
        {label}
      </Button>
    );
  }

  // TanStack Table v8 owns a mutable table instance; this component uses standard React rendering.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: orders,
    columns,
    getRowId: (row) => row.code,
    autoResetPageIndex: false,
    enableSortingRemoval: false,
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
  const timeColumn = table.getColumn("time");
  const timeSort = timeColumn?.getIsSorted();
  const sortButton = (
    <Button
      variant="outline"
      size="sm"
      className="-ml-2 border-transparent bg-transparent px-2"
      onClick={timeColumn?.getToggleSortingHandler()}
    >
      Waktu{" "}
      <Icon
        name={
          timeSort === "asc"
            ? "arrow_upward"
            : timeSort === "desc"
              ? "arrow_downward"
              : "unfold_more"
        }
        className="text-[16px]!"
      />
      <span className="sr-only lg:hidden">
        {timeSort === "asc" ? "terlama dulu" : "terbaru dulu"}
      </span>
    </Button>
  );

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-xl leading-7 font-bold tracking-tight">
            Antrean pesanan
          </h1>
          <p className="text-sm text-muted-foreground">
            Siapkan pesanan dan validasi QR saat pembeli datang.
          </p>
        </div>
        <Button
          size="lg"
          disabled={!nextPickup}
          onClick={(event) =>
            nextPickup && openPickup(nextPickup.code, event.currentTarget)
          }
        >
          <Icon name="qr_code_scanner" className="text-[20px]!" />
          {nextPickup ? `Validasi QR ${nextPickup.code}` : "Validasi QR"}
        </Button>
      </div>
      <p className="-mb-3 text-xs text-muted-foreground">
        Pratinjau lokal · Data contoh. Perubahan tidak disimpan.
      </p>
      <section
        ref={queueSection}
        tabIndex={-1}
        aria-label="Daftar antrean pesanan"
        className="grid min-w-0 gap-4 rounded-admin border border-border bg-card p-4"
      >
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3 border-b border-border pb-3">
          <div className="max-w-xs min-w-0 flex-1 basis-64">
            <label
              htmlFor="order-search"
              className="mb-1 block text-xs font-semibold"
            >
              Cari kode pesanan
            </label>
            <Input
              id="order-search"
              ref={searchInput}
              type="search"
              maxLength={40}
              placeholder="Contoh: TD-1024"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setNotice("");
              }}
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
              onClick={() => {
                setStatus(undefined);
                setNotice("");
              }}
            >
              Semua
            </Button>
            {orderStatuses.map((value) => (
              <Button
                key={value}
                variant="filter"
                size="sm"
                aria-pressed={status === value}
                onClick={() => {
                  setStatus(value);
                  setNotice("");
                }}
              >
                {value}
                <span className="text-muted-foreground tabular-nums">
                  {orders.filter((order) => order.status === value).length}
                </span>
              </Button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <p role="status" className="text-xs text-muted-foreground">
            {notice && (
              <span className="mr-2 font-semibold text-success-ink">
                {notice}
              </span>
            )}
            {rows.length} pesanan ditampilkan
          </p>
          <div className="lg:hidden">{sortButton}</div>
        </div>
        <ul className="grid border-t border-border lg:hidden">
          {rows.map((row) => {
            const order = row.original;
            return (
              <li
                key={row.id}
                className="grid gap-2 border-b border-border py-3 last:border-b-0 last:pb-0"
              >
                <div className="flex items-center justify-between gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="-ml-2 border-transparent bg-transparent px-2 text-base"
                    aria-label={`Detail pesanan ${order.code}`}
                    onClick={(event) => openDetail(order, event.currentTarget)}
                  >
                    {order.code}
                  </Button>
                  <Badge className={statusColors[order.status]}>
                    {order.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-muted-foreground tabular-nums">
                    {order.time} WIB · {order.items} item
                    <span className="block font-semibold text-foreground">
                      {rupiah(order.total)}
                    </span>
                  </p>
                  {renderAction(order)}
                </div>
              </li>
            );
          })}
        </ul>
        <div
          className="hidden overflow-x-auto rounded-chip lg:block"
          tabIndex={0}
          role="region"
          aria-label="Tabel pesanan"
        >
          <Table className="min-w-[640px] tabular-nums">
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
                          header.column.id === "total" && "text-right",
                          header.column.id === "status" &&
                            "w-1 whitespace-nowrap",
                          header.column.id === "actions" &&
                            "w-1 text-right whitespace-nowrap",
                        )}
                      >
                        {time
                          ? sortButton
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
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
                        "py-2",
                        cell.column.id === "total" &&
                          "text-right whitespace-nowrap",
                        cell.column.id === "status" && "whitespace-nowrap",
                        cell.column.id === "actions" &&
                          "text-right whitespace-nowrap",
                      )}
                    >
                      {cell.column.id === "code" ? (
                        <Button
                          variant="outline"
                          size="sm"
                          className="-ml-2 border-transparent bg-transparent px-2 hover:underline"
                          aria-label={`Detail pesanan ${row.original.code}`}
                          onClick={(event) =>
                            openDetail(row.original, event.currentTarget)
                          }
                        >
                          {row.original.code}
                        </Button>
                      ) : cell.column.id === "actions" ? (
                        renderAction(row.original)
                      ) : (
                        flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )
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
            <p className="font-semibold">
              {notice
                ? "Tidak ada pesanan lain dalam filter ini"
                : "Pesanan tidak ditemukan"}
            </p>
            <p className="text-xs text-muted-foreground">
              Periksa kode pesanan atau ubah filter status.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearch("");
                setStatus(undefined);
                setNotice("");
                searchInput.current?.focus();
              }}
            >
              Hapus filter
            </Button>
          </div>
        )}
      </section>
      <dialog
        ref={detailDialog}
        onClose={() => detailTrigger.current?.focus()}
        aria-labelledby="preview-order-title"
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-auto rounded-admin border border-border bg-card p-6 text-foreground backdrop:bg-foreground/40"
      >
        <h2 id="preview-order-title" className="text-lg font-bold">
          Pesanan {detail?.code}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Ringkasan data contoh
        </p>
        {detail && (
          <dl className="my-4 grid grid-cols-[1fr_auto] items-center gap-3 border-y border-border py-4 text-sm tabular-nums">
            <dt>Waktu</dt>
            <dd className="text-right">{detail.time} WIB</dd>
            <dt>Jumlah barang</dt>
            <dd className="text-right">{detail.items}</dd>
            <dt>Total</dt>
            <dd className="text-right font-semibold">{rupiah(detail.total)}</dd>
            <dt>Status</dt>
            <dd className="text-right">
              <Badge className={statusColors[detail.status]}>
                {detail.status}
              </Badge>
            </dd>
          </dl>
        )}
        <form method="dialog">
          <Button type="submit" variant="outline">
            Tutup ringkasan
          </Button>
        </form>
      </dialog>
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
          else queueSection.current?.focus();
        }}
      />
    </>
  );
}
