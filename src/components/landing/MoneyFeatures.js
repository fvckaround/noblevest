import { LineChart, PieChart, Wallet, Receipt, Bell, Headphones } from "lucide-react";

const items = [
  [LineChart, "Live market prices", "Follow Bitcoin, Ethereum and other major coins with live prices right on the site."],
  [PieChart, "Clear plans", "Each plan shows its minimum, daily rate, duration and total return before you invest."],
  [Wallet, "Fund with crypto", "Deposit with major cryptocurrencies. Your balance is credited once the transfer is confirmed."],
  [Receipt, "Terms shown up front", "Your expected profit and payout date are shown when you invest, and your terms stay fixed for that investment."],
  [Bell, "Every movement on record", "See your full transaction history and get notified when a deposit, withdrawal or investment changes status."],
  [Headphones, "Help when you need it", "Reach our team through live chat or WhatsApp whenever you have a question."],
];

export default function MoneyFeatures() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Transparency</p>
          <h2 className="mt-3 text-3xl font-extrabold text-ink-900 sm:text-5xl">See exactly where your money is.</h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([Icon, t, d]) => (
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
