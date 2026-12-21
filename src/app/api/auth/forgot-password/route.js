import dbConnect from "@/lib/db";
import User from "@/lib/models/User";
import { json, genOtp } from "@/lib/api";
import { sendOtpEmail, sendAdminAlert } from "@/lib/email";

export async function POST(req) {
  try {
    const { email } = await req.json();
    await dbConnect();
    const user = await User.findOne({ email: (email || "").toLowerCase().trim() });
    if (user) {
      user.otpCode = genOtp();
      user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
      await user.save();
      await sendOtpEmail(user.email, user.fullName, user.otpCode, "reset");
      await sendAdminAlert("Password reset requested", `<p><b>${user.fullName}</b> (${user.email}) requested a password reset code.</p>`, "/admin/users");
    }
  } catch (e) {
    console.error(e);
  }
  return json({ ok: true });
}
