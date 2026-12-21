import bcrypt from "bcryptjs";
import dbConnect from "@/lib/db";
import User from "@/lib/models/User";
import { NextResponse } from "next/server";
import { json, fail, genOtp, genRefCode, adminEmail } from "@/lib/api";
import { sendOtpEmail, sendWelcomeEmail, sendAdminAlert } from "@/lib/email";
import { createNotification, notifyReferrerOfSignup } from "@/lib/notify";
import { signToken, cookieOptions, USER_COOKIE } from "@/lib/jwt";

// Set REQUIRE_OTP=true in .env.local to turn email verification back on.
const REQUIRE_OTP = () => process.env.REQUIRE_OTP === "true";

export async function POST(req) {
  try {
    const { fullName, email, password, confirmPassword, referralCode, country, phone } = await req.json();
    if (!fullName?.trim() || !email || !password) return fail("All fields are required");
    if (!country?.trim()) return fail("Please select your country");
    const phoneClean = String(phone || "").replace(/[\s()-]/g, "");
    if (!/^\+?\d{7,15}$/.test(phoneClean)) return fail("Enter a valid phone number, e.g. +447947173257");
    if (password.length < 6) return fail("Password must be at least 6 characters");
    if (confirmPassword !== undefined && password !== confirmPassword) return fail("Passwords do not match");
    const e = email.toLowerCase().trim();
    if (e === adminEmail()) return fail("This email cannot be used to register");

    await dbConnect();
    const existing = await User.findOne({ email: e });
    if (existing?.emailVerified) return fail("An account with this email already exists", 409);

    let referredBy = "";
    if (referralCode) {
      const ref = await User.findOne({ referralCode: referralCode.trim().toUpperCase() });
      if (ref && ref.email !== e) referredBy = ref.referralCode;
    }

    const otpOn = REQUIRE_OTP();
    const code = otpOn ? genOtp() : "";
    const passwordHash = await bcrypt.hash(password, 10);
    const otpExpires = otpOn ? new Date(Date.now() + 10 * 60 * 1000) : undefined;

    let user = existing;
    if (existing) {
      existing.fullName = fullName.trim();
      existing.country = country.trim();
      existing.phone = phoneClean;
      existing.passwordHash = passwordHash;
      existing.otpCode = code;
      existing.otpExpires = otpExpires;
      existing.emailVerified = !otpOn;
      if (referredBy) existing.referredBy = referredBy;
      await existing.save();
    } else {
      let refCode = genRefCode();
      while (await User.exists({ referralCode: refCode })) refCode = genRefCode();
      user = await User.create({
        fullName: fullName.trim(),
        country: country.trim(),
        phone: phoneClean,
        email: e,
        passwordHash,
        emailVerified: !otpOn,
        otpCode: code,
        otpExpires,
        referralCode: refCode,
        referredBy,
      });
    }

    if (otpOn) {
      await sendOtpEmail(e, fullName.trim(), code, "verify");
      return json({ ok: true, email: e });
    }

    // OTP disabled: account is active immediately and the user is signed in
    await sendWelcomeEmail(user.email, user.fullName);
    await sendAdminAlert("New user signup", `<p><b>${user.fullName}</b> (${user.email}) just registered.<br/>Country: <b>${user.country}</b><br/>Phone: <b>${user.phone}</b>${user.referredBy ? `<br/>Referred by code: <b>${user.referredBy}</b>` : ""}</p>`, "/admin/users");
    await notifyReferrerOfSignup(user);
    await createNotification(user._id, "Welcome to NobleVest", "Your account is ready. Make your first deposit to get started.", "success");
    const token = await signToken({ sub: String(user._id), email: user.email, role: "user" });
    const res = NextResponse.json({ ok: true, verified: true });
    res.cookies.set(USER_COOKIE, token, cookieOptions());
    return res;
  } catch (err) {
    console.error(err);
    return fail("Signup failed. Please try again.", 500);
  }
}
