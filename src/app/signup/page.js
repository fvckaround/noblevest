"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AuthShell from "@/components/ui/AuthShell";
import Alert from "@/components/ui/Alert";
import { api } from "@/lib/client";
import { COUNTRIES } from "@/lib/countries";

function SignupForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [form, setForm] = useState({ fullName: "", email: "", country: "", phone: "", password: "", confirmPassword: "", referralCode: params.get("ref") || "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const d = await api("/api/auth/signup", { method: "POST", body: form });
      if (d.verified) { window.location.href = "/dashboard"; return; }
      router.push(`/verify-otp?email=${encodeURIComponent(d.email)}`);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <AuthShell title="Create your account" subtitle="Start investing in just a few minutes" footer={<>Already registered? <Link href="/login" className="font-semibold text-blue-600">Sign in</Link></>}>
      <form onSubmit={submit} className="space-y-4">
        <Alert>{error}</Alert>
        <div><label className="label">Full name</label><input required className="input" value={form.fullName} onChange={set("fullName")} /></div>
        <div><label className="label">Email</label><input type="email" required className="input" value={form.email} onChange={set("email")} /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">Country</label>
            <select required className="input" value={form.country} onChange={set("country")}>
              <option value="">Select country</option>
              {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div><label className="label">Phone number</label><input type="tel" required className="input" placeholder="+44 7947 173257" value={form.phone} onChange={set("phone")} /></div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">Password</label><input type="password" required minLength={6} className="input" value={form.password} onChange={set("password")} /></div>
          <div><label className="label">Confirm password</label><input type="password" required className="input" value={form.confirmPassword} onChange={set("confirmPassword")} /></div>
        </div>
        <div><label className="label">Referral code (optional)</label><input className="input uppercase" value={form.referralCode} onChange={set("referralCode")} /></div>
        <button disabled={busy} className="btn-primary w-full !py-3">{busy ? "Creating account..." : "Create account"}</button>
        <p className="text-center text-xs text-slate-400">By signing up you agree to our <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.</p>
      </form>
    </AuthShell>
  );
}

export default function SignupPage() {
  return <Suspense><SignupForm /></Suspense>;
}
