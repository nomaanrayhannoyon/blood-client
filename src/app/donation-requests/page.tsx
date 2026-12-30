"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Select, StatusBadge, LoadingState, ErrorState } from "@/components/ui/form-controls";
import { donationService } from "@/services";
import { BANGLADESH_DISTRICTS, BANGLADESH_UPAZILAS, BLOOD_GROUPS } from "@/constants";
import type { DonationRequest } from "@/types";

export default function DonationRequestsPage() {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 10;

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await donationService.getAllDonationRequests({
        status: status || undefined,
        bloodGroup: bloodGroup || undefined,
        district: district || undefined,
        upazila: upazila || undefined,
        page,
        limit,
      });
      setRequests(response.data.requests || []);
      setTotal(response.data.total ?? 0);
      setTotalPages(response.data.totalPages ?? 1);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load donation requests");
    } finally {
      setLoading(false);
    }
  }, [status, bloodGroup, district, upazila, page]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[var(--deep-green)]">
            Donation Requests
          </h1>
          <p className="text-[var(--muted-gray)] mt-1">
            Find urgent blood donation requests near you and help save a life.
          </p>
        </div>
        <Link href="/donor/requests/create">
          <Button variant="danger">Create Donation Request</Button>
        </Link>
      </div>

      {error && (
        <div className="mb-6">
          <ErrorState message={error} />
        </div>
      )}

      {/* Filter card */}
      <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card mb-8">
        <h2 className="text-lg font-bold text-[var(--deep-green)] mb-4">Filter Requests</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select
            label="Blood Group"
            value={bloodGroup}
            onChange={(e) => {
              setBloodGroup(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All blood groups</option>
            {BLOOD_GROUPS.map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </Select>
          <Select
            label="Status"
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
          <Select
            label="District"
            value={district}
            onChange={(e) => {
              setDistrict(e.target.value);
              setUpazila("");
              setPage(1);
            }}
          >
            <option value="">All districts</option>
            {BANGLADESH_DISTRICTS.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </Select>
          <Select
            label="Upazila"
            value={upazila}
            disabled={!district}
            onChange={(e) => {
              setUpazila(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All upazilas</option>
            {(BANGLADESH_UPAZILAS[district] || []).map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* Requests table */}
      <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-[var(--deep-green)]">
            All Requests <span className="text-sm font-normal text-[var(--muted-gray)]">({total})</span>
          </h2>
        </div>

        {loading ? (
          <LoadingState message="Loading donation requests..." />
        ) : requests.length === 0 ? (
          <p className="text-[var(--muted-gray)] py-8 text-center">
            No donation requests match your filters yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/50">
                  {["Title", "Blood Group", "Units", "Location", "Status", "Action"].map((h) => (
                    <th
                      key={h}
                      className="text-left text-sm font-medium text-[var(--primary-text)] py-3"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {requests.map((req) => (
                  <tr
                    key={req.id || (req as any)._id}
                    className="border-b border-border/50 hover:bg-[var(--emerald-green)]/10"
                  >
                    <td className="py-3 text-sm font-medium text-[var(--primary-text)]">
                      {req.title}
                    </td>
                    <td className="text-sm font-bold text-[var(--blood-red)]">
                      {req.bloodGroup}
                    </td>
                    <td className="text-sm text-[var(--primary-text)]">{req.unitsNeeded}</td>
                    <td className="text-sm text-[var(--muted-gray)]">
                      {req.upazila ? `${req.upazila}, ` : ""}
                      {req.district}
                    </td>
                    <td>
                      <StatusBadge status={req.status} />
                    </td>
                    <td>
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        href={`/donation-requests/${req.id || (req as any)._id}`}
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
  );
}
