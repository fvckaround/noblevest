"use client";
import { useState } from "react";
import { useApi, api, money } from "@/lib/client";
import DataTable from "@/components/admin/DataTable";
import Badge from "@/components/ui/Badge";
import Alert from "@/components/ui/Alert";

const empty = { name: "", description: "", minAmount: "", maxAmount: "", dailyRate: "", durationDays: "", order: 0 };

export default function AdminPlans() {
  const { data, loading, reload } = useApi("/api/admin/plans");
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [err, setErr] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function save(e) {
    e.preventDefault(); setErr("");
    try {
      if (editId) await api(`/api/admin/plans/${editId}`, { method: "PATCH", body: form });
      else await api("/api/admin/plans", { method: "POST", body: form });
      setForm(empty); setEditId(null); reload();
    } catch (x) { setErr(x.message); }
  }
  function edit(p) { setEditId(p._id); setForm({ name: p.name, description: p.description, minAmount: p.minAmount, maxAmount: p.maxAmount || "", dailyRate: p.dailyRate, durationDays: p.durationDays, order: p.order }); window.scrollTo({ top: 0, behavior: "smooth" }); }
  async function toggle(p) { await api(`/api/admin/plans/${p._id}`, { method: "PATCH", body: { active: !p.active } }); reload(); }
  async function remove(p) { if (confirm(`Delete plan ${p.name}?`)) { await api(`/api/admin/plans/${p._id}`, { method: "DELETE" }); reload(); } }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-ink-900">Investment plans</h1>
      <form onSubmit={save} className="card grid gap-4 p-6 md:grid-cols-3">
        <div><label className="label">Plan name</label><input required className="input" value={form.name} onChange={set("name")} /></div>
        <div><label className="label">Min amount ($)</label><input required type="number" className="input" value={form.minAmount} onChange={set("minAmount")} /></div>
        <div><label className="label">Max amount ($) <span className="font-normal text-slate-400">- leave empty for no limit (e.g. 30000+)</span></label><input type="number" className="input" value={form.maxAmount} onChange={set("maxAmount")} placeholder="No limit" /></div>
        <div><label className="label">Daily rate (%)</label><input required type="number" step="any" className="input" value={form.dailyRate} onChange={set("dailyRate")} /></div>
        <div><label className="label">Duration (days)</label><input required type="number" className="input" value={form.durationDays} onChange={set("durationDays")} /></div>
        <div><label className="label">Display order</label><input type="number" className="input" value={form.order} onChange={set("order")} /></div>
        <div className="md:col-span-3"><label className="label">Description</label><input className="input" value={form.description} onChange={set("description")} /></div>
        <div className="flex items-center gap-3 md:col-span-3">
          <button className="btn-primary">{editId ? "Update plan" : "Add plan"}</button>
          {editId && <button type="button" className="btn-ghost" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
          {err && <Alert>{err}</Alert>}
        </div>
      </form>
      <DataTable
        loading={loading}
        rows={data?.plans || []}
        columns={[
          { label: "Plan", render: (p) => <div><p className="font-bold">{p.name}</p><p className="text-xs text-slate-500">{p.description}</p></div> },
          { label: "Range", render: (p) => p.maxAmount > 0 ? `${money(p.minAmount)} - ${money(p.maxAmount)}` : `${money(p.minAmount)}+` },
          { label: "Daily", render: (p) => `${p.dailyRate}%` },
          { label: "Duration", render: (p) => `${p.durationDays} days` },
          { label: "Status", render: (p) => <Badge status={p.active ? "approved" : "none"}>{p.active ? "active" : "hidden"}</Badge> },
          { label: "Actions", render: (p) => (
            <div className="flex gap-2"><button className="btn-ghost btn-sm" onClick={() => edit(p)}>Edit</button><button className="btn-ghost btn-sm" onClick={() => toggle(p)}>{p.active ? "Hide" : "Show"}</button><button className="btn-danger btn-sm" onClick={() => remove(p)}>Delete</button></div>) },
        ]}
      />
    </div>
  );
}
