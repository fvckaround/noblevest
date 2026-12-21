"use client";
import { useState } from "react";
import { useApi, api } from "@/lib/client";
import DataTable from "@/components/admin/DataTable";
import Badge from "@/components/ui/Badge";
import Alert from "@/components/ui/Alert";

export default function AdminWallets() {
  const { data, loading, reload } = useApi("/api/admin/wallets");
  const [form, setForm] = useState({ coin: "", network: "", address: "" });
  const [err, setErr] = useState("");

  async function add(e) {
    e.preventDefault(); setErr("");
    try { await api("/api/admin/wallets", { method: "POST", body: form }); setForm({ coin: "", network: "", address: "" }); reload(); } catch (x) { setErr(x.message); }
  }
  async function toggle(w) { await api(`/api/admin/wallets/${w._id}`, { method: "PATCH", body: { active: !w.active } }); reload(); }
  async function edit(w) {
    const address = prompt("New wallet address:", w.address);
    if (!address) return;
    await api(`/api/admin/wallets/${w._id}`, { method: "PATCH", body: { address } }); reload();
  }
  async function remove(w) { if (confirm("Delete this wallet?")) { await api(`/api/admin/wallets/${w._id}`, { method: "DELETE" }); reload(); } }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-ink-900">Deposit wallets</h1>
      <form onSubmit={add} className="card grid gap-4 p-6 md:grid-cols-4">
        <div><label className="label">Coin</label><input required className="input" placeholder="USDT" value={form.coin} onChange={(e) => setForm({ ...form, coin: e.target.value })} /></div>
        <div><label className="label">Network</label><input className="input" placeholder="TRC20" value={form.network} onChange={(e) => setForm({ ...form, network: e.target.value })} /></div>
        <div className="md:col-span-2"><label className="label">Wallet address</label><input required className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
        <div className="md:col-span-4 flex items-center gap-4"><button className="btn-primary">Add wallet</button>{err && <Alert>{err}</Alert>}</div>
      </form>
      <DataTable
        loading={loading}
        rows={data?.wallets || []}
        columns={[
          { label: "Coin", render: (w) => <b>{w.coin}</b> },
          { label: "Network", render: (w) => w.network || "-" },
          { label: "Address", render: (w) => <span className="break-all font-mono text-xs">{w.address}</span> },
          { label: "Status", render: (w) => <Badge status={w.active ? "approved" : "none"}>{w.active ? "active" : "hidden"}</Badge> },
          { label: "Actions", render: (w) => (
            <div className="flex gap-2"><button className="btn-ghost btn-sm" onClick={() => edit(w)}>Edit</button><button className="btn-ghost btn-sm" onClick={() => toggle(w)}>{w.active ? "Hide" : "Show"}</button><button className="btn-danger btn-sm" onClick={() => remove(w)}>Delete</button></div>) },
        ]}
      />
    </div>
  );
}
