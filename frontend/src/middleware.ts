import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const tokenCookie = request.cookies.get("auth-token");
  const { pathname } = request.nextUrl;

  // Static assets/API routes exclusion
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Helper: decode simple Base64 token payload (Edge Runtime compatible — no Buffer)
  let userPayload: { role: string; email: string } | null = null;
  if (tokenCookie?.value) {
    try {
      const base64Payload = tokenCookie.value;
      const jsonString = decodeURIComponent(
        atob(base64Payload)
          .split("")
          .map((c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0"))
          .join("")
      );
      userPayload = JSON.parse(jsonString);
    } catch (e) {
      console.warn("[Middleware] Token decoding failed:", e);
    }
  }

  const isAuthenticated = !!userPayload;
  const isLoginPage = pathname === "/login" || pathname === "/signup";

  // 1. Unauthenticated redirects: redirect everything except login/signup to /login
  if (!isAuthenticated) {
    if (!isLoginPage) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.next();
  }

  // 2. Authenticated redirects based on user Role
  const role = userPayload?.role || "user";

  if (role === "admin") {
    // Admins only access /admin/* routes. Redirect from login, root, and user pages.
    if (isLoginPage || pathname === "/" || pathname.startsWith("/user") || pathname.startsWith("/dashboard")) {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }
  } else {
    // Normal users must never gain access to /admin routes.
    if (pathname.startsWith("/admin")) {
      return NextResponse.redirect(new URL("/user/home", request.url));
    }
    // Redirect standard users from login, root, or dashboard to /user/home.
    if (isLoginPage || pathname === "/" || pathname.startsWith("/dashboard")) {
      return NextResponse.redirect(new URL("/user/home", request.url));
    }
  }

  return NextResponse.next();
}