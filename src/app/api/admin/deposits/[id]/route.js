import { json, fail, requireAdmin } from "@/lib/api";
import Deposit from "@/lib/models/Deposit";
import User from "@/lib/models/User";
import Transaction from "@/lib/models/Transaction";
import { createNotification } from "@/lib/notify";
import { sendDepositStatusEmail, sendReferralBonusEmail } from "@/lib/email";

const REFERRAL_PERCENT = 5;

export async function PATCH(req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  const { action, note } = await req.json();
  if (!["approve", "reject"].includes(action)) return fail("Invalid action");
  const status = action === "approve" ? "approved" : "rejected";

  const dep = await Deposit.findOneAndUpdate({ _id: id, status: "pending" }, { status, note: note || "" }, { new: true });
  if (!dep) return fail("Deposit already processed or not found", 409);
  const user = await User.findById(dep.user);
  await Transaction.updateMany({ ref: String(dep._id), type: "deposit" }, { status: action === "approve" ? "completed" : "failed" });

  if (action === "approve" && user) {
    const priorApproved = await Deposit.countDocuments({ user: user._id, status: "approved", _id: { $ne: dep._id } });
    await User.updateOne({ _id: user._id }, { $inc: { balance: dep.amount } });
    await createNotification(user._id, "Deposit approved", `$${dep.amount.toFixed(2)} has been added to your balance.`, "success");

    // referral bonus on the referred user's first approved deposit
    if (priorApproved === 0 && user.referredBy) {
      const referrer = await User.findOne({ referralCode: user.referredBy });
      if (referrer) {
        const bonus = +(dep.amount * REFERRAL_PERCENT / 100).toFixed(2);
        await User.updateOne({ _id: referrer._id }, { $inc: { balance: bonus, referralEarnings: bonus } });
        await Transaction.create({ user: referrer._id, type: "referral", amount: bonus, status: "completed", description: `${REFERRAL_PERCENT}% referral bonus from ${user.fullName}`, ref: String(dep._id) });
        await createNotification(referrer._id, "Referral bonus", `You earned $${bonus.toFixed(2)} from ${user.fullName}'s first deposit.`, "success");
        await sendReferralBonusEmail(referrer.email, referrer.fullName, bonus, user.fullName);
      }
    }
  } else if (user) {
    await createNotification(user._id, "Deposit rejected", note || "Your deposit could not be confirmed.", "warning");
  }
  if (user) await sendDepositStatusEmail(user.email, user.fullName, dep, status);
  return json({ ok: true });
}
