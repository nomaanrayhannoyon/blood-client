"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { RoleGuard } from "@/components/auth/role-guard";
import { AllRequestsPanel } from "@/components/donations/all-requests-panel";
import { ADMIN_NAV } from "@/constants/nav";

export default function AdminDonationRequestsPage() {
  return (
    <RoleGuard roles={["admin"]}>
      <DashboardShell roleLabel="Admin" navItems={ADMIN_NAV}>
        <div className="max-w-[1400px] mx-auto">
          <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">
            All Blood Donation Requests
          </h1>
          <AllRequestsPanel canManageStatus showStatistics />
        </div>
      </DashboardShell>
    </RoleGuard>
  );
}
