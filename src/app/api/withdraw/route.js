import { json, fail, requireUser } from "@/lib/api";
import User from "@/lib/models/User";
import Withdrawal from "@/lib/models/Withdrawal";
import Transaction from "@/lib/models/Transaction";
import { createNotification } from "@/lib/notify";
import { sendAdminAlert, sendNoticeEmail } from "@/lib/email";

export async function GET() {
  const { user, error } = await requireUser();
  if (error) return error;
  const withdrawals = await Withdrawal.find({ user: user._id }).sort({ createdAt: -1 }).limit(50).lean();
  return json({ withdrawals });
}

export async function POST(req) {
  const { user, error } = await requireUser();
  if (error) return error;
  const { amount, coin, address } = await req.json();
  const amt = Number(amount);
  if (!amt || amt < 10) return fail("Minimum withdrawal is $10");
  if (!coin || !address?.trim()) return fail("Coin and wallet address are required");

  // hold funds immediately (refunded if rejected)
  const held = await User.findOneAndUpdate({ _id: user._id, balance: { $gte: amt } }, { $inc: { balance: -amt } });
  if (!held) return fail("Insufficient balance");

  const w = await Withdrawal.create({ user: user._id, amount: amt, coin, address: address.trim() });
  await Transaction.create({ user: user._id, type: "withdrawal", amount: amt, status: "pending", description: `Withdrawal to ${coin} wallet`, ref: String(w._id) });
  await createNotification(user._id, "Withdrawal requested", `Your $${amt.toFixed(2)} withdrawal is pending approval.`, "info");
  await sendNoticeEmail(user.email, user.fullName, "Withdrawal request received - pending", `Your withdrawal request of <b>$${amt.toFixed(2)}</b> in ${coin} was received and is pending approval. The amount is held until it is processed.`);
  await sendAdminAlert("New withdrawal request", `<p><b>${user.fullName}</b> (${user.email}) requested a withdrawal of <b>$${amt.toFixed(2)}</b> in ${coin}.<br/>Address: <code>${address.trim()}</code></p>`, "/admin/withdrawals");
  return json({ ok: true, withdrawal: w });
}
