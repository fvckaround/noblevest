import { json, fail, requireAdmin } from "@/lib/api";
import User from "@/lib/models/User";
import { createNotification } from "@/lib/notify";
import { sendKycStatusEmail } from "@/lib/email";

export async function PATCH(req, { params }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  const { action, reason } = await req.json();
  const user = await User.findById(id);
  if (!user) return fail("User not found", 404);
  if (action === "approve") {
    user.kycStatus = "approved";
    user.kycRejectedReason = "";
    await createNotification(user._id, "KYC approved", "Your identity has been verified.", "success");
  } else if (action === "reject") {
    user.kycStatus = "rejected";
    user.kycRejectedReason = reason || "Documents were unclear";
    await createNotification(user._id, "KYC rejected", user.kycRejectedReason, "warning");
  } else return fail("Invalid action");
  await user.save();
  await sendKycStatusEmail(user.email, user.fullName, user.kycStatus, user.kycRejectedReason);
  return json({ ok: true });
}
