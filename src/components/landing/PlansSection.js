import dbConnect from "@/lib/db";
import Plan from "@/lib/models/Plan";
import PlanCard from "./PlanCard";

export async function getPlans() {
  try {
    await dbConnect();
    const plans = await Plan.find({ active: true }).sort({ order: 1, minAmount: 1 }).lean();
    return JSON.parse(JSON.stringify(plans));
  } catch {
    return [];
  }
}

export default async function PlansSection() {
  const plans = await getPlans();
  return (
    <section id="plans" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Investment plans</p>
          <h2 className="mt-3 text-3xl font-extrabold text-ink-900 sm:text-4xl">Choose the plan that fits your goals</h2>
          <p className="mt-4 text-slate-600">Clear rates, fixed durations and no hidden fees.</p>
        </div>
        {plans.length === 0 ? (
          <p className="mt-12 text-center text-slate-500">Plans are being updated. Please check back shortly.</p>
        ) : (
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {plans.map((p, i) => <PlanCard key={p._id} plan={p} highlight={plans.length === 3 ? i === 1 : false} />)}
          </div>
        )}
      </div>
    </section>
  );
}
