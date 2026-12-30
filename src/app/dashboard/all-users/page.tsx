import { redirect } from "next/navigation";
import { dashboardHome, requireSessionRole } from "@/lib/role-redirect";

export default async function DashboardAllUsersAlias() {
  const role = await requireSessionRole();
  if (role === "admin") redirect("/admin/users");
  redirect(dashboardHome(role));
}
