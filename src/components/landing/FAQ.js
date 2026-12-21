"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  ["How do I start investing?", "Create and verify your account, make a deposit using one of our supported cryptocurrencies, then choose a plan from your dashboard."],
  ["How long do deposits take to be approved?", "Deposits are reviewed by our team and are typically approved within minutes once the transaction is confirmed on the network."],
  ["When can I withdraw?", "You can request a withdrawal at any time from your available balance. Requests are reviewed and processed quickly."],
  ["How are profits calculated?", "Each plan has a fixed daily rate and duration. Your capital and total profit are credited to your balance when the plan matures."],
  ["Is there a referral program?", "Yes. Share your referral link and earn a 5% bonus when each referred user's first deposit is approved."],
  ["Is KYC required?", "We encourage all clients to verify their identity. It protects your account and keeps the platform compliant."],
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-5">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">FAQ</p>
          <h2 className="mt-3 text-3xl font-extrabold text-ink-900 sm:text-4xl">Questions, answered</h2>
        </div>
        <div className="mt-12 space-y-3">
          {faqs.map(([q, a], i) => (
            <div key={q} className="card overflow-hidden">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between px-6 py-4 text-left font-semibold text-ink-900">
                {q}
                <ChevronDown size={18} className={`shrink-0 transition ${open === i ? "rotate-180 text-blue-600" : ""}`} />
              </button>
              {open === i && <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
