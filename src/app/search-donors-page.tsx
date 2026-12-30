"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, ErrorState, LoadingState } from "@/components/ui/form-controls";
import { donorService } from "@/services";
import { BANGLADESH_DISTRICTS, BANGLADESH_UPAZILAS, BLOOD_GROUPS } from "@/constants";
import type { Donor } from "@/types";

export default function SearchDonorsPage() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [page, setPage] = useState(1);
  const [donors, setDonors] = useState<Donor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [searched, setSearched] = useState(false);

  const search = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await donorService.searchDonors({
        bloodGroup: bloodGroup || undefined,
        district: district || undefined,
        upazila: upazila || undefined,
        page,
        limit: 12,
      });
      setDonors(response.data.donors || []);
      setTotal(response.data.total ?? 0);
      setTotalPages(response.data.totalPages ?? 1);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to search donors.");
    } finally {
      setIsLoading(false);
    }
  }, [bloodGroup, district, upazila, page]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const bg = params.get("bloodGroup") || "";
    const dist = params.get("district") || "";
    const upa = params.get("upazila") || "";
    if (bg) setBloodGroup(bg);
    if (dist) setDistrict(dist);
    if (upa) setUpazila(upa);
    setSearched(true);
  }, []);

  useEffect(() => {
    if (searched) search();
  }, [searched, search]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    const params = new URLSearchParams();
    if (bloodGroup) params.set("bloodGroup", bloodGroup);
    if (district) params.set("district", district);
    if (upazila) params.set("upazila", upazila);
    window.history.replaceState({}, "", `/search-donors${params.toString() ? `?${params}` : ""}`);
    setSearched(true);
    search();
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-2">Search Donors</h1>
      <p className="text-[var(--muted-gray)] mb-8">
        Find available blood donors by blood group, district, and upazila.
      </p>

      {error && (
        <div className="mb-6">
          <ErrorState message={error} />
        </div>
      )}

      <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card mb-8">
        <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">Filter Donors</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
            <Select
              label="Blood Group"
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
            >
              <option value="">All blood groups</option>
              {BLOOD_GROUPS.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </Select>
            <Select
              label="District"
              value={district}
              onChange={(e) => {
                setDistrict(e.target.value);
                setUpazila("");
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
              onChange={(e) => setUpazila(e.target.value)}
            >
              <option value="">All upazilas</option>
              {(BANGLADESH_UPAZILAS[district] || []).map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </Select>
          </div>
          <Button type="submit" variant="danger">
            Search Donors
          </Button>
        </form>
      </div>

      <div className="mb-4 text-sm text-[var(--muted-gray)]">
        {isLoading ? "Searching..." : `${total} donor${total === 1 ? "" : "s"} found`}
      </div>

      {isLoading ? (
        <LoadingState message="Searching donors..." />
      ) : donors.length === 0 ? (
        <div className="bg-[var(--card)] rounded-2xl p-10 text-center">
          <p className="text-[var(--primary-text)] font-medium">
            No donors found matching your criteria.
          </p>
          <p className="text-sm text-[var(--muted-gray)] mt-2">
            Try broadening your search filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {donors.map((donor) => (
            <div
              key={donor.id}
              className="bg-[var(--card)] rounded-2xl p-5 shadow-card hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                {donor.avatar ? (
                  <img
                    src={donor.avatar}
                    alt={donor.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-full bg-[var(--emerald-green)] text-white flex items-center justify-center font-bold text-lg">
                    {donor.name?.substring(0, 1).toUpperCase() || "D"}
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="font-semibold text-[var(--deep-green)] truncate">
                    {donor.name}
                  </h3>
                  <p className="text-sm text-[var(--muted-gray)] truncate">{donor.email}</p>
                </div>
                {donor.bloodGroup && (
                  <span className="ml-auto rounded-md bg-[var(--blood-red)]/15 px-2 py-1 text-xs font-bold text-[var(--blood-red)]">
                    {donor.bloodGroup}
                  </span>
                )}
              </div>
              <p className="text-sm text-[var(--primary-text)]">
                <span className="text-[var(--emerald-green)] font-medium">
                  {donor.district || "District not set"}
                </span>
                {donor.upazila && `, ${donor.upazila}`}
              </p>
              <p className="text-xs text-[var(--muted-gray)] mt-2">
                Completed donations: {donor.totalDonations ?? 0}
              </p>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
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
  );
}
