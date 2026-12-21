"use client";
import { useState } from "react";
import { LogoMark } from "@/components/ui/Logo";
import Alert from "@/components/ui/Alert";
import { api } from "@/lib/client";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api("/api/admin/auth/login", { method: "POST", body: form });
      window.location.href = "/admin";
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-950 px-5">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-3xl bg-white p-8 shadow-2xl">
        <div className="text-center">
          <LogoMark size={60} className="mx-auto" />
          <h1 className="mt-4 text-2xl font-extrabold text-ink-900">Admin sign in</h1>
          <p className="text-sm text-slate-500">Authorized personnel only</p>
        </div>
        <Alert>{error}</Alert>
        <div><label className="label">Admin email</label><input type="email" required className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
        <div><label className="label">Password</label><input type="password" required className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
        <button disabled={busy} className="btn-primary w-full !py-3">{busy ? "Signing in..." : "Sign in"}</button>
      </form>
    </div>
  );
}
