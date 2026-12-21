"use client";
import { useApi, money, dateFmt } from "@/lib/client";
import Spinner from "@/components/ui/Spinner";
import Badge from "@/components/ui/Badge";

export default function TransactionsPage() {
  const { data, loading } = useApi("/api/transactions");
  if (loading) return <Spinner />;
  const rows = data?.transactions || [];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-ink-900">Transactions</h1>
      <div className="card overflow-x-auto">
        {rows.length === 0 ? <p className="py-12 text-center text-sm text-slate-500">No transactions yet.</p> : (
          <table className="w-full">
            <thead><tr className="border-b border-slate-100"><th className="th">Type</th><th className="th">Description</th><th className="th">Amount</th><th className="th">Date</th><th className="th">Status</th></tr></thead>
            <tbody>{rows.map((t) => (
              <tr key={t._id} className="border-b border-slate-50"><td className="td font-semibold capitalize">{t.type}</td><td className="td text-slate-500">{t.description}</td><td className="td font-bold">{money(t.amount)}</td><td className="td">{dateFmt(t.createdAt)}</td><td className="td"><Badge status={t.status} /></td></tr>
            ))}</tbody>
          </table>
        )}
      </div>
    </div>
  );
}
