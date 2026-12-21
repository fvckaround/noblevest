import bcrypt from "bcryptjs";
import { json, fail, requireUser, publicUser } from "@/lib/api";

export async function PATCH(req) {
  const { user, error } = await requireUser();
  if (error) return error;
  const { fullName, currentPassword, newPassword } = await req.json();
  if (fullName?.trim()) user.fullName = fullName.trim();
  if (newPassword) {
    if (newPassword.length < 6) return fail("New password must be at least 6 characters");
    if (!currentPassword || !(await bcrypt.compare(currentPassword, user.passwordHash))) return fail("Current password is incorrect");
    user.passwordHash = await bcrypt.hash(newPassword, 10);
  }
  await user.save();
  return json({ ok: true, user: publicUser(user) });
}
