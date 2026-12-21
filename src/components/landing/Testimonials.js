import { Star } from "lucide-react";

const reviews = [
  ["Daniel Harris", "Manchester, UK", "Withdrawals hit my wallet the same day. NobleVest is the first platform that actually delivered what it promised."],
  ["Sarah Mitchell", "Austin, USA", "The dashboard is clean and I can see exactly when each plan matures. Great transparency from day one."],
  ["Liam Becker", "Berlin, Germany", "I started with the smallest plan and scaled up after my first payout. Support answered every question quickly."],
  ["Clara Rossi", "Rome, Italy", "Smooth deposits, quick approvals and a referral bonus that really adds up. Highly recommended."],
  ["Carlos Mendes", "Sao Paulo, Brazil", "Simple, professional and reliable. The daily returns are credited exactly as described."],
  ["Emily Zhang", "Singapore", "KYC took minutes and the whole experience feels as polished as a traditional investment firm."],
  ["Michael Turner", "London, UK", "I like that I can track every transaction. Never had a delay on a withdrawal request."],
  ["Priya Nair", "Mumbai, India", "Excellent support team. They guided me through my first deposit step by step."],
  ["Jonas Eriksson", "Stockholm, Sweden", "Clear terms, fair plans and consistent payouts. This is how an investment platform should work."],
  ["Grace Miller", "Denver, USA", "Fast, secure and easy to use on my phone. I have already referred three friends."],
];

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Testimonials</p>
          <h2 className="mt-3 text-3xl font-extrabold text-ink-900 sm:text-4xl">Loved by investors around the world</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map(([name, place, text]) => (
            <div key={name} className="card p-7">
              <div className="flex gap-0.5 text-amber-400">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">&ldquo;{text}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">{name.split(" ").map((x) => x[0]).join("")}</span>
                <div>
                  <p className="text-sm font-bold text-ink-900">{name}</p>
                  <p className="text-xs text-slate-500">{place}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
