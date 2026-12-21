import bcrypt from "bcryptjs";
import { json, fail, requireAdmin } from "@/lib/api";
import User from "@/lib/models/User";

export async function POST(req) {
  const { admin, error } = await requireAdmin();
  if (error) return error;
  const { currentPassword, newPassword } = await req.json();
  if (!newPassword || newPassword.length < 8) return fail("New password must be at least 8 characters");
  const user = await User.findById(admin.sub);
  if (!user || !(await bcrypt.compare(currentPassword || "", user.passwordHash))) return fail("Current password is incorrect");
  user.passwordHash = await bcrypt.hash(newPassword, 10);
  await user.save();
  return json({ ok: true });
}
