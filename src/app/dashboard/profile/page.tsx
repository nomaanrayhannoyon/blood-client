import { redirect } from "next/navigation";
import { requireSessionRole } from "@/lib/role-redirect";

export default async function DashboardProfileAlias() {
  await requireSessionRole();
  redirect("/donor/profile");
}
