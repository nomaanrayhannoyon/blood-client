"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { RoleGuard } from "@/components/auth/role-guard";
import { AllRequestsPanel } from "@/components/donations/all-requests-panel";
import { useAuth } from "@/hooks/use-auth";
import { VOLUNTEER_NAV } from "@/constants/nav";

export default function VolunteerDashboard() {
  const { user } = useAuth();
  return (
    <RoleGuard roles={["volunteer"]}>
      <DashboardShell roleLabel="Volunteer" navItems={VOLUNTEER_NAV}>
        <div className="max-w-[1400px] mx-auto">
          <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-2">
            Volunteer Dashboard
          </h1>
          <p className="text-sm text-[var(--muted-gray)] mb-6">
            Welcome, {user?.name}. Coordinate and update blood donation requests.
          </p>
          <AllRequestsPanel canManageStatus showStatistics />
        </div>
      </DashboardShell>
    </RoleGuard>
  );
}
