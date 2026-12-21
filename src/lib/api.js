import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import dbConnect from "@/lib/db";
import User from "@/lib/models/User";
import { USER_COOKIE, ADMIN_COOKIE, verifyToken } from "@/lib/jwt";

export const json = (data, status = 200) => NextResponse.json(data, { status });
export const fail = (error, status = 400) => NextResponse.json({ error }, { status });

export const adminEmail = () => (process.env.ADMIN_EMAIL || "").toLowerCase().trim();

export async function requireUser() {
  const token = (await cookies()).get(USER_COOKIE)?.value;
  const session = token ? await verifyToken(token) : null;
  if (!session || session.role !== "user") return { error: fail("Unauthorized", 401) };
  await dbConnect();
  const user = await User.findById(session.sub);
  if (!user) return { error: fail("Unauthorized", 401) };
  if (user.suspended) return { error: fail("Your account has been suspended. Contact support.", 403) };
  return { user };
}

export async function requireAdmin() {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  const session = token ? await verifyToken(token) : null;
  if (!session || session.role !== "admin" || session.email !== adminEmail()) {
    return { error: fail("Unauthorized", 401) };
  }
  await dbConnect();
  return { admin: session };
}

export function publicUser(u) {
  return {
    id: String(u._id),
    fullName: u.fullName,
    email: u.email,
    balance: u.balance || 0,
    totalInvested: u.totalInvested || 0,
    totalEarnings: u.totalEarnings || 0,
    totalWithdrawn: u.totalWithdrawn || 0,
    referralCode: u.referralCode,
    referralEarnings: u.referralEarnings || 0,
    kycStatus: u.kycStatus || "none",
    kycRejectedReason: u.kycRejectedReason || "",
    emailVerified: u.emailVerified,
    createdAt: u.createdAt,
  };
}

export const genOtp = () => String(Math.floor(100000 + Math.random() * 900000));
export const genRefCode = () => "NV" + Math.random().toString(36).slice(2, 8).toUpperCase();
