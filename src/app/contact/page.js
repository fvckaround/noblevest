"use client";
import { useState } from "react";
import { Mail, Clock, MessageCircle } from "lucide-react";
import PublicShell from "@/components/layout/PublicShell";
import Alert from "@/components/ui/Alert";
import { api } from "@/lib/client";
import { WHATSAPP_NUMBER, whatsappLink } from "@/components/ui/WhatsAppButton";

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@noblevest.com";
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setMsg({ type: "", text: "" });
    try {
      await api("/api/contact", { method: "POST", body: form });
      setMsg({ type: "ok", text: "Message sent! We will get back to you shortly." });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  }

  return (
    <PublicShell>
      <section className="bg-ink-950 py-16 text-center text-white">
        <h1 className="text-4xl font-extrabold">Contact us</h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-300">Questions about your account or our plans? We are here to help.</p>
      </section>
      <section className="mx-auto grid max-w-5xl gap-8 px-5 py-14 md:grid-cols-5">
        <div className="space-y-4 md:col-span-2">
          {[[Mail, "Email", email], ["wa", "WhatsApp support", "+" + WHATSAPP_NUMBER.replace(/^(\d{2})(\d{4})(\d+)$/, "$1 $2 $3")], [Clock, "Response time", "Within 24 hours"], [MessageCircle, "Live chat", "Use the chat bubble on any page"]].map(([Icon, t, d]) => (
            Icon === "wa" ? (
              <a key={t} href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="card flex items-start gap-4 p-5 transition hover:shadow-md">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600"><MessageCircle size={22} /></span>
                <div><p className="text-sm font-bold text-ink-900">{t}</p><p className="text-sm text-slate-600">{d} - tap to chat</p></div>
              </a>
            ) : (
            <div key={t} className="card flex items-start gap-4 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><Icon size={22} /></span>
              <div><p className="text-sm font-bold text-ink-900">{t}</p><p className="text-sm text-slate-600">{d}</p></div>
            </div>
            )
          ))}
        </div>
        <form onSubmit={submit} className="card space-y-4 p-7 md:col-span-3">
          {msg.text && <Alert type={msg.type}>{msg.text}</Alert>}
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label">Full name</label><input className="input" required value={form.name} onChange={set("name")} /></div>
            <div><label className="label">Email</label><input type="email" className="input" required value={form.email} onChange={set("email")} /></div>
          </div>
          <div><label className="label">Subject</label><input className="input" value={form.subject} onChange={set("subject")} /></div>
          <div><label className="label">Message</label><textarea rows={5} className="input" required value={form.message} onChange={set("message")} /></div>
          <button disabled={busy} className="btn-primary w-full">{busy ? "Sending..." : "Send message"}</button>
        </form>
      </section>
    </PublicShell>
  );
}
