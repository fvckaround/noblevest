"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, ArrowDownToLine, ArrowUpFromLine, TrendingUp, Receipt, Users, UserCircle, Bell, LogOut, Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { api } from "@/lib/client";

const nav = [
  ["/dashboard", "Overview", LayoutDashboard],
  ["/dashboard/deposit", "Deposit", ArrowDownToLine],
  ["/dashboard/invest", "Invest", TrendingUp],
  ["/dashboard/withdraw", "Withdraw", ArrowUpFromLine],
  ["/dashboard/transactions", "Transactions", Receipt],
  ["/dashboard/referrals", "Referrals", Users],
  ["/dashboard/profile", "Profile & KYC", UserCircle],
];

export default function Shell({ children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [me, setMe] = useState(null);

  useEffect(() => {
    api("/api/me").then(setMe).catch(() => {});
  }, [pathname]);

  async function logout() {
    await api("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-ink-950 text-slate-300">
      <div className="px-6 py-6"><Logo /></div>
      <nav className="flex-1 space-y-1 px-3">
        {nav.map(([href, label, Icon]) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${active ? "bg-blue-600 text-white" : "hover:bg-white/5 hover:text-white"}`}>
              <Icon size={18} /> {label}
            </Link>
          );
        })}
      </nav>
      <button onClick={logout} className="m-4 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-rose-300 hover:bg-white/5"><LogOut size={18} /> Sign out</button>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebar}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-64">{sidebar}</div>
        </div>
      )}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/90 px-5 py-3.5 backdrop-blur">
          <button className="lg:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          <p className="hidden text-sm text-slate-500 lg:block">Welcome back, <span className="font-bold text-ink-900">{me?.user?.fullName?.split(" ")[0] || ""}</span></p>
          <div className="flex items-center gap-4">
            <span className="hidden rounded-full bg-blue-50 px-4 py-1.5 text-sm font-bold text-blue-700 sm:block">${Number(me?.user?.balance || 0).toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
            <Link href="/dashboard/notifications" className="relative rounded-full p-2 hover:bg-slate-100">
              <Bell size={20} />
              {me?.unread > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">{me.unread}</span>}
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-6xl p-5 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
