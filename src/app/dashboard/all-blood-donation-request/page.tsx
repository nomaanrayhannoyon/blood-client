import { redirect } from "next/navigation";
import { requireSessionRole } from "@/lib/role-redirect";

export default async function DashboardAllBloodRequestsAlias() {
  const role = await requireSessionRole();
  if (role === "admin") redirect("/admin/requests");
  if (role === "volunteer") redirect("/volunteer/requests");
  redirect("/donor/requests");
}
