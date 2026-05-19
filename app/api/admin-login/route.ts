import { NextResponse } from "next/server";

import {
  adminLoginPath,
  adminSessionCookieName,
  getAdminSessionValue,
  isValidDemoAdminLogin,
} from "../../../lib/auth";

export async function POST(request: Request) {
  const formData = await request.formData();
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const nextPath = String(formData.get("next") ?? "/admin");
  const safeNextPath = nextPath.startsWith("/") ? nextPath : "/admin";
  const credentialsAreValid = isValidDemoAdminLogin(username, password);
  const destination = credentialsAreValid ? safeNextPath : `${adminLoginPath}?error=1`;
  const response = NextResponse.redirect(new URL(destination, request.url));

  if (!credentialsAreValid) {
    return response;
  }

  response.cookies.set({
    name: adminSessionCookieName,
    value: getAdminSessionValue(),
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 12,
  });

  return response;
}