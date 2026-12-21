import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/lib/models/User";
import { fail } from "@/lib/api";
import { signToken, cookieOptions, USER_COOKIE } from "@/lib/jwt";
import { sendWelcomeEmail, sendAdminAlert } from "@/lib/email";
import { createNotification, notifyReferrerOfSignup } from "@/lib/notify";

export async function POST(req) {
  try {
    const { email, code } = await req.json();
    await dbConnect();
    const user = await User.findOne({ email: (email || "").toLowerCase().trim() });
    if (!user) return fail("Account not found", 404);
    if (!user.otpCode || user.otpCode !== String(code).trim()) return fail("Invalid verification code");
    if (!user.otpExpires || user.otpExpires < new Date()) return fail("Code expired. Request a new one.");

    const firstTime = !user.emailVerified;
    user.emailVerified = true;
    user.otpCode = "";
    user.otpExpires = undefined;
    await user.save();

    if (firstTime) {
      await sendWelcomeEmail(user.email, user.fullName);
      await sendAdminAlert("New user signup", `<p><b>${user.fullName}</b> (${user.email}) just verified their account.<br/>Country: <b>${user.country || "-"}</b><br/>Phone: <b>${user.phone || "-"}</b>${user.referredBy ? `<br/>Referred by code: <b>${user.referredBy}</b>` : ""}</p>`, "/admin/users");
      await notifyReferrerOfSignup(user);
      await createNotification(user._id, "Welcome to NobleVest", "Your account is ready. Make your first deposit to get started.", "success");
    }

    const token = await signToken({ sub: String(user._id), email: user.email, role: "user" });
    const res = NextResponse.json({ ok: true });
    res.cookies.set(USER_COOKIE, token, cookieOptions());
    return res;
  } catch (err) {
    console.error(err);
    return fail("Verification failed", 500);
  }
}
