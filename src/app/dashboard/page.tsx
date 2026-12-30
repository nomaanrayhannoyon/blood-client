import { redirect } from "next/navigation";
import { dashboardHome, requireSessionRole } from "@/lib/role-redirect";

export default async function DashboardIndexPage() {
  const role = await requireSessionRole();
  redirect(dashboardHome(role));
}
