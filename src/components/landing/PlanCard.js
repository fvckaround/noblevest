import Link from "next/link";
import { Check } from "lucide-react";

export default function PlanCard({ plan, highlight }) {
  const total = (plan.dailyRate * plan.durationDays).toFixed(1);
  const items = [
    plan.maxAmount > 0 ? `$${plan.minAmount.toLocaleString()} - $${plan.maxAmount.toLocaleString()} investment` : `$${plan.minAmount.toLocaleString()}+ investment`,
    `${plan.dailyRate}% daily return`,
    `${plan.durationDays}-day duration`,
    `${total}% total return`,
    "Capital returned at maturity",
    "24/7 support",
  ];
  return (
    <div className={["relative rounded-3xl border p-8 transition hover:-translate-y-1", highlight ? "border-blue-500 bg-ink-900 text-white shadow-2xl shadow-blue-500/20" : "border-slate-200 bg-white text-ink-900 shadow-sm"].join(" ")}>
      {highlight && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-xs font-bold text-white">Most popular</span>}
      <h3 className="text-xl font-extrabold">{plan.name}</h3>
      <p className={["mt-1 text-sm", highlight ? "text-slate-300" : "text-slate-500"].join(" ")}>{plan.description}</p>
      <p className="mt-6 text-5xl font-extrabold text-blue-500">{plan.dailyRate}<span className="text-2xl">%</span></p>
      <p className={["text-sm", highlight ? "text-slate-300" : "text-slate-500"].join(" ")}>daily for {plan.durationDays} days</p>
      <ul className="mt-6 space-y-3 text-sm">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2.5"><Check size={18} className="mt-0.5 shrink-0 text-blue-500" /> {i}</li>
        ))}
      </ul>
      <Link href="/signup" className={highlight ? "btn-primary mt-8 w-full" : "btn-dark mt-8 w-full"}>Invest now</Link>
    </div>
  );
}
