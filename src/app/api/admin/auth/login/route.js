import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/lib/models/User";
import { fail, adminEmail, genRefCode } from "@/lib/api";
import { signToken, cookieOptions, ADMIN_COOKIE } from "@/lib/jwt";

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    const e = (email || "").toLowerCase().trim();
    if (!e || !password || e !== adminEmail()) return fail("Invalid email or password", 401);

    await dbConnect();
    let admin = await User.findOne({ email: e });

    // first-run bootstrap: create admin from env credentials
    if (!admin && process.env.ADMIN_PASSWORD && password === process.env.ADMIN_PASSWORD) {
      admin = await User.create({
        fullName: "Administrator",
        email: e,
        passwordHash: await bcrypt.hash(password, 10),
        emailVerified: true,
        referralCode: genRefCode(),
      });
    }
    if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) return fail("Invalid email or password", 401);

    const token = await signToken({ sub: String(admin._id), email: e, role: "admin" }, "1d");
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE, token, cookieOptions(60 * 60 * 24));
    return res;
  } catch (err) {
    console.error(err);
    return fail("Login failed", 500);
  }
}
