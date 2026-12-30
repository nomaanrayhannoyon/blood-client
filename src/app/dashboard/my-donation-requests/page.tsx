import { redirect } from "next/navigation";
import { dashboardHome, requireSessionRole } from "@/lib/role-redirect";

export default async function DashboardMyRequestsAlias() {
  const role = await requireSessionRole();
  if (role === "donor") redirect("/donor/requests");
  if (role === "admin") redirect("/admin/requests");
  redirect(dashboardHome(role));
}
