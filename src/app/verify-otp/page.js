"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import AuthShell from "@/components/ui/AuthShell";
import Alert from "@/components/ui/Alert";
import { api } from "@/lib/client";

function VerifyForm() {
  const email = useSearchParams().get("email") || "";
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api("/api/auth/verify-otp", { method: "POST", body: { email, code } });
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }
  async function resend() {
    setError(""); setInfo("");
    await api("/api/auth/resend-otp", { method: "POST", body: { email } }).catch(() => {});
    setInfo("A new code has been sent.");
  }

  return (
    <AuthShell title="Verify your email" subtitle={`Enter the 6-digit code we sent to ${email || "your email"}`}>
      <form onSubmit={submit} className="space-y-4">
        <Alert>{error}</Alert>
        <Alert type="ok">{info}</Alert>
        <input required inputMode="numeric" maxLength={6} placeholder="000000" className="input text-center text-2xl font-bold tracking-[0.5em]" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />
        <button disabled={busy || code.length !== 6} className="btn-primary w-full !py-3">{busy ? "Verifying..." : "Verify & continue"}</button>
        <button type="button" onClick={resend} className="w-full text-center text-sm font-semibold text-blue-600">Resend code</button>
      </form>
    </AuthShell>
  );
}

export default function VerifyPage() {
  return <Suspense><VerifyForm /></Suspense>;
}
