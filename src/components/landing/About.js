import { ShieldCheck, LineChart, Wallet, Headphones, Lock, Users } from "lucide-react";

const features = [
  [ShieldCheck, "Secure by design", "Encrypted sessions, email verification and strict admin controls protect every account."],
  [LineChart, "Transparent returns", "Every plan shows its daily rate, duration and expected profit before you invest."],
  [Wallet, "Flexible funding", "Fund with major cryptocurrencies and withdraw to your own wallet any time."],
  [Headphones, "Real human support", "Our team is available around the clock through live chat and email."],
  [Lock, "KYC verified platform", "Identity verification keeps the community safe and compliant."],
  [Users, "Rewarding referrals", "Earn a 5% bonus when the people you invite make their first deposit."],
];

export default function About() {
  return (
    <section id="about" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Why NobleVest</p>
          <h2 className="mt-3 text-3xl font-extrabold text-ink-900 sm:text-4xl">Built for investors who value clarity</h2>
          <p className="mt-4 text-slate-600">We combine disciplined crypto strategies with an interface that makes tracking, funding and withdrawing simple.</p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, t, d]) => (
            <div key={t} className="card p-7 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600"><Icon size={24} /></span>
              <h3 className="mt-5 text-lg font-bold text-ink-900">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
