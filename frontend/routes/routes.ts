export type Role = "USER" | "ADMIN" | "DIETITIAN";

export const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/service",
];

export const AUTH_ROUTES = [
  "/login",
  "/get-started",
];

export const ROLE_ROUTES: Record<Role, string[]> = {
  USER: [
    "/dashboard",
    "/profile",
    "/onboarding",
    "/update-profile"
  ],

  ADMIN: [
    "/admin/dashboard",
    "/admin/users",
  ],

  DIETITIAN: [
    "/dietitian",
    "/dietitian/clients",
  ],
};

export const DEFAULT_ROUTES: Record<Role, string> = {
  USER: "/dashboard",
  ADMIN: "/admin/dashboard",
  DIETITIAN: "/dietitian",
};