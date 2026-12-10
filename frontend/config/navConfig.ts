import { Role } from "@/routes/routes";

export type NavItem = {
  label: string;
  href: string;
};

export const NAV_ITEMS: Record<"public" | "guest" | Role, NavItem[]> = {
  public: [
    { label: "About", href: "/about" },
    { label: "Service", href: "/service" },
  ],

  guest: [
    { label: "Login", href: "/login" },
    { label: "Get Started", href: "/get-started" },
  ],

  USER: [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Profile", href: "/profile" },
    // {label: "On-boarding", href: "/on-boarding"}
  ],

  ADMIN: [
    { label: "Dashboard", href: "/admin/dashboard" },
    { label: "Users", href: "/admin/users" },
  ],

  DIETITIAN: [
    { label: "Dashboard", href: "/dietitian" },
    { label: "Clients", href: "/dietitian/clients" },
  ],
};
