import { json, fail, requireUser } from "@/lib/api";
import User from "@/lib/models/User";
import Plan from "@/lib/models/Plan";
import Investment from "@/lib/models/Investment";
import Transaction from "@/lib/models/Transaction";
import { settleInvestments } from "@/lib/invest";
import { createNotification } from "@/lib/notify";
import { sendInvestmentEmail, sendAdminAlert } from "@/lib/email";

export async function GET() {
  const { user, error } = await requireUser();
  if (error) return error;
  await settleInvestments({ user: user._id });
  const investments = await Investment.find({ user: user._id }).sort({ createdAt: -1 }).lean();
  return json({ investments });
}

export async function POST(req) {
  const { user, error } = await requireUser();
  if (error) return error;
  const { planId, amount } = await req.json();
  const amt = Number(amount);
  const plan = await Plan.findOne({ _id: planId, active: true });
  if (!plan) return fail("Plan not found");
  if (!amt || amt < plan.minAmount || (plan.maxAmount > 0 && amt > plan.maxAmount))
    return fail(plan.maxAmount > 0 ? `Amount must be between $${plan.minAmount} and $${plan.maxAmount} for this plan` : `Minimum amount for this plan is $${plan.minAmount}`);

  const debited = await User.findOneAndUpdate(
    { _id: user._id, balance: { $gte: amt } },
    { $inc: { balance: -amt, totalInvested: amt } }
  );
  if (!debited) return fail("Insufficient balance. Please make a deposit first.");

  const profit = +(amt * (plan.dailyRate / 100) * plan.durationDays).toFixed(2);
  const inv = await Investment.create({
    user: user._id,
    plan: plan._id,
    planName: plan.name,
    amount: amt,
    dailyRate: plan.dailyRate,
    durationDays: plan.durationDays,
    profit,
    endDate: new Date(Date.now() + plan.durationDays * 86400000),
  });
  await Transaction.create({ user: user._id, type: "investment", amount: amt, status: "completed", description: `${plan.name} plan investment`, ref: String(inv._id) });
  await createNotification(user._id, "Investment started", `$${amt.toFixed(2)} invested in ${plan.name}.`, "success");
  await sendInvestmentEmail(user.email, user.fullName, inv);
  await sendAdminAlert("New investment", `<p><b>${user.fullName}</b> (${user.email}) invested <b>$${amt.toFixed(2)}</b> in the <b>${plan.name}</b> plan.</p>`, "/admin/investments");
  return json({ ok: true, investment: inv });
}
