"use client";
import { useState } from "react";
import { BadgeCheck, Upload } from "lucide-react";
import { useApi, api } from "@/lib/client";
import Spinner from "@/components/ui/Spinner";
import Alert from "@/components/ui/Alert";
import Badge from "@/components/ui/Badge";

function toDataUrl(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();
    reader.onload = () => {
      img.onload = () => {
        const max = 1100;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = img.width * scale; c.height = img.height * scale;
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function ProfilePage() {
  const me = useApi("/api/me");
  const [name, setName] = useState("");
  const [pw, setPw] = useState({ currentPassword: "", newPassword: "" });
  const [kyc, setKyc] = useState({ docType: "National ID", front: "", back: "" });
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);

  if (me.loading) return <Spinner />;
  const u = me.data?.user;

  const flash = (type, text) => { setMsg({ type, text }); window.scrollTo({ top: 0, behavior: "smooth" }); };

  async function saveProfile(e) {
    e.preventDefault();
    try { await api("/api/profile", { method: "PATCH", body: { fullName: name || u.fullName, ...(pw.newPassword ? pw : {}) } }); flash("ok", "Profile updated"); setPw({ currentPassword: "", newPassword: "" }); me.reload(); }
    catch (err) { flash("error", err.message); }
  }
  async function pick(side, file) { if (file) setKyc({ ...kyc, [side]: await toDataUrl(file) }); }
  async function submitKyc(e) {
    e.preventDefault(); setBusy(true);
    try { await api("/api/kyc", { method: "POST", body: kyc }); flash("ok", "KYC submitted for review"); me.reload(); }
    catch (err) { flash("error", err.message); } finally { setBusy(false); }
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-extrabold text-ink-900">Profile & KYC</h1>
      {msg.text && <Alert type={msg.type}>{msg.text}</Alert>}
      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={saveProfile} className="card space-y-4 p-6">
          <h2 className="font-bold text-ink-900">Account details</h2>
          <div><label className="label">Full name</label><input className="input" defaultValue={u.fullName} onChange={(e) => setName(e.target.value)} /></div>
          <div><label className="label">Email</label><input className="input bg-slate-50" value={u.email} readOnly /></div>
          <hr className="border-slate-100" />
          <p className="text-sm font-semibold text-ink-900">Change password</p>
          <div><label className="label">Current password</label><input type="password" className="input" value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} /></div>
          <div><label className="label">New password</label><input type="password" className="input" value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} /></div>
          <button className="btn-primary">Save changes</button>
        </form>

        <div className="card p-6">
          <div className="flex items-center justify-between"><h2 className="font-bold text-ink-900">Identity verification</h2><Badge status={u.kycStatus === "none" ? "none" : u.kycStatus}>{u.kycStatus === "none" ? "Not submitted" : u.kycStatus}</Badge></div>
          {u.kycStatus === "approved" ? (
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-blue-50 p-4 text-blue-700"><BadgeCheck /> Your identity is verified.</div>
          ) : u.kycStatus === "pending" ? (
            <p className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-700">Your documents are under review. We will email you once complete.</p>
          ) : (
            <form onSubmit={submitKyc} className="mt-5 space-y-4">
              {u.kycStatus === "rejected" && <Alert>Rejected: {u.kycRejectedReason}. Please resubmit.</Alert>}
              <div><label className="label">Document type</label>
                <select className="input" value={kyc.docType} onChange={(e) => setKyc({ ...kyc, docType: e.target.value })}><option>National ID</option><option>Passport</option><option>Driver&apos;s License</option></select></div>
              {[["front", "Front of ID"], ["back", "Back of ID"]].map(([side, label]) => (
                <div key={side}>
                  <label className="label">{label}</label>
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 p-4 text-sm text-slate-500 hover:border-blue-500">
                    {kyc[side] ? <img src={kyc[side]} alt="" className="max-h-32 rounded-lg" /> : <><Upload size={22} /> Click to upload</>}
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => pick(side, e.target.files?.[0])} />
                  </label>
                </div>
              ))}
              <button disabled={busy || !kyc.front || !kyc.back} className="btn-primary w-full">{busy ? "Submitting..." : "Submit for verification"}</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
