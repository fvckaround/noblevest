import bcrypt from "bcryptjs";
import dbConnect from "@/lib/db";
import User from "@/lib/models/User";
import { json, fail } from "@/lib/api";

export async function POST(req) {
  try {
    const { email, code, password } = await req.json();
    if (!password || password.length < 6) return fail("Password must be at least 6 characters");
    await dbConnect();
    const user = await User.findOne({ email: (email || "").toLowerCase().trim() });
    if (!user || !user.otpCode || user.otpCode !== String(code).trim()) return fail("Invalid code");
    if (!user.otpExpires || user.otpExpires < new Date()) return fail("Code expired");
    user.passwordHash = await bcrypt.hash(password, 10);
    user.otpCode = "";
    user.otpExpires = undefined;
    user.emailVerified = true;
    await user.save();
    return json({ ok: true });
  } catch (e) {
    return fail("Reset failed", 500);
  }
}
