"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { useApi, api, money, dateFmt } from "@/lib/client";
import Spinner from "@/components/ui/Spinner";
import Alert from "@/components/ui/Alert";
import Badge from "@/components/ui/Badge";

export default function DepositPage() {
  const wallets = useApi("/api/wallets");
  const history = useApi("/api/deposit");
  const [walletId, setWalletId] = useState("");
  const [amount, setAmount] = useState("");
  const [txHash, setTxHash] = useState("");
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  if (wallets.loading) return <Spinner />;
  const list = wallets.data?.wallets || [];
  const selected = list.find((w) => w._id === walletId);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg({ type: "", text: "" });
    try {
      await api("/api/deposit", { method: "POST", body: { amount, walletId, txHash } });
      setMsg({ type: "ok", text: "Deposit submitted. It will be credited once approved." });
      setAmount(""); setTxHash("");
      history.reload();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-extrabold text-ink-900">Deposit funds</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={submit} className="card space-y-4 p-6">
          {msg.text && <Alert type={msg.type}>{msg.text}</Alert>}
          <div>
            <label className="label">Payment method</label>
            <select required className="input" value={walletId} onChange={(e) => setWalletId(e.target.value)}>
              <option value="">Select coin / network</option>
              {list.map((w) => <option key={w._id} value={w._id}>{w.coin}{w.network ? ` (${w.network})` : ""}</option>)}
            </select>
          </div>
          {selected && (
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-500">Send exactly to this {selected.coin} address</p>
              <div className="mt-2 flex items-center gap-2">
                <code className="flex-1 break-all text-sm font-semibold text-ink-900">{selected.address}</code>
                <button type="button" className="btn-ghost btn-sm" onClick={() => { navigator.clipboard.writeText(selected.address); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
              {selected.network && <p className="mt-2 text-xs text-amber-600">Network: {selected.network}. Sending on the wrong network may result in lost funds.</p>}
            </div>
          )}
          <div><label className="label">Amount (USD)</label><input type="number" min="10" step="any" required className="input" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Minimum $10" /></div>
          <div><label className="label">Transaction hash (optional)</label><input className="input" value={txHash} onChange={(e) => setTxHash(e.target.value)} /></div>
          <button disabled={busy || !walletId} className="btn-primary w-full">{busy ? "Submitting..." : "I have made the payment"}</button>
          {list.length === 0 && <p className="text-xs text-slate-500">No payment methods available right now. Please contact support.</p>}
        </form>

        <div className="card p-6">
          <h2 className="font-bold text-ink-900">Deposit history</h2>
          {history.loading ? <Spinner /> : (history.data?.deposits || []).length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">No deposits yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {history.data.deposits.map((d) => (
                <li key={d._id} className="flex items-center justify-between py-3">
                  <div><p className="text-sm font-semibold text-ink-900">{money(d.amount)} &middot; {d.coin}</p><p className="text-xs text-slate-500">{dateFmt(d.createdAt)}</p></div>
                  <Badge status={d.status} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
