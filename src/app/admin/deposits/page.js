"use client";
import { useApi, api, money, dateFmt } from "@/lib/client";
import DataTable from "@/components/admin/DataTable";
import Badge from "@/components/ui/Badge";

export default function AdminDeposits() {
  const { data, loading, reload } = useApi("/api/admin/deposits");
  async function act(d, action) {
    let note = "";
    if (action === "reject") note = prompt("Reason for rejection (optional):") || "";
    else if (!confirm(`Approve ${money(d.amount)} deposit and credit the user?`)) return;
    try { await api(`/api/admin/deposits/${d._id}`, { method: "PATCH", body: { action, note } }); } catch (e) { alert(e.message); }
    reload();
  }
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-ink-900">Deposits</h1>
      <DataTable
        loading={loading}
        rows={data?.deposits || []}
        searchKeys={["user.fullName", "user.email", "coin", "status"]}
        columns={[
          { label: "User", render: (d) => <div><p className="font-semibold">{d.user?.fullName}</p><p className="text-xs text-slate-500">{d.user?.email}</p></div> },
          { label: "Amount", render: (d) => <b>{money(d.amount)}</b> },
          { label: "Method", render: (d) => `${d.coin}${d.network ? " (" + d.network + ")" : ""}` },
          { label: "Tx hash", render: (d) => <span className="block max-w-[140px] truncate text-xs text-slate-500">{d.txHash || "-"}</span> },
          { label: "Date", render: (d) => dateFmt(d.createdAt) },
          { label: "Status", render: (d) => <Badge status={d.status} /> },
          { label: "Actions", render: (d) => d.status === "pending" ? (
            <div className="flex gap-2"><button className="btn-primary btn-sm" onClick={() => act(d, "approve")}>Approve</button><button className="btn-danger btn-sm" onClick={() => act(d, "reject")}>Reject</button></div>
          ) : "-" },
        ]}
      />
    </div>
  );
}
