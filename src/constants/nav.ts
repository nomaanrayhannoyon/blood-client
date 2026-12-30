import type { NavItem } from "@/components/layout/dashboard-shell";

export const DONOR_NAV: NavItem[] = [
  { href: "/donor/dashboard", label: "Dashboard" },
  { href: "/donor/requests", label: "My Donation Requests" },
  { href: "/donor/requests/create", label: "Create Donation Request" },
  { href: "/donor/profile", label: "Profile" },
  { href: "/funding", label: "Funding" },
  { href: "/payment-history", label: "Payment History" },
];

export const ADMIN_NAV: NavItem[] = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/users", label: "All Users" },
  { href: "/admin/requests", label: "All Blood Donation Requests" },
  { href: "/admin/funding", label: "Funding" },
];

export const VOLUNTEER_NAV: NavItem[] = [
  { href: "/volunteer/dashboard", label: "Dashboard" },
  { href: "/volunteer/requests", label: "All Blood Donation Requests" },
];
