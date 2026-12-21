import User from "@/lib/models/User";
import Investment from "@/lib/models/Investment";
import Transaction from "@/lib/models/Transaction";
import { createNotification } from "@/lib/notify";
import { sendMaturedEmail, sendAdminAlert } from "@/lib/email";

// Pays out matured investments (capital + profit). Safe to call often.
export async function settleInvestments(filter = {}) {
  const due = await Investment.find({ status: "active", endDate: { $lte: new Date() }, ...filter });
  for (const inv of due) {
    const claimed = await Investment.findOneAndUpdate({ _id: inv._id, status: "active" }, { status: "completed" });
    if (!claimed) continue;
    const user = await User.findByIdAndUpdate(
      inv.user,
      { $inc: { balance: inv.amount + inv.profit, totalEarnings: inv.profit } },
      { new: true }
    );
    await Transaction.create({
      user: inv.user,
      type: "profit",
      amount: inv.profit,
      status: "completed",
      description: `${inv.planName} plan matured (profit)`,
      ref: String(inv._id),
    });
    await createNotification(inv.user, "Investment matured", `${inv.planName}: $${(inv.amount + inv.profit).toFixed(2)} returned to your balance.`, "success");
    if (user) {
      await sendMaturedEmail(user.email, user.fullName, inv);
      await sendAdminAlert("Investment matured", `<p><b>${user.fullName}</b> (${user.email})'s <b>${inv.planName}</b> investment matured. $${(inv.amount + inv.profit).toFixed(2)} was credited to their balance.</p>`, "/admin/investments");
    }
  }
}
