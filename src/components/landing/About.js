import { ShieldCheck, LineChart, Wallet, Headphones, Lock, Users } from "lucide-react";

const features = [
  [ShieldCheck, "Secure by design", "Encrypted sessions, email verification and strict admin controls protect every account."],
  [LineChart, "Transparent returns", "Every plan shows its daily rate, duration and expected profit before you invest."],
  [Wallet, "Flexible funding", "Fund with major cryptocurrencies and withdraw to your own wallet any time."],
  [Headphones, "Real human support", "Our team is available around the clock through live chat and email."],
  [Lock, "KYC verified platform", "Identity verification keeps the community safe and compliant."],
  [Users, "Rewarding referrals", "Earn a 5% bonus when the people you invite make their first deposit."],
];

const paragraphs = [
  "Noblevests is a financial organization generating a passive income source for investors around the globe. The Company serves the clients to their best advantage. Minimization of risk for investors is one of the most important elements of our business. We take care of your data safety using interactive safety algorithms and hi-tech data encryption. We guarantee each of our investor that their deposits are well protected.",
  "Noblevests is an international company dealing in cryptocurrency trade, real estate, gold mining, oil and gas. Company's income is generated due to successful transactions on the cryptocurrency market. Only highly skilled professionals of various fields of expertise work at our Company. Their well-coordinated work is no doubt the key to success of our business. Our employees are our most valuable asset distinguishing us among our rivals.",
  "Nowadays, Noblevests is one of the most successful investment companies in the world. It demonstrates financial stability, profitability and high liquidity of long-term investments into our business. There is a big number of professional traders among our staff and over 20 offices around the world.",
  "Noblevests investors are always happy with the stable result as it is our Company that demonstrates the highest income level and unfailing deposit accruals. Due to your investments our Company will be able to boost capacity and cover even more scopes of trade on the market. We raise our own income, which results in bringing profit to you.",
];

export default function About({ standalone = false }) {
  return (
    <section id="about" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5">
        {!standalone && (
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">About us</p>
          <h2 className="mt-3 text-3xl font-extrabold text-ink-900 sm:text-4xl">About NobleVests</h2>
        </div>
        )}
        <div className="mx-auto mt-12 max-w-4xl space-y-5 text-center text-base leading-relaxed text-slate-700">
          {paragraphs.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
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
