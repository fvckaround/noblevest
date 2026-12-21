const steps = [
  ["01", "Create your account", "Sign up in under a minute and verify your email with a one-time code."],
  ["02", "Fund your wallet", "Choose a crypto payment method, send your deposit and we confirm it quickly."],
  ["03", "Pick a plan", "Select the plan that matches your goals and start earning daily returns."],
  ["04", "Withdraw profits", "Request a withdrawal to your wallet whenever you like. Payouts are processed fast."],
];

export default function HowItWorks() {
  return (
    <section id="how" className="bg-ink-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-400">How it works</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Start earning in four simple steps</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([n, t, d]) => (
            <div key={n} className="rounded-2xl border border-white/10 bg-white/5 p-7">
              <span className="text-4xl font-extrabold text-blue-400/80">{n}</span>
              <h3 className="mt-4 text-lg font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
