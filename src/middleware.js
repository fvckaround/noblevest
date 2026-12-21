import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const key = () => new TextEncoder().encode(process.env.JWT_SECRET || "dev-secret-change-me");

async function read(req, name) {
  const t = req.cookies.get(name)?.value;
  if (!t) return null;
  try {
    const { payload } = await jwtVerify(t, key());
    return payload;
  } catch {
    return null;
  }
}

export async function middleware(req) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/admin")) {
    const admin = await read(req, "nv_admin");
    const isAdmin = admin && admin.role === "admin";
    if (pathname === "/admin/login") {
      return isAdmin ? NextResponse.redirect(new URL("/admin", req.url)) : NextResponse.next();
    }
    if (!isAdmin) return NextResponse.redirect(new URL("/admin/login", req.url));
    return NextResponse.next();
  }

  const user = await read(req, "nv_session");
  const isUser = user && user.role === "user";

  if (pathname.startsWith("/dashboard")) {
    if (!isUser) return NextResponse.redirect(new URL("/login", req.url));
    return NextResponse.next();
  }

  // logged-in users don't need auth pages
  if (isUser && ["/login", "/signup"].includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/admin", "/login", "/signup"],
};
