"use client";
import Link from "next/link";
import { Users, ArrowDownToLine, ArrowUpFromLine, BadgeCheck, TrendingUp, Wallet } from "lucide-react";
import { useApi, money, dateFmt } from "@/lib/client";
import Spinner from "@/components/ui/Spinner";
import Badge from "@/components/ui/Badge";

export default function AdminOverview() {
  const { data: s, loading, error } = useApi("/api/admin/stats");
  if (loading) return <Spinner />;
  if (error || !s) return <p className="text-rose-600">{error}</p>;

  const cards = [
    ["Verified users", s.users, Users, "/admin/users"],
    ["Pending deposits", s.pendingDeposits, ArrowDownToLine, "/admin/deposits"],
    ["Pending withdrawals", s.pendingWithdrawals, ArrowUpFromLine, "/admin/withdrawals"],
    ["Pending KYC", s.pendingKyc, BadgeCheck, "/admin/kyc"],
    ["Active investments", s.activeInv, TrendingUp, "/admin/investments"],
    ["User balances", money(s.userBalances), Wallet, "/admin/users"],
  ];
  const money4 = [["Total deposits", s.totalDeposits], ["Total withdrawals", s.totalWithdrawals], ["Total invested", s.totalInvested]];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-extrabold text-ink-900">Overview</h1>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(([l, v, Icon, href]) => (
          <Link key={l} href={href} className="card flex items-center gap-4 p-5 transition hover:shadow-md">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><Icon size={22} /></span>
            <div><p className="text-sm text-slate-500">{l}</p><p className="text-2xl font-extrabold text-ink-900">{v}</p></div>
          </Link>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        {money4.map(([l, v]) => <div key={l} className="rounded-2xl bg-ink-900 p-5 text-white"><p className="text-sm text-slate-300">{l}</p><p className="mt-1 text-2xl font-extrabold text-blue-400">{money(v)}</p></div>)}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-bold text-ink-900">Recent signups</h2>
          <ul className="mt-4 divide-y divide-slate-100">{s.recentUsers.map((u) => (
            <li key={u._id} className="flex items-center justify-between py-3"><div><p className="text-sm font-semibold">{u.fullName}</p><p className="text-xs text-slate-500">{u.email}</p></div><p className="text-xs text-slate-500">{dateFmt(u.createdAt)}</p></li>
          ))}</ul>
        </div>
        <div className="card p-6">
          <h2 className="font-bold text-ink-900">Recent deposits</h2>
          <ul className="mt-4 divide-y divide-slate-100">{s.recentDeposits.length === 0 && <p className="py-6 text-center text-sm text-slate-500">None yet.</p>}{s.recentDeposits.map((d) => (
            <li key={d._id} className="flex items-center justify-between py-3"><div><p className="text-sm font-semibold">{d.user?.fullName || "User"} &middot; {money(d.amount)}</p><p className="text-xs text-slate-500">{dateFmt(d.createdAt)}</p></div><Badge status={d.status} /></li>
          ))}</ul>
        </div>
      </div>
    </div>
  );
}
