import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { API_BASE_URL } from "@/services";

export type DashboardRole = "admin" | "donor" | "volunteer";

const VALID_ROLES: DashboardRole[] = ["admin", "donor", "volunteer"];

function roleFromJwt(token: string): DashboardRole | null {
  try {
    const part = token.split(".")[1];
    if (!part) return null;
    const payload = JSON.parse(Buffer.from(part, "base64url").toString("utf8"));
    if (VALID_ROLES.includes(payload.role)) return payload.role as DashboardRole;
  } catch {
    return null;
  }
  return null;
}

// Resolve the CURRENT role from the backend (which checks MongoDB) so role
// changes take effect immediately. Fall back to the JWT claim if the API is down.
export async function getSessionRole(): Promise<DashboardRole | null> {
  const token = cookies().get("auth_token")?.value;
  if (!token) return null;

  try {
    const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: { Cookie: `auth_token=${token}` },
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      if (VALID_ROLES.includes(data?.user?.role)) return data.user.role as DashboardRole;
    }
    return null;
  } catch {
    return roleFromJwt(token);
  }
}

export async function requireSessionRole(): Promise<DashboardRole> {
  const role = await getSessionRole();
  if (!role) redirect("/auth/login?redirect=/dashboard");
  return role;
}

export function dashboardHome(role: DashboardRole): string {
  if (role === "admin") return "/admin/dashboard";
  if (role === "volunteer") return "/volunteer/dashboard";
  return "/donor/dashboard";
}
