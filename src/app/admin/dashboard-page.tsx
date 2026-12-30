"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card } from "@/components/ui/card";
import { RoleGuard } from "@/components/auth/role-guard";
import { AllRequestsPanel } from "@/components/donations/all-requests-panel";
import { useAuth } from "@/hooks/use-auth";
import { statisticsService } from "@/services";
import { ADMIN_NAV } from "@/constants/nav";

interface Stats {
  totalRequests: number;
  pendingRequests: number;
  inProgressRequests: number;
  doneRequests: number;
  totalDonors: number;
  totalVolunteers: number;
  totalAdmins: number;
  totalCollected: number;
  fundingTotal: number;
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    statisticsService
      .getStatistics()
      .then((res) => setStats(res.data.statistics))
      .catch(() => setStats(null));
  }, []);

  const cards = [
    { label: "Total Users", value: stats ? stats.totalDonors + stats.totalVolunteers + stats.totalAdmins : "—" },
    { label: "Donors", value: stats?.totalDonors ?? "—" },
    { label: "Volunteers", value: stats?.totalVolunteers ?? "—" },
    { label: "Total Requests", value: stats?.totalRequests ?? "—" },
    { label: "Pending Requests", value: stats?.pendingRequests ?? "—" },
    { label: "Completed", value: stats?.doneRequests ?? "—" },
    { label: "Collected via Stripe ($)", value: stats?.totalCollected ?? "—" },
    { label: "Funding Total ($)", value: stats?.fundingTotal ?? "—" },
  ];

  return (
    <RoleGuard roles={["admin"]}>
      <DashboardShell roleLabel="Admin" navItems={ADMIN_NAV}>
        <div className="max-w-[1400px] mx-auto">
          <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-2">
            Admin Dashboard
          </h1>
          <p className="text-sm text-[var(--muted-gray)] mb-6">
            Platform overview, welcome {user?.name}.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {cards.map((card) => (
              <Card key={card.label} className="p-5">
                <div className="text-sm text-[var(--muted-gray)] mb-1">{card.label}</div>
                <div className="text-3xl font-bold text-[var(--deep-green)]">
                  {card.value}
                </div>
              </Card>
            ))}
          </div>

          <AllRequestsPanel canManageStatus showStatistics={false} />
        </div>
      </DashboardShell>
    </RoleGuard>
  );
}
