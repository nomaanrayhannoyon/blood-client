import { redirect } from "next/navigation";
import { dashboardHome, requireSessionRole } from "@/lib/role-redirect";

export default async function DashboardCreateRequestAlias() {
  const role = await requireSessionRole();
  if (role === "donor") redirect("/donor/requests/create");
  redirect(dashboardHome(role));
}
