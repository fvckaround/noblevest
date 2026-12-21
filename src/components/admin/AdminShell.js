"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Users, ArrowDownToLine, ArrowUpFromLine, TrendingUp, Receipt, Wallet, Layers, BadgeCheck, Settings, LogOut, Menu, X, ShieldCheck } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { api } from "@/lib/client";

const nav = [
  ["/admin", "Overview", LayoutDashboard],
  ["/admin/users", "Users", Users],
  ["/admin/deposits", "Deposits", ArrowDownToLine],
  ["/admin/withdrawals", "Withdrawals", ArrowUpFromLine],
  ["/admin/investments", "Investments", TrendingUp],
  ["/admin/transactions", "Transactions", Receipt],
  ["/admin/wallets", "Wallets", Wallet],
  ["/admin/plans", "Plans", Layers],
  ["/admin/kyc", "KYC", BadgeCheck],
  ["/admin/settings", "Settings", Settings],
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  if (pathname === "/admin/login") return children;

  async function logout() {
    await api("/api/admin/auth/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-ink-950 text-slate-300">
      <div className="px-6 py-6"><Logo href="/admin" /><p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-blue-400"><ShieldCheck size={14} /> Admin panel</p></div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {nav.map(([href, label, Icon]) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${active ? "bg-blue-600 text-white" : "hover:bg-white/5 hover:text-white"}`}>
              <Icon size={18} /> {label}
            </Link>
          );
        })}
      </nav>
      <button onClick={logout} className="m-4 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-rose-300 hover:bg-white/5"><LogOut size={18} /> Sign out</button>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebar}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-64">{sidebar}</div>
        </div>
      )}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3.5 lg:hidden">
          <button onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          <span className="text-sm font-bold text-ink-900">NobleVest Admin</span>
          <span className="w-6" />
        </header>
        <main className="p-5 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
