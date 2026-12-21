"use client";
import { useState } from "react";
import { useApi, api } from "@/lib/client";
import Alert from "@/components/ui/Alert";
import Spinner from "@/components/ui/Spinner";

export default function AdminSettings() {
  const { data, loading } = useApi("/api/admin/settings");
  const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirm: "" });
  const [msg, setMsg] = useState({ type: "", text: "" });

  async function submit(e) {
    e.preventDefault();
    if (form.newPassword !== form.confirm) return setMsg({ type: "error", text: "Passwords do not match" });
    try {
      await api("/api/admin/settings/password", { method: "POST", body: form });
      setMsg({ type: "ok", text: "Password updated successfully" });
      setForm({ currentPassword: "", newPassword: "", confirm: "" });
    } catch (err) { setMsg({ type: "error", text: err.message }); }
  }
  if (loading) return <Spinner />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-ink-900">Settings</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card space-y-3 p-6">
          <h2 className="font-bold text-ink-900">Platform</h2>
          <p className="text-sm text-slate-600">Admin email: <b>{data?.email}</b></p>
          <p className="text-sm text-slate-600">Referral bonus: <b>{data?.referralPercent}%</b> of the referred user&apos;s first approved deposit</p>
          <p className="text-sm text-slate-600">Site URL: <b>{data?.appUrl}</b></p>
        </div>
        <form onSubmit={submit} className="card space-y-4 p-6">
          <h2 className="font-bold text-ink-900">Change admin password</h2>
          {msg.text && <Alert type={msg.type}>{msg.text}</Alert>}
          <div><label className="label">Current password</label><input type="password" required className="input" value={form.currentPassword} onChange={(e) => setForm({ ...form, currentPassword: e.target.value })} /></div>
          <div><label className="label">New password (min 8 characters)</label><input type="password" required minLength={8} className="input" value={form.newPassword} onChange={(e) => setForm({ ...form, newPassword: e.target.value })} /></div>
          <div><label className="label">Confirm new password</label><input type="password" required className="input" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} /></div>
          <button className="btn-primary">Update password</button>
        </form>
      </div>
    </div>
  );
}
