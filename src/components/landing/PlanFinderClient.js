"use client";
import { useState } from "react";
import Link from "next/link";

const money = (n) => "$" + Number(n).toLocaleString(undefined, { maximumFractionDigits: 2 });

export default function PlanFinderClient({ plans }) {
  const [val, setVal] = useState("");
  const amt = Number(String(val).replace(/[^0-9.]/g, ""));
  const lowest = plans.length ? Math.min(...plans.map((p) => p.minAmount)) : 0;
  const plan = amt > 0 ? plans.find((p) => amt >= p.minAmount && (!p.maxAmount || amt <= p.maxAmount)) : null;

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
      <h3 className="text-2xl font-extrabold text-ink-900">Try an amount</h3>
      <p className="mt-1 text-sm text-slate-500">See which plan it fits and what it could return.</p>
      <div className="relative mt-6">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-slate-400">$</span>
        <input
          inputMode="decimal"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-10 pr-4 text-2xl font-bold text-ink-900 outline-none focus:border-blue-500"
          aria-label="Amount in dollars"
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {[500, 5000, 15000, 50000].map((n) => (
          <button key={n} type="button" onClick={() => setVal(String(n))} className="rounded-full border border-slate-200 px-4 py-1.5 text-sm text-slate-600 transition hover:border-blue-500 hover:text-blue-600">
            {money(n)}
          </button>
        ))}
      </div>
      <div className="mt-6 border-t border-slate-200 pt-6 text-sm">
        {!amt ? (
          <p className="text-slate-500">Enter an amount to see the matching plan.</p>
        ) : plan ? (
          <div>
            <p className="text-slate-500">Best fit: <span className="font-bold text-ink-900">{plan.name}</span></p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Daily rate</p><p className="text-xl font-extrabold text-blue-600">{plan.dailyRate}%</p></div>
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Duration</p><p className="text-xl font-extrabold text-ink-900">{plan.durationDays} days</p></div>
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Expected profit</p><p className="text-xl font-extrabold text-ink-900">{money((amt * plan.dailyRate * plan.durationDays) / 100)}</p></div>
            </div>
            <p className="mt-4 text-slate-600">Paid at maturity: capital plus profit, <span className="font-bold text-ink-900">{money(amt + (amt * plan.dailyRate * plan.durationDays) / 100)}</span>.</p>
            <Link href="/signup" className="btn-primary mt-5 inline-flex">Invest now</Link>
          </div>
        ) : amt < lowest ? (
          <p className="text-slate-600">The lowest plan starts at <span className="font-bold text-ink-900">{money(lowest)}</span>.</p>
        ) : (
          <p className="text-slate-600">No single plan covers this exact amount. See the plans above for the available ranges.</p>
        )}
      </div>
    </div>
  );
}
