"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ErrorState, LoadingState, StatusBadge } from "@/components/ui/form-controls";
import { RoleGuard } from "@/components/auth/role-guard";
import { useAuth } from "@/hooks/use-auth";
import { donationService } from "@/services";
import { DONOR_NAV } from "@/constants/nav";
import type { DonationRequest } from "@/types";

export default function DonorDashboard() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    try {
      const response = await donationService.getAllDonationRequests({ mine: true, limit: 50 });
      setRequests(response.data.requests || []);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load your requests");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  return (
    <RoleGuard roles={["donor"]}>
      <DashboardShell roleLabel="Donor" navItems={DONOR_NAV}>
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-[var(--deep-green)]">Donor Dashboard</h1>
              <p className="text-sm text-[var(--muted-gray)] mt-1">
                Welcome back, {user?.name}. Thank you for helping save lives.
              </p>
            </div>
            <Button asChild variant="danger">
              <Link href="/donor/requests/create">+ Create Donation Request</Link>
            </Button>
          </div>

          {error && (
            <div className="mb-6">
              <ErrorState message={error} />
            </div>
          )}

          {/* Statistics cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="p-5">
              <div className="text-sm text-[var(--muted-gray)] mb-1">Total Requests</div>
              <div className="text-3xl font-bold text-[var(--deep-green)]">
                {requests.length}
              </div>
            </Card>
            <Card className="p-5">
              <div className="text-sm text-[var(--muted-gray)] mb-1">Pending</div>
              <div className="text-3xl font-bold text-[var(--emerald-green)]">
                {requests.filter((r) => r.status === "pending").length}
              </div>
            </Card>
            <Card className="p-5">
              <div className="text-sm text-[var(--muted-gray)] mb-1">In Progress</div>
              <div className="text-3xl font-bold text-amber-600">
                {requests.filter((r) => r.status === "inProgress").length}
              </div>
            </Card>
            <Card className="p-5">
              <div className="text-sm text-[var(--muted-gray)] mb-1">Completed</div>
              <div className="text-3xl font-bold text-[var(--deep-green)]">
                {requests.filter((r) => r.status === "done").length}
              </div>
            </Card>
          </div>

          {/* My donation requests */}
          <Card className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-xl font-bold text-[var(--deep-green)]">
                My Donation Requests
              </h2>
              <Button asChild variant="outline" size="sm" href="/donor/requests">
                View All
              </Button>
            </div>

            {loading ? (
              <LoadingState message="Loading your requests..." />
            ) : requests.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-[var(--muted-gray)]">You have no donation requests yet.</p>
                <Button asChild variant="secondary" size="sm" href="/donor/requests/create" className="mt-4">
                  Create your first request
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/50">
                      {["Title", "Blood Group", "Units", "Location", "Status", "Actions"].map((h) => (
                        <th key={h} className="text-left text-sm font-medium text-[var(--primary-text)] py-2">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {requests.slice(0, 8).map((req) => (
                      <tr
                        key={req.id}
                        className="border-b border-border/50 hover:bg-[var(--emerald-green)]/10"
                      >
                        <td className="py-3 text-sm font-medium text-[var(--primary-text)]">
                          {req.title}
                        </td>
                        <td className="text-sm font-bold text-[var(--blood-red)]">
                          {req.bloodGroup}
                        </td>
                        <td className="text-sm">{req.unitsNeeded}</td>
                        <td className="text-sm text-[var(--muted-gray)]">{req.district}</td>
                        <td><StatusBadge status={req.status} /></td>
                        <td>
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            href={`/donation-requests/${req.id}`}
                          >
                            Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>
      </DashboardShell>
    </RoleGuard>
  );
}
