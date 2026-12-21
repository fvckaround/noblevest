"use client";
import { useState } from "react";
import { Copy, Check, Gift } from "lucide-react";
import { useApi, money, dateFmt } from "@/lib/client";
import Spinner from "@/components/ui/Spinner";

export default function ReferralsPage() {
  const { data, loading } = useApi("/api/referrals");
  const [copied, setCopied] = useState(false);
  if (loading) return <Spinner />;
  const link = `${typeof window !== "undefined" ? window.location.origin : ""}/signup?ref=${data?.code}`;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-ink-900">Referrals</h1>
      <div className="rounded-2xl bg-gradient-to-br from-ink-900 to-ink-700 p-7 text-white">
        <Gift className="text-blue-400" size={28} />
        <h2 className="mt-3 text-xl font-bold">Earn 5% on every friend&apos;s first deposit</h2>
        <p className="mt-1 text-sm text-slate-300">Your bonus is credited automatically when their deposit is approved.</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input readOnly value={link} className="flex-1 rounded-xl bg-white/10 px-4 py-2.5 text-sm text-white outline-none" />
          <button className="btn-primary" onClick={() => { navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
            {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copied" : "Copy link"}
          </button>
        </div>
        <p className="mt-3 text-xs text-slate-400">Referral code: <b className="text-blue-300">{data?.code}</b></p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="card p-5"><p className="text-sm text-slate-500">Total referrals</p><p className="mt-1 text-3xl font-extrabold text-ink-900">{data?.referred?.length || 0}</p></div>
        <div className="card p-5"><p className="text-sm text-slate-500">Referral earnings</p><p className="mt-1 text-3xl font-extrabold text-blue-600">{money(data?.earnings)}</p></div>
      </div>
      <div className="card p-6">
        <h2 className="font-bold text-ink-900">People you referred</h2>
        {(data?.referred || []).length === 0 ? <p className="py-8 text-center text-sm text-slate-500">No referrals yet. Share your link to get started.</p> : (
          <ul className="mt-4 divide-y divide-slate-100">
            {data.referred.map((r, i) => (
              <li key={i} className="flex items-center justify-between py-3"><div><p className="text-sm font-semibold text-ink-900">{r.name}</p><p className="text-xs text-slate-500">{r.email}</p></div><p className="text-xs text-slate-500">{dateFmt(r.joined)}</p></li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
