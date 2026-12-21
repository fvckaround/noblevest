import { json, requireAdmin } from "@/lib/api";
import User from "@/lib/models/User";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const users = await User.find({ kycStatus: { $in: ["pending", "approved", "rejected"] } })
    .select("fullName email kycStatus kycDocType kycFront kycBack kycRejectedReason updatedAt")
    .sort({ updatedAt: -1 })
    .lean();
  return json({ users });
}
