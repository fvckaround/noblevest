import { json, requireUser, publicUser } from "@/lib/api";
import { settleInvestments } from "@/lib/invest";
import User from "@/lib/models/User";
import Investment from "@/lib/models/Investment";
import Transaction from "@/lib/models/Transaction";

export async function GET() {
  const { user, error } = await requireUser();
  if (error) return error;
  await settleInvestments({ user: user._id });
  const fresh = await User.findById(user._id);
  const active = await Investment.find({ user: user._id, status: "active" }).sort({ endDate: 1 }).lean();
  const recent = await Transaction.find({ user: user._id }).sort({ createdAt: -1 }).limit(8).lean();
  const activeValue = active.reduce((s, i) => s + i.amount, 0);
  const expectedProfit = active.reduce((s, i) => s + i.profit, 0);
  return json({ user: publicUser(fresh), active, recent, activeValue, expectedProfit });
}
