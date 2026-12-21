"use client";
import Link from "next/link";
import { Wallet, TrendingUp, Coins, ArrowUpFromLine } from "lucide-react";
import { useApi, money, dateFmt } from "@/lib/client";
import Spinner from "@/components/ui/Spinner";
import Badge from "@/components/ui/Badge";

export default function Overview() {
  const { data, loading, error } = useApi("/api/dashboard");
  if (loading) return <Spinner />;
  if (error || !data) return <p className="text-rose-600">{error || "Failed to load"}</p>;
  const { user, active, recent, activeValue, expectedProfit } = data;

  const cards = [
    ["Available balance", user.balance, Wallet, "bg-blue-600 text-white"],
    ["Total invested", user.totalInvested, TrendingUp, "bg-sky-100 text-sky-700"],
    ["Total earnings", user.totalEarnings, Coins, "bg-amber-100 text-amber-700"],
    ["Total withdrawn", user.totalWithdrawn, ArrowUpFromLine, "bg-violet-100 text-violet-700"],
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, val, Icon, cls]) => (
          <div key={label} className="card p-5">
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${cls}`}><Icon size={22} /></span>
            <p className="mt-4 text-sm text-slate-500">{label}</p>
            <p className="mt-1 text-2xl font-extrabold text-ink-900">{money(val)}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/deposit" className="btn-primary">Make a deposit</Link>
        <Link href="/dashboard/invest" className="btn-dark">Start investing</Link>
        <Link href="/dashboard/withdraw" className="btn-ghost">Withdraw</Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="card p-6 lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-ink-900">Active investments</h2>
            <p className="text-xs text-slate-500">{money(activeValue)} working &middot; {money(expectedProfit)} expected profit</p>
          </div>
          {active.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">No active investments. <Link href="/dashboard/invest" className="font-semibold text-blue-600">Pick a plan</Link></p>
          ) : (
            <div className="mt-5 space-y-5">
              {active.map((i) => {
                const total = new Date(i.endDate) - new Date(i.startDate);
                const pct = Math.min(100, Math.max(0, ((Date.now() - new Date(i.startDate)) / total) * 100));
                return (
                  <div key={i._id}>
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-ink-900">{i.planName} &middot; {money(i.amount)}</span>
                      <span className="text-blue-600">+{money(i.profit)}</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-500" style={{ width: pct + "%" }} /></div>
                    <p className="mt-1 text-xs text-slate-500">Matures {dateFmt(i.endDate)}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="card p-6 lg:col-span-2">
          <h2 className="font-bold text-ink-900">Recent activity</h2>
          {recent.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">No transactions yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {recent.map((t) => (
                <li key={t._id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-semibold capitalize text-ink-900">{t.type}</p>
                    <p className="text-xs text-slate-500">{dateFmt(t.createdAt)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-ink-900">{money(t.amount)}</p>
                    <Badge status={t.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
