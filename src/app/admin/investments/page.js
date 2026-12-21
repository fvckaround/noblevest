"use client";
import { useApi, money, dateFmt } from "@/lib/client";
import DataTable from "@/components/admin/DataTable";
import Badge from "@/components/ui/Badge";

export default function AdminInvestments() {
  const { data, loading } = useApi("/api/admin/investments");
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-ink-900">Investments</h1>
      <DataTable
        loading={loading}
        rows={data?.investments || []}
        searchKeys={["user.fullName", "user.email", "planName", "status"]}
        columns={[
          { label: "User", render: (i) => <div><p className="font-semibold">{i.user?.fullName}</p><p className="text-xs text-slate-500">{i.user?.email}</p></div> },
          { label: "Plan", render: (i) => i.planName },
          { label: "Amount", render: (i) => <b>{money(i.amount)}</b> },
          { label: "Rate", render: (i) => `${i.dailyRate}% / ${i.durationDays}d` },
          { label: "Profit", render: (i) => <span className="text-blue-600">+{money(i.profit)}</span> },
          { label: "Started", render: (i) => dateFmt(i.startDate) },
          { label: "Matures", render: (i) => dateFmt(i.endDate) },
          { label: "Status", render: (i) => <Badge status={i.status} /> },
        ]}
      />
    </div>
  );
}
