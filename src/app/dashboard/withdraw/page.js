"use client";
import { useState } from "react";
import { useApi, api, money, dateFmt } from "@/lib/client";
import Spinner from "@/components/ui/Spinner";
import Alert from "@/components/ui/Alert";
import Badge from "@/components/ui/Badge";

const COINS = ["USDT (TRC20)", "USDT (ERC20)", "BTC", "ETH", "BNB", "SOL", "LTC", "USDC"];

export default function WithdrawPage() {
  const me = useApi("/api/me");
  const history = useApi("/api/withdraw");
  const [form, setForm] = useState({ amount: "", coin: COINS[0], address: "" });
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg({ type: "", text: "" });
    try {
      await api("/api/withdraw", { method: "POST", body: form });
      setMsg({ type: "ok", text: "Withdrawal requested. It is pending admin approval." });
      setForm({ ...form, amount: "", address: "" });
      history.reload(); me.reload();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  }

  if (me.loading) return <Spinner />;
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-extrabold text-ink-900">Withdraw funds</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={submit} className="card space-y-4 p-6">
          <div className="rounded-xl bg-blue-50 p-4"><p className="text-xs text-blue-700">Available balance</p><p className="text-2xl font-extrabold text-blue-700">{money(me.data?.user?.balance)}</p></div>
          {msg.text && <Alert type={msg.type}>{msg.text}</Alert>}
          <div><label className="label">Coin / network</label>
            <select className="input" value={form.coin} onChange={(e) => setForm({ ...form, coin: e.target.value })}>{COINS.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label className="label">Wallet address</label><input required className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
          <div><label className="label">Amount (USD)</label><input type="number" min="10" step="any" required className="input" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="Minimum $10" /></div>
          <button disabled={busy} className="btn-primary w-full">{busy ? "Submitting..." : "Request withdrawal"}</button>
        </form>
        <div className="card p-6">
          <h2 className="font-bold text-ink-900">Withdrawal history</h2>
          {history.loading ? <Spinner /> : (history.data?.withdrawals || []).length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">No withdrawals yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {history.data.withdrawals.map((w) => (
                <li key={w._id} className="flex items-center justify-between py-3">
                  <div><p className="text-sm font-semibold text-ink-900">{money(w.amount)} &middot; {w.coin}</p><p className="text-xs text-slate-500">{dateFmt(w.createdAt)}</p></div>
                  <Badge status={w.status} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
