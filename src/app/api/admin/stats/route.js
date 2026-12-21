import { json, requireAdmin, adminEmail } from "@/lib/api";
import User from "@/lib/models/User";
import Deposit from "@/lib/models/Deposit";
import Withdrawal from "@/lib/models/Withdrawal";
import Investment from "@/lib/models/Investment";
import { settleInvestments } from "@/lib/invest";

const sum = (arr) => arr[0]?.t || 0;

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  await settleInvestments();
  const notAdmin = { email: { $ne: adminEmail() } };
  const [users, pendingDeposits, pendingWithdrawals, pendingKyc, activeInv, dep, wd, inv, bal, recentUsers, recentDeposits] = await Promise.all([
    User.countDocuments({ ...notAdmin, emailVerified: true }),
    Deposit.countDocuments({ status: "pending" }),
    Withdrawal.countDocuments({ status: "pending" }),
    User.countDocuments({ kycStatus: "pending" }),
    Investment.countDocuments({ status: "active" }),
    Deposit.aggregate([{ $match: { status: "approved" } }, { $group: { _id: null, t: { $sum: "$amount" } } }]),
    Withdrawal.aggregate([{ $match: { status: "approved" } }, { $group: { _id: null, t: { $sum: "$amount" } } }]),
    Investment.aggregate([{ $group: { _id: null, t: { $sum: "$amount" } } }]),
    User.aggregate([{ $match: notAdmin }, { $group: { _id: null, t: { $sum: "$balance" } } }]),
    User.find(notAdmin).select("fullName email createdAt emailVerified balance").sort({ createdAt: -1 }).limit(6).lean(),
    Deposit.find().populate("user", "fullName email").sort({ createdAt: -1 }).limit(6).lean(),
  ]);
  return json({
    users, pendingDeposits, pendingWithdrawals, pendingKyc, activeInv,
    totalDeposits: sum(dep), totalWithdrawals: sum(wd), totalInvested: sum(inv), userBalances: sum(bal),
    recentUsers, recentDeposits,
  });
}
