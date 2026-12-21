import { json, requireAdmin } from "@/lib/api";
import Transaction from "@/lib/models/Transaction";
import User from "@/lib/models/User";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  void User;
  const transactions = await Transaction.find().populate("user", "fullName email").sort({ createdAt: -1 }).limit(400).lean();
  return json({ transactions });
}
