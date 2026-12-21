import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Globe2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950 text-white">
      {/* photo layers: first one that loads is shown; the gradient below always renders */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1900&q=75'), url('https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1900&q=75'), url('https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=1900&q=75')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-700/40 via-transparent to-ink-950/40" />
      <svg className="absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden="true">
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" stroke="#93c5fd" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/60 via-ink-950/55 to-ink-950" />
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-1.5 text-xs font-semibold text-blue-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" /> Trusted by 48,000+ investors worldwide
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Invest with confidence.<br />
            <span className="bg-gradient-to-r from-blue-300 to-sky-400 bg-clip-text text-transparent">Grow with NobleVest.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            A professionally managed crypto investment platform with transparent plans, daily returns and fast, secure withdrawals. Start in minutes, stay in control.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/signup" className="btn-primary !px-7 !py-3.5 !text-base">Open free account <ArrowRight size={18} /></Link>
            <Link href="/plans" className="inline-flex items-center justify-center rounded-xl border border-white/20 px-7 py-3.5 text-base font-semibold text-white transition hover:bg-white/10">View plans</Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300">
            <span className="flex items-center gap-2"><ShieldCheck size={18} className="text-blue-400" /> Bank-grade security</span>
            <span className="flex items-center gap-2"><Zap size={18} className="text-blue-400" /> Fast payouts</span>
            <span className="flex items-center gap-2"><Globe2 size={18} className="text-blue-400" /> 120+ countries</span>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-300">Portfolio value</p>
              <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300">+18.4% this month</span>
            </div>
            <p className="mt-2 text-4xl font-extrabold">$24,860.42</p>
            <svg viewBox="0 0 300 100" className="mt-5 w-full">
              <defs>
                <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#60a5fa" stopOpacity=".45" />
                  <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 80 L30 70 L60 74 L90 55 L120 60 L150 40 L180 46 L210 28 L240 32 L270 14 L300 8 L300 100 L0 100Z" fill="url(#g)" />
              <path d="M0 80 L30 70 L60 74 L90 55 L120 60 L150 40 L180 46 L210 28 L240 32 L270 14 L300 8" fill="none" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[["Daily ROI", "up to 4.2%"], ["Min. deposit", "$50"], ["Payout", "< 24 hrs"]].map(([a, b]) => (
                <div key={a} className="rounded-xl bg-white/5 p-3">
                  <p className="text-xs text-slate-400">{a}</p>
                  <p className="mt-1 text-sm font-bold text-blue-300">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
