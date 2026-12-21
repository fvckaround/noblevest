"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/ui/AuthShell";
import Alert from "@/components/ui/Alert";
import { api } from "@/lib/client";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api("/api/auth/login", { method: "POST", body: form });
      window.location.href = "/dashboard";
    } catch (err) {
      if (err.data?.needsVerify) return router.push(`/verify-otp?email=${encodeURIComponent(err.data.email)}`);
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to your NobleVest account" footer={<>New here? <Link href="/signup" className="font-semibold text-blue-600">Create an account</Link></>}>
      <form onSubmit={submit} className="space-y-4">
        <Alert>{error}</Alert>
        <div><label className="label">Email</label><input type="email" required className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
        <div>
          <div className="flex justify-between"><label className="label">Password</label><Link href="/forgot-password" className="text-xs font-semibold text-blue-600">Forgot?</Link></div>
          <input type="password" required className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>
        <button disabled={busy} className="btn-primary w-full !py-3">{busy ? "Signing in..." : "Sign in"}</button>
      </form>
    </AuthShell>
  );
}
