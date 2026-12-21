"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/ui/AuthShell";
import { api } from "@/lib/client";

export default function ForgotPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    await api("/api/auth/forgot-password", { method: "POST", body: { email } }).catch(() => {});
    router.push(`/reset-password?email=${encodeURIComponent(email)}`);
  }

  return (
    <AuthShell title="Forgot password?" subtitle="Enter your email and we will send you a reset code">
      <form onSubmit={submit} className="space-y-4">
        <div><label className="label">Email</label><input type="email" required className="input" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <button disabled={busy} className="btn-primary w-full !py-3">{busy ? "Sending..." : "Send reset code"}</button>
      </form>
    </AuthShell>
  );
}
