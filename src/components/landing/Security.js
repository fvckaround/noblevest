import { Lock, Fingerprint, BadgeDollarSign, ShieldCheck } from "lucide-react";

const items = [
  [Lock, "Email-verified accounts", "Every account is confirmed with a one-time code sent to your email before you can sign in and invest."],
  [Fingerprint, "Identity verification", "Upload your ID for KYC. Documents are stored privately and only reviewed by our compliance team."],
  [BadgeDollarSign, "Reviewed withdrawals", "Every withdrawal is checked by our team before payout, so your funds only go where you send them."],
  [ShieldCheck, "Verified deposits", "Each deposit is confirmed against the blockchain before it reaches your balance, and is credited only once."],
];

export default function Security() {
  return (
    <section id="security" className="bg-ink-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-400">Security</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">Your account and your money, protected.</h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(([Icon, title, text]) => (
            <div key={title} className="rounded-3xl border border-white/10 bg-ink-900 p-7 transition hover:-translate-y-1 hover:border-blue-500/50">
              <Icon className="text-blue-400" size={30} strokeWidth={1.8} />
              <h3 className="mt-6 text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
