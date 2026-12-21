import { json, requireUser } from "@/lib/api";
import Transaction from "@/lib/models/Transaction";

export async function GET() {
  const { user, error } = await requireUser();
  if (error) return error;
  const transactions = await Transaction.find({ user: user._id }).sort({ createdAt: -1 }).limit(200).lean();
  return json({ transactions });
}
