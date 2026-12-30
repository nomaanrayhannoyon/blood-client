"use client";

import { useCallback, useEffect, useState } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Select, ErrorState, LoadingState, StatusBadge } from "@/components/ui/form-controls";
import { RoleGuard } from "@/components/auth/role-guard";
import { useAuth } from "@/hooks/use-auth";
import { donationService } from "@/services";
import { DONOR_NAV } from "@/constants/nav";
import type { DonationRequest } from "@/types";

export default function MyDonationRequestsPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await donationService.getAllDonationRequests({
        mine: true,
        status: status || undefined,
        page,
        limit: 10,
      });
      setRequests(response.data.requests || []);
      setTotalPages(response.data.totalPages ?? 1);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load your donation requests");
    } finally {
      setLoading(false);
    }
  }, [status, page]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleDelete = async (id: string) => {
    setBusyId(id);
    setError(null);
    try {
      await donationService.deleteDonationRequest(id);
      fetchRequests();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to delete request");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <RoleGuard roles={["donor"]}>
      <DashboardShell roleLabel="Donor" navItems={DONOR_NAV}>
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h1 className="text-3xl font-bold text-[var(--deep-green)]">
              My Donation Requests
            </h1>
            <Button asChild variant="danger" href="/donor/requests/create">
              + Create Request
            </Button>
          </div>

          {error && (
            <div className="mb-4">
              <ErrorState message={error} />
            </div>
          )}

          <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <h2 className="text-xl font-bold text-[var(--deep-green)]">Requests</h2>
              <div className="w-48">
                <Select
                  aria-label="Filter by status"
                  value={status}
                  onChange={(e) => {
                    setStatus(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="">All statuses</option>
                  <option value="pending">Pending</option>
                  <option value="inProgress">In Progress</option>
                  <option value="done">Done</option>
                  <option value="canceled">Canceled</option>
                </Select>
              </div>
            </div>

            {loading ? (
              <LoadingState message="Loading your requests..." />
            ) : requests.length === 0 ? (
              <p className="text-[var(--muted-gray)] py-8 text-center">
                No donation requests found.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/50">
                      {["Title", "Blood Group", "Units", "District", "Status", "Actions"].map((h) => (
                        <th key={h} className="text-left text-sm font-medium text-[var(--primary-text)] py-2">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map((req) => {
                      const createdById =
                        typeof req.createdBy === "string"
                          ? req.createdBy
                          : (req.createdBy as any)?._id || (req.createdBy as any)?.id;
                      const isOwnPending = createdById === user?.id && req.status === "pending";
                      return (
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
                            <div className="flex flex-wrap gap-2">
                              <Button asChild variant="outline" size="sm" href={`/donation-requests/${req.id}`}>
                                Details
                              </Button>
                              {isOwnPending && (
                                <>
                                  <Button
                                    asChild
                                    variant="secondary"
                                    size="sm"
                                    href={`/donor/requests/${req.id}/edit`}
                                  >
                                    Edit
                                  </Button>
                                  <Button
                                    variant="danger"
                                    size="sm"
                                    disabled={busyId === req.id}
                                    onClick={() => handleDelete(req.id)}
                                  >
                                    Delete
                                  </Button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </Button>
                <span className="text-sm text-[var(--muted-gray)]">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </div>
        </div>
      </DashboardShell>
    </RoleGuard>
  );
}
