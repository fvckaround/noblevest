import { json, fail, requireUser } from "@/lib/api";
import { createNotification } from "@/lib/notify";
import { sendAdminAlert, sendNoticeEmail } from "@/lib/email";

export async function POST(req) {
  const { user, error } = await requireUser();
  if (error) return error;
  if (user.kycStatus === "approved") return fail("Your identity is already verified");
  if (user.kycStatus === "pending") return fail("Your documents are already under review");
  const { docType, front, back } = await req.json();
  if (!front || !back) return fail("Please upload both the front and back of your ID");
  if (!front.startsWith("data:image") || !back.startsWith("data:image")) return fail("Invalid image format");
  if (front.length > 3_000_000 || back.length > 3_000_000) return fail("Images are too large. Use smaller photos.");

  user.kycDocType = docType || "ID Card";
  user.kycFront = front;
  user.kycBack = back;
  user.kycStatus = "pending";
  user.kycRejectedReason = "";
  await user.save();
  await createNotification(user._id, "KYC submitted", "Your documents are under review.", "info");
  await sendNoticeEmail(user.email, user.fullName, "KYC documents received", "We received your identity documents. They are under review and we will email you once the review is complete.", { label: "Open profile", url: "/dashboard/profile" });
  await sendAdminAlert("New KYC submission", `<p><b>${user.fullName}</b> (${user.email}) submitted a <b>${user.kycDocType}</b> for verification.</p>`, "/admin/kyc");
  return json({ ok: true });
}
