"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, StatusBadge, ErrorState, LoadingState } from "@/components/ui/form-controls";
import { donationService } from "@/services";
import { BANGLADESH_DISTRICTS, BLOOD_GROUPS } from "@/constants";
import type { DonationRequest } from "@/types";

interface AllRequestsPanelProps {
  canManageStatus?: boolean;
  showStatistics?: boolean;
}

export function AllRequestsPanel({
  canManageStatus = false,
  showStatistics = true,
}: AllRequestsPanelProps) {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [status, setStatus] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await donationService.getAllDonationRequests({
        status: status || undefined,
        bloodGroup: bloodGroup || undefined,
        district: district || undefined,
        page,
        limit: 10,
      });
      setRequests(response.data.requests || []);
      setTotal(response.data.total ?? 0);
      setTotalPages(response.data.totalPages ?? 1);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load donation requests");
    } finally {
      setLoading(false);
    }
  }, [status, bloodGroup, district, page]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const updateStatus = async (id: string, nextStatus: string) => {
    setBusyId(id);
    setError(null);
    try {
      const response = await donationService.updateDonationRequest(id, { status: nextStatus });
      setRequests((prev) =>
        prev.map((r) => (r.id === id ? response.data.request : r))
      );
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update status");
    } finally {
      setBusyId(null);
    }
  };

  const stats = [
    { label: "Total Requests", value: total, color: "text-[var(--deep-green)]" },
    { label: "Pending", value: requests.filter((r) => r.status === "pending").length, color: "text-[var(--emerald-green)]" },
    { label: "In Progress", value: requests.filter((r) => r.status === "inProgress").length, color: "text-amber-600" },
    { label: "Completed (page)", value: requests.filter((r) => r.status === "done").length, color: "text-[var(--deep-green)]" },
  ];

  return (
    <>
      {error && <div className="mb-4"><ErrorState message={error} /></div>}

      {showStatistics && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <Card key={s.label} className="p-5">
              <div className="text-sm text-[var(--muted-gray)] mb-1">{s.label}</div>
              <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
            </Card>
          ))}
        </div>
      )}

      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h2 className="text-xl font-bold text-[var(--deep-green)]">
            All Blood Donation Requests
          </h2>
          <div className="flex flex-wrap gap-3">
            <div className="w-40">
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
            <div className="w-36">
              <Select
                aria-label="Filter by blood group"
                value={bloodGroup}
                onChange={(e) => {
                  setBloodGroup(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">All groups</option>
                {BLOOD_GROUPS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </Select>
            </div>
            <div className="w-40">
              <Select
                aria-label="Filter by district"
                value={district}
                onChange={(e) => {
                  setDistrict(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">All districts</option>
                {BANGLADESH_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        </div>

        {loading ? (
          <LoadingState message="Loading donation requests..." />
        ) : requests.length === 0 ? (
          <p className="text-[var(--muted-gray)] py-8 text-center">
            No donation requests found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  {["Title", "Blood Group", "District", "Status", canManageStatus ? "Manage Status" : "Actions"].map((h) => (
                    <th key={h} className="text-left text-sm font-medium text-[var(--primary-text)] py-2">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {requests.map((req) => (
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
                    <td className="text-sm text-[var(--muted-gray)]">
                      {req.upazila ? `${req.upazila}, ` : ""}
                      {req.district}
                    </td>
                    <td><StatusBadge status={req.status} /></td>
                    <td>
                      {canManageStatus ? (
                        <div className="flex flex-wrap gap-2">
                          {req.status !== "inProgress" && req.status !== "done" && req.status !== "canceled" && (
                            <Button
                              variant="outline"
                              size="sm"
                              disabled={busyId === req.id}
                              onClick={() => updateStatus(req.id, "inProgress")}
                            >
                              In Progress
                            </Button>
                          )}
                          {req.status !== "done" && req.status !== "canceled" && (
                            <Button
                              variant="secondary"
                              size="sm"
                              disabled={busyId === req.id}
                              onClick={() => updateStatus(req.id, "done")}
                            >
                              Done
                            </Button>
                          )}
                          {req.status !== "canceled" && req.status !== "done" && (
                            <Button
                              variant="danger"
                              size="sm"
                              disabled={busyId === req.id}
                              onClick={() => updateStatus(req.id, "canceled")}
                            >
                              Cancel
                            </Button>
                          )}
                        </div>
                      ) : (
                        <Button asChild variant="outline" size="sm" href={`/donation-requests/${req.id}`}>
                          Details
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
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
      </Card>
    </>
  );
}
