import dbConnect from "@/lib/db";
import User from "@/lib/models/User";
import { json, fail, genOtp } from "@/lib/api";
import { sendOtpEmail } from "@/lib/email";

export async function POST(req) {
  try {
    const { email, purpose } = await req.json();
    await dbConnect();
    const user = await User.findOne({ email: (email || "").toLowerCase().trim() });
    if (!user) return json({ ok: true });
    user.otpCode = genOtp();
    user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();
    await sendOtpEmail(user.email, user.fullName, user.otpCode, purpose === "reset" ? "reset" : "verify");
    return json({ ok: true });
  } catch (e) {
    return fail("Could not resend code", 500);
  }
}
