"use client";
import { useState } from "react";
import { useApi, api, dateFmt } from "@/lib/client";
import Spinner from "@/components/ui/Spinner";
import Badge from "@/components/ui/Badge";

export default function AdminKyc() {
  const { data, loading, reload } = useApi("/api/admin/kyc");
  const [view, setView] = useState(null);

  async function act(u, action) {
    let reason = "";
    if (action === "reject") { reason = prompt("Reason for rejection:") || ""; if (!reason) return; }
    await api(`/api/admin/kyc/${u._id}`, { method: "PATCH", body: { action, reason } });
    setView(null); reload();
  }
  if (loading) return <Spinner />;
  const users = data?.users || [];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-ink-900">KYC submissions</h1>
      {users.length === 0 ? <div className="card py-14 text-center text-sm text-slate-500">No submissions yet.</div> : (
        <div className="grid gap-5 md:grid-cols-2">
          {users.map((u) => (
            <div key={u._id} className="card p-5">
              <div className="flex items-start justify-between">
                <div><p className="font-bold text-ink-900">{u.fullName}</p><p className="text-xs text-slate-500">{u.email}</p><p className="mt-1 text-xs text-slate-500">{u.kycDocType} &middot; {dateFmt(u.updatedAt)}</p></div>
                <Badge status={u.kycStatus} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[u.kycFront, u.kycBack].map((src, i) => src ? <img key={i} src={src} alt="" className="h-32 w-full cursor-zoom-in rounded-lg border object-cover" onClick={() => setView(src)} /> : null)}
              </div>
              {u.kycStatus === "pending" && (
                <div className="mt-4 flex gap-2"><button className="btn-primary btn-sm" onClick={() => act(u, "approve")}>Approve</button><button className="btn-danger btn-sm" onClick={() => act(u, "reject")}>Reject</button></div>
              )}
              {u.kycStatus === "rejected" && <p className="mt-3 text-xs text-rose-600">Reason: {u.kycRejectedReason}</p>}
            </div>
          ))}
        </div>
      )}
      {view && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6" onClick={() => setView(null)}><img src={view} alt="" className="max-h-full max-w-full rounded-xl" /></div>}
    </div>
  );
}
