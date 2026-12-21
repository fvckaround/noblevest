import { json, requireUser } from "@/lib/api";
import User from "@/lib/models/User";

export async function GET() {
  const { user, error } = await requireUser();
  if (error) return error;
  const referred = await User.find({ referredBy: user.referralCode, emailVerified: true })
    .select("fullName email createdAt")
    .sort({ createdAt: -1 })
    .lean();
  return json({
    code: user.referralCode,
    earnings: user.referralEarnings || 0,
    referred: referred.map((r) => ({ name: r.fullName, email: r.email.replace(/(.{2}).*(@.*)/, "$1***$2"), joined: r.createdAt })),
  });
}
