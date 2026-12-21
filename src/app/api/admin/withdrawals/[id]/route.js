import { json, fail, requireAdmin } from "@/lib/api";
import Withdrawal from "@/lib/models/Withdrawal";
import User from "@/lib/models/User";
import Transaction from "@/lib/models/Transaction";
import { createNotification } from "@/lib/notify";
import { sendWithdrawalStatusEmail } from "@/lib/email";

export async function PATCH(req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  const { action, note } = await req.json();
  if (!["approve", "reject"].includes(action)) return fail("Invalid action");
  const status = action === "approve" ? "approved" : "rejected";

  const w = await Withdrawal.findOneAndUpdate({ _id: id, status: "pending" }, { status, note: note || "" }, { new: true });
  if (!w) return fail("Withdrawal already processed or not found", 409);
  const user = await User.findById(w.user);
  await Transaction.updateMany({ ref: String(w._id), type: "withdrawal" }, { status: action === "approve" ? "completed" : "failed" });

  if (action === "approve") {
    await User.updateOne({ _id: w.user }, { $inc: { totalWithdrawn: w.amount } });
    await createNotification(w.user, "Withdrawal approved", `$${w.amount.toFixed(2)} has been sent to your ${w.coin} wallet.`, "success");
  } else {
    await User.updateOne({ _id: w.user }, { $inc: { balance: w.amount } }); // refund held funds
    await createNotification(w.user, "Withdrawal rejected", `$${w.amount.toFixed(2)} was returned to your balance.${note ? " " + note : ""}`, "warning");
  }
  if (user) await sendWithdrawalStatusEmail(user.email, user.fullName, w, status);
  return json({ ok: true });
}
