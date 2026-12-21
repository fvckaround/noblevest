import { json, requireAdmin } from "@/lib/api";
import Withdrawal from "@/lib/models/Withdrawal";
import User from "@/lib/models/User";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  void User;
  const withdrawals = await Withdrawal.find().populate("user", "fullName email").sort({ createdAt: -1 }).limit(300).lean();
  return json({ withdrawals });
}
