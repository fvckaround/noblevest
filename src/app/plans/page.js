import PublicShell from "@/components/layout/PublicShell";
import PlanCard from "@/components/landing/PlanCard";
import { getPlans } from "@/components/landing/PlansSection";

export const dynamic = "force-dynamic";
export const metadata = { title: "Investment Plans - NobleVest" };

export default async function PlansPage() {
  const plans = await getPlans();
  return (
    <PublicShell>
      <section className="bg-ink-950 py-16 text-center text-white">
        <h1 className="text-4xl font-extrabold">Investment Plans</h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-300">Transparent rates, fixed durations, capital returned at maturity.</p>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16">
        {plans.length === 0 ? (
          <p className="text-center text-slate-500">No plans available right now.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            {plans.map((p, i) => <PlanCard key={p._id} plan={p} highlight={plans.length === 3 ? i === 1 : false} />)}
          </div>
        )}
      </section>
    </PublicShell>
  );
}
