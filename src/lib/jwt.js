import { SignJWT, jwtVerify } from "jose";

export const USER_COOKIE = "nv_session";
export const ADMIN_COOKIE = "nv_admin";

const key = () => new TextEncoder().encode(process.env.JWT_SECRET || "dev-secret-change-me");

export async function signToken(payload, expires = "7d") {
  return new SignJWT(payload).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime(expires).sign(key());
}

export async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, key());
    return payload;
  } catch {
    return null;
  }
}

export const cookieOptions = (maxAge = 60 * 60 * 24 * 7) => ({
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge,
});
