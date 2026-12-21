"use client";
import { useState } from "react";
import { useApi, api, money, dateFmt } from "@/lib/client";
import Spinner from "@/components/ui/Spinner";
import Alert from "@/components/ui/Alert";
import Badge from "@/components/ui/Badge";

export default function InvestPage() {
  const plans = useApi("/api/plans");
  const invs = useApi("/api/investments-list");
  const me = useApi("/api/me");
  const [sel, setSel] = useState(null);
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg({ type: "", text: "" });
    try {
      await api("/api/invest", { method: "POST", body: { planId: sel._id, amount } });
      setMsg({ type: "ok", text: "Investment started successfully!" });
      setSel(null); setAmount("");
      invs.reload(); me.reload();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  }

  if (plans.loading) return <Spinner />;
  const expected = sel && Number(amount) ? (Number(amount) * sel.dailyRate / 100 * sel.durationDays) : 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-ink-900">Invest</h1>
        <span className="rounded-full bg-blue-50 px-4 py-1.5 text-sm font-bold text-blue-700">Balance: {money(me.data?.user?.balance)}</span>
      </div>
      {msg.text && <Alert type={msg.type}>{msg.text}</Alert>}

      <div className="grid gap-5 md:grid-cols-3">
        {(plans.data?.plans || []).map((p) => (
          <button key={p._id} onClick={() => { setSel(p); setMsg({ type: "", text: "" }); }} className={`card p-6 text-left transition hover:-translate-y-1 ${sel?._id === p._id ? "!border-blue-500 ring-2 ring-blue-500/30" : ""}`}>
            <h3 className="text-lg font-extrabold text-ink-900">{p.name}</h3>
            <p className="mt-3 text-4xl font-extrabold text-blue-600">{p.dailyRate}%<span className="text-base font-semibold text-slate-500"> / day</span></p>
            <p className="mt-3 text-sm text-slate-600">{p.maxAmount > 0 ? `${money(p.minAmount)} - ${money(p.maxAmount)}` : `${money(p.minAmount)}+`}</p>
            <p className="text-sm text-slate-600">{p.durationDays} days &middot; {(p.dailyRate * p.durationDays).toFixed(1)}% total</p>
          </button>
        ))}
      </div>

      {sel && (
        <form onSubmit={submit} className="card max-w-lg space-y-4 p-6">
          <h2 className="font-bold text-ink-900">Invest in {sel.name}</h2>
          <div><label className="label">Amount (USD)</label><input type="number" required min={sel.minAmount} max={sel.maxAmount > 0 ? sel.maxAmount : undefined} step="any" className="input" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={sel.maxAmount > 0 ? `${sel.minAmount} - ${sel.maxAmount}` : `${sel.minAmount}+`} /></div>
          {expected > 0 && <p className="rounded-xl bg-blue-50 p-3 text-sm text-blue-700">Expected profit: <b>{money(expected)}</b> &middot; Total return: <b>{money(Number(amount) + expected)}</b> after {sel.durationDays} days</p>}
          <div className="flex gap-3">
            <button disabled={busy} className="btn-primary flex-1">{busy ? "Processing..." : "Confirm investment"}</button>
            <button type="button" className="btn-ghost" onClick={() => setSel(null)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="card overflow-x-auto">
        <div className="p-6 pb-2"><h2 className="font-bold text-ink-900">My investments</h2></div>
        {invs.loading ? <Spinner /> : (invs.data?.investments || []).length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">No investments yet.</p>
        ) : (
          <table className="w-full">
            <thead><tr className="border-b border-slate-100"><th className="th">Plan</th><th className="th">Amount</th><th className="th">Profit</th><th className="th">Matures</th><th className="th">Status</th></tr></thead>
            <tbody>{invs.data.investments.map((i) => (
              <tr key={i._id} className="border-b border-slate-50"><td className="td font-semibold">{i.planName}</td><td className="td">{money(i.amount)}</td><td className="td text-blue-600">+{money(i.profit)}</td><td className="td">{dateFmt(i.endDate)}</td><td className="td"><Badge status={i.status} /></td></tr>
            ))}</tbody>
          </table>
        )}
      </div>
    </div>
  );
}
