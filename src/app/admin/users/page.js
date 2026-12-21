"use client";
import { useState } from "react";
import { useApi, api, money, dateFmt } from "@/lib/client";
import DataTable from "@/components/admin/DataTable";
import Badge from "@/components/ui/Badge";

export default function UsersPage() {
  const { data, loading, reload } = useApi("/api/admin/users");
  const [err, setErr] = useState("");

  async function adjust(u) {
    const v = prompt(`Adjust balance for ${u.fullName}.\nEnter a positive number to credit or negative to debit:`);
    if (!v) return;
    const reason = prompt("Reason (optional):") || "";
    try { await api(`/api/admin/users/${u._id}`, { method: "PATCH", body: { adjust: v, reason } }); reload(); } catch (e) { setErr(e.message); }
  }
  async function suspend(u) {
    await api(`/api/admin/users/${u._id}`, { method: "PATCH", body: { suspended: !u.suspended } }); reload();
  }
  async function remove(u) {
    if (!confirm(`Delete ${u.fullName} and all their data? This cannot be undone.`)) return;
    await api(`/api/admin/users/${u._id}`, { method: "DELETE" }); reload();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-ink-900">Users</h1>
      {err && <p className="text-sm text-rose-600">{err}</p>}
      <DataTable
        loading={loading}
        rows={data?.users || []}
        searchKeys={["fullName", "email", "phone", "country", "referralCode", "referredBy"]}
        columns={[
          { label: "User", render: (u) => <div><p className="font-semibold">{u.fullName}</p><p className="text-xs text-slate-500">{u.email}</p></div> },
          { label: "Country", render: (u) => u.country || "-" },
          { label: "Phone", render: (u) => <span className="whitespace-nowrap">{u.phone || "-"}</span> },
          { label: "Referral code", render: (u) => <span className="font-mono text-xs">{u.referralCode || "-"}</span> },
          { label: "Referred by", render: (u) => <span className="font-mono text-xs">{u.referredBy || "-"}</span> },
          { label: "Balance", render: (u) => <b>{money(u.balance)}</b> },
          { label: "Invested", render: (u) => money(u.totalInvested) },
          { label: "Earnings", render: (u) => money(u.totalEarnings) },
          { label: "Withdrawn", render: (u) => money(u.totalWithdrawn) },
          { label: "Referral earnings", render: (u) => money(u.referralEarnings) },
          { label: "Verified", render: (u) => <Badge status={u.emailVerified ? "approved" : "pending"}>{u.emailVerified ? "yes" : "no"}</Badge> },
          { label: "KYC", render: (u) => <Badge status={u.kycStatus}>{u.kycStatus}</Badge> },
          { label: "Status", render: (u) => <Badge status={u.suspended ? "suspended" : "active"}>{u.suspended ? "suspended" : "active"}</Badge> },
          { label: "Signed up", render: (u) => dateFmt(u.createdAt) },
          { label: "Actions", render: (u) => (
            <div className="flex gap-2">
              <button className="btn-ghost btn-sm" onClick={() => adjust(u)}>Balance</button>
              <button className="btn-ghost btn-sm" onClick={() => suspend(u)}>{u.suspended ? "Unsuspend" : "Suspend"}</button>
              <button className="btn-danger btn-sm" onClick={() => remove(u)}>Delete</button>
            </div>) },
        ]}
      />
    </div>
  );
}
