import bcrypt from "bcryptjs";
import { json, fail, requireUser, publicUser } from "@/lib/api";
import { sendNoticeEmail, sendAdminAlert } from "@/lib/email";

export async function PATCH(req) {
  const { user, error } = await requireUser();
  if (error) return error;
  const { fullName, currentPassword, newPassword } = await req.json();
  const oldName = user.fullName;
  if (fullName?.trim()) user.fullName = fullName.trim();
  if (newPassword) {
    if (newPassword.length < 6) return fail("New password must be at least 6 characters");
    if (!currentPassword || !(await bcrypt.compare(currentPassword, user.passwordHash))) return fail("Current password is incorrect");
    user.passwordHash = await bcrypt.hash(newPassword, 10);
  }
  await user.save();
  if (newPassword) {
    await sendNoticeEmail(user.email, user.fullName, "Your password was changed", "Your NobleVest password was just changed. If this was not you, contact support right away.", { label: "Open profile", url: "/dashboard/profile" });
    await sendAdminAlert("Password changed", `<p><b>${user.fullName}</b> (${user.email}) changed their password.</p>`, "/admin/users");
  }
  if (fullName?.trim() && fullName.trim() !== oldName) {
    await sendAdminAlert("Profile updated", `<p>${oldName} (${user.email}) changed their name to <b>${user.fullName}</b>.</p>`, "/admin/users");
  }
  return json({ ok: true, user: publicUser(user) });
}
