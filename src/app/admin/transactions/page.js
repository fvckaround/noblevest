"use client";
import { useApi, money, dateFmt } from "@/lib/client";
import DataTable from "@/components/admin/DataTable";
import Badge from "@/components/ui/Badge";

export default function AdminTransactions() {
  const { data, loading } = useApi("/api/admin/transactions");
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-ink-900">Transactions</h1>
      <DataTable
        loading={loading}
        rows={data?.transactions || []}
        searchKeys={["user.fullName", "user.email", "type", "description"]}
        columns={[
          { label: "User", render: (t) => <div><p className="font-semibold">{t.user?.fullName}</p><p className="text-xs text-slate-500">{t.user?.email}</p></div> },
          { label: "Type", render: (t) => <span className="capitalize">{t.type}</span> },
          { label: "Description", render: (t) => <span className="text-slate-500">{t.description}</span> },
          { label: "Amount", render: (t) => <b>{money(t.amount)}</b> },
          { label: "Date", render: (t) => dateFmt(t.createdAt) },
          { label: "Status", render: (t) => <Badge status={t.status} /> },
        ]}
      />
    </div>
  );
}
