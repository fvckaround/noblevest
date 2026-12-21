"use client";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import AuthShell from "@/components/ui/AuthShell";
import Alert from "@/components/ui/Alert";
import { api } from "@/lib/client";

function ResetForm() {
  const router = useRouter();
  const email = useSearchParams().get("email") || "";
  const [form, setForm] = useState({ code: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api("/api/auth/reset-password", { method: "POST", body: { email, ...form } });
      router.push("/login");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <AuthShell title="Reset password" subtitle={`Enter the code sent to ${email} and choose a new password`}>
      <form onSubmit={submit} className="space-y-4">
        <Alert>{error}</Alert>
        <div><label className="label">6-digit code</label><input required maxLength={6} className="input" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} /></div>
        <div><label className="label">New password</label><input type="password" required minLength={6} className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
        <button disabled={busy} className="btn-primary w-full !py-3">{busy ? "Saving..." : "Reset password"}</button>
      </form>
    </AuthShell>
  );
}

export default function ResetPage() {
  return <Suspense><ResetForm /></Suspense>;
}
