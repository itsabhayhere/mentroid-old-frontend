import { NextResponse } from "next/server";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // ✅ Allow static files, APIs, and public assets
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.match(/\.(.*)$/)
  ) {
    return NextResponse.next();
  }

  // ✅ Read the cookie
  const userCookie = request.cookies.get("user")?.value;
  
  // ✅ Debug logging (remove in production)
 

  const isLoggedIn = !!userCookie;

  // ✅ Protect auth pages when logged in
  if (isLoggedIn && ["/", "/login", "/register"].includes(pathname)) {
    console.log("✅ Redirecting logged-in user to dashboard");
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // ✅ Protect dashboard when not logged in
  if (!isLoggedIn && pathname.startsWith("/dashboard")) {
    console.log("❌ Redirecting non-logged-in user to login");
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/register", "/dashboard/:path*"],
};
