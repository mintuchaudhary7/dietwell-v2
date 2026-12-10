import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import {
  PUBLIC_ROUTES,
  AUTH_ROUTES,
  ROLE_ROUTES,
  DEFAULT_ROUTES,
  Role,
} from "@/routes/routes";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Authentication cookies
  const token = req.cookies.get("token")?.value;
  const role = req.cookies.get("role")?.value as Role | undefined;

  // ------------------------------------------
  // Helper: default page for logged-in user
  // ------------------------------------------

  const getRedirectPath = () => {
    if (role && role in DEFAULT_ROUTES) {
      return DEFAULT_ROUTES[role];
    }

    return "/dashboard";
  };

  // ------------------------------------------
  // 1. ROOT
  // ------------------------------------------

  if (pathname === "/") {
    if (token) {
      return NextResponse.redirect(
        new URL(getRedirectPath(), req.url)
      );
    }

    return NextResponse.next();
  }

  // ------------------------------------------
  // 2. PUBLIC ROUTES
  // ------------------------------------------

  const isPublicRoute = PUBLIC_ROUTES.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(`${route}/`)
  );

  if (isPublicRoute) {
    return NextResponse.next();
  }

  // ------------------------------------------
  // 3. AUTH ROUTES
  // ------------------------------------------

  const isAuthRoute = AUTH_ROUTES.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(`${route}/`)
  );

  if (isAuthRoute) {
    // Already logged in → don't allow login/signup
    if (token) {
      return NextResponse.redirect(
        new URL(getRedirectPath(), req.url)
      );
    }

    return NextResponse.next();
  }

  // ------------------------------------------
  // 4. PROTECTED ROUTES
  // ------------------------------------------

  if (!token) {
    return NextResponse.redirect(
      new URL("/login", req.url)
    );
  }

  // ------------------------------------------
  // 5. USER ROLE MUST EXIST
  // ------------------------------------------

  if (!role || !(role in ROLE_ROUTES)) {
    return NextResponse.redirect(
      new URL("/unauthorized", req.url)
    );
  }

  // ------------------------------------------
  // 6. ROLE-BASED ACCESS
  // ------------------------------------------

  const allowedRoutes = ROLE_ROUTES[role];

  const isAllowed = allowedRoutes.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(`${route}/`)
  );

  if (!isAllowed) {
    return NextResponse.redirect(
      new URL("/unauthorized", req.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next|api|favicon.ico).*)",
  ],
};