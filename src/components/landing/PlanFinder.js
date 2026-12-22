import { getPlans } from "./PlansSection";
import PlanFinderClient from "./PlanFinderClient";

export default async function PlanFinder() {
  const plans = await getPlans();
  if (!plans.length) return null;
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Plan finder</p>
          <h2 className="mt-3 text-3xl font-extrabold text-ink-900 sm:text-4xl">Find the plan for your amount</h2>
        </div>
        <PlanFinderClient plans={plans} />
      </div>
    </section>
  );
}
