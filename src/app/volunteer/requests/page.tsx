"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { RoleGuard } from "@/components/auth/role-guard";
import { AllRequestsPanel } from "@/components/donations/all-requests-panel";
import { VOLUNTEER_NAV } from "@/constants/nav";

export default function VolunteerRequestsPage() {
  return (
    <RoleGuard roles={["volunteer"]}>
      <DashboardShell roleLabel="Volunteer" navItems={VOLUNTEER_NAV}>
        <div className="max-w-[1400px] mx-auto">
          <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">
            All Blood Donation Requests
          </h1>
          <AllRequestsPanel canManageStatus showStatistics={false} />
        </div>
      </DashboardShell>
    </RoleGuard>
  );
}
