import { json, requireAdmin } from "@/lib/api";
import Deposit from "@/lib/models/Deposit";
import User from "@/lib/models/User";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  void User;
  const deposits = await Deposit.find().populate("user", "fullName email").sort({ createdAt: -1 }).limit(300).lean();
  return json({ deposits });
}
