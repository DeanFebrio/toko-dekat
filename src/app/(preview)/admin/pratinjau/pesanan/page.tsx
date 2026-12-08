import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { AdminShell } from "@/app/admin/_components/admin-shell";
import { QueryProvider } from "@/providers/query-provider";
import { OrderQueue } from "./_components/order-queue";
import { queueFilters } from "./_lib/queue";

export const metadata: Metadata = {
  title: "Pratinjau antrean pesanan",
  robots: { index: false, follow: false },
};

export default async function QueuePreviewPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  if (process.env.NODE_ENV !== "development") notFound();

  const { q, status } = queueFilters.parse(await searchParams);
  const { queueFixture } = await import("./_lib/queue-fixture");
  return (
    <AdminShell preview>
      <div className="grid min-w-0 gap-6">
        <QueryProvider>
          <OrderQueue
            initialOrders={queueFixture}
            initialSearch={q}
            initialStatus={status}
          />
        </QueryProvider>
      </div>
    </AdminShell>
  );
}
