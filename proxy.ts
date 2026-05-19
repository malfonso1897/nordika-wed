import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { adminLoginPath, adminSessionCookieName, getAdminSessionValue } from "./lib/auth";

function isAuthenticated(request: NextRequest) {
  return request.cookies.get(adminSessionCookieName)?.value === getAdminSessionValue();
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authenticated = isAuthenticated(request);

  if (pathname.startsWith("/admin") && !authenticated) {
    const loginUrl = new URL(adminLoginPath, request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname === adminLoginPath && authenticated) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/ingresar"],
};