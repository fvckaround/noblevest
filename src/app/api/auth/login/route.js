import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/lib/models/User";
import { fail, genOtp, adminEmail } from "@/lib/api";
import { signToken, cookieOptions, USER_COOKIE } from "@/lib/jwt";
import { sendOtpEmail, sendAdminAlert } from "@/lib/email";

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) return fail("Email and password are required");
    const e = email.toLowerCase().trim();
    if (e === adminEmail()) return fail("Administrators must sign in at /admin/login", 403);

    await dbConnect();
    const user = await User.findOne({ email: e });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) return fail("Invalid email or password", 401);
    if (user.suspended) return fail("Your account has been suspended. Contact support.", 403);

    if (!user.emailVerified && process.env.REQUIRE_OTP !== "true") {
      user.emailVerified = true;
      await user.save();
    }

    if (!user.emailVerified) {
      user.otpCode = genOtp();
      user.otpExpires = new Date(Date.now() + 10 * 60 * 1000);
      await user.save();
      await sendOtpEmail(user.email, user.fullName, user.otpCode, "verify");
      return NextResponse.json({ error: "Please verify your email first", needsVerify: true, email: user.email }, { status: 403 });
    }

    await sendAdminAlert("User login", `<p><b>${user.fullName}</b> (${user.email}) just signed in.</p>`, "/admin/users");
    const token = await signToken({ sub: String(user._id), email: user.email, role: "user" });
    const res = NextResponse.json({ ok: true });
    res.cookies.set(USER_COOKIE, token, cookieOptions());
    return res;
  } catch (err) {
    console.error(err);
    return fail("Login failed", 500);
  }
}
