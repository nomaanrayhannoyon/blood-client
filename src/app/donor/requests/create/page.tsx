"use client";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card } from "@/components/ui/card";
import { RoleGuard } from "@/components/auth/role-guard";
import { DonationRequestForm } from "@/components/donations/donation-request-form";
import { DONOR_NAV } from "@/constants/nav";

export default function CreateDonationRequestPage() {
  return (
    <RoleGuard roles={["donor"]}>
      <DashboardShell roleLabel="Donor" navItems={DONOR_NAV}>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-2">
            Create Donation Request
          </h1>
          <p className="text-sm text-[var(--muted-gray)] mb-6">
            Provide the blood group and location so nearby donors can respond.
          </p>
          <Card className="p-6 md:p-8">
            <DonationRequestForm mode="create" />
          </Card>
        </div>
      </DashboardShell>
    </RoleGuard>
  );
}
