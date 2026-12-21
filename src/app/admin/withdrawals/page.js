"use client";
import { useApi, api, money, dateFmt } from "@/lib/client";
import DataTable from "@/components/admin/DataTable";
import Badge from "@/components/ui/Badge";

export default function AdminWithdrawals() {
  const { data, loading, reload } = useApi("/api/admin/withdrawals");
  async function act(w, action) {
    let note = "";
    if (action === "reject") note = prompt("Reason for rejection (optional). The amount will be refunded to the user:") || "";
    else if (!confirm(`Approve ${money(w.amount)} withdrawal? Make sure you have sent the funds.`)) return;
    try { await api(`/api/admin/withdrawals/${w._id}`, { method: "PATCH", body: { action, note } }); } catch (e) { alert(e.message); }
    reload();
  }
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-ink-900">Withdrawals</h1>
      <DataTable
        loading={loading}
        rows={data?.withdrawals || []}
        searchKeys={["user.fullName", "user.email", "coin", "status"]}
        columns={[
          { label: "User", render: (w) => <div><p className="font-semibold">{w.user?.fullName}</p><p className="text-xs text-slate-500">{w.user?.email}</p></div> },
          { label: "Amount", render: (w) => <b>{money(w.amount)}</b> },
          { label: "Coin", render: (w) => w.coin },
          { label: "Address", render: (w) => <span className="block max-w-[180px] truncate font-mono text-xs">{w.address}</span> },
          { label: "Date", render: (w) => dateFmt(w.createdAt) },
          { label: "Status", render: (w) => <Badge status={w.status} /> },
          { label: "Actions", render: (w) => w.status === "pending" ? (
            <div className="flex gap-2"><button className="btn-primary btn-sm" onClick={() => act(w, "approve")}>Approve</button><button className="btn-danger btn-sm" onClick={() => act(w, "reject")}>Reject</button></div>
          ) : "-" },
        ]}
      />
    </div>
  );
}
