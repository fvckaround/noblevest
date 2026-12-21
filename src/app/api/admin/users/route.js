import { json, requireAdmin, adminEmail } from "@/lib/api";
import User from "@/lib/models/User";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const users = await User.find({ email: { $ne: adminEmail() } })
    .select("-passwordHash -otpCode -kycFront -kycBack")
    .sort({ createdAt: -1 })
    .lean();
  return json({ users });
}
