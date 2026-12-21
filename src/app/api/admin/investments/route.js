import { json, requireAdmin } from "@/lib/api";
import Investment from "@/lib/models/Investment";
import User from "@/lib/models/User";
import { settleInvestments } from "@/lib/invest";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  void User;
  await settleInvestments();
  const investments = await Investment.find().populate("user", "fullName email").sort({ createdAt: -1 }).limit(300).lean();
  return json({ investments });
}
