import { json, fail, requireAdmin } from "@/lib/api";
import User from "@/lib/models/User";
import Transaction from "@/lib/models/Transaction";
import Deposit from "@/lib/models/Deposit";
import Withdrawal from "@/lib/models/Withdrawal";
import Investment from "@/lib/models/Investment";
import Notification from "@/lib/models/Notification";
import { createNotification } from "@/lib/notify";

export async function PATCH(req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  const body = await req.json();
  const user = await User.findById(id);
  if (!user) return fail("User not found", 404);

  if (typeof body.suspended === "boolean") user.suspended = body.suspended;
  if (body.adjust !== undefined && body.adjust !== "") {
    const amt = Number(body.adjust);
    if (!amt) return fail("Invalid amount");
    if (user.balance + amt < 0) return fail("Balance cannot go below zero");
    user.balance += amt;
    await Transaction.create({ user: user._id, type: "adjustment", amount: Math.abs(amt), status: "completed", description: `Admin ${amt > 0 ? "credit" : "debit"}${body.reason ? ": " + body.reason : ""}` });
    await createNotification(user._id, "Balance updated", `Your balance was ${amt > 0 ? "credited" : "debited"} by $${Math.abs(amt).toFixed(2)}.`, amt > 0 ? "success" : "warning");
  }
  await user.save();
  return json({ ok: true });
}

export async function DELETE(_req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  await Promise.all([
    Transaction.deleteMany({ user: id }), Deposit.deleteMany({ user: id }), Withdrawal.deleteMany({ user: id }),
    Investment.deleteMany({ user: id }), Notification.deleteMany({ user: id }), User.findByIdAndDelete(id),
  ]);
  return json({ ok: true });
}
