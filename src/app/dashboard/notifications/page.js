"use client";
import { useEffect } from "react";
import { Bell } from "lucide-react";
import { useApi, api, dateFmt } from "@/lib/client";
import Spinner from "@/components/ui/Spinner";

export default function NotificationsPage() {
  const { data, loading } = useApi("/api/notifications");
  useEffect(() => { if (data?.notifications?.some((n) => !n.read)) api("/api/notifications", { method: "PATCH" }).catch(() => {}); }, [data]);
  if (loading) return <Spinner />;
  const list = data?.notifications || [];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-ink-900">Notifications</h1>
      <div className="card divide-y divide-slate-100">
        {list.length === 0 ? <p className="py-12 text-center text-sm text-slate-500">You&apos;re all caught up.</p> : list.map((n) => (
          <div key={n._id} className={`flex gap-4 p-5 ${n.read ? "" : "bg-blue-50/50"}`}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600"><Bell size={18} /></span>
            <div className="flex-1"><p className="text-sm font-bold text-ink-900">{n.title}</p><p className="text-sm text-slate-600">{n.message}</p><p className="mt-1 text-xs text-slate-400">{dateFmt(n.createdAt)}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
