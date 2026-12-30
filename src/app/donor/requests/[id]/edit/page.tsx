"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card } from "@/components/ui/card";
import { RoleGuard } from "@/components/auth/role-guard";
import { ErrorState, LoadingState } from "@/components/ui/form-controls";
import { DonationRequestForm } from "@/components/donations/donation-request-form";
import { donationService } from "@/services";
import { DONOR_NAV } from "@/constants/nav";
import type { DonationRequest } from "@/types";

export default function EditDonationRequestPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [request, setRequest] = useState<DonationRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await donationService.getDonationRequest(id);
        const req = response.data.request;
        if (req.status !== "pending") {
          setError("Only pending requests can be edited.");
        } else {
          setRequest(req);
        }
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load donation request");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  return (
    <RoleGuard roles={["donor"]}>
      <DashboardShell roleLabel="Donor" navItems={DONOR_NAV}>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">
            Edit Donation Request
          </h1>
          {loading ? (
            <LoadingState message="Loading request..." />
          ) : error || !request ? (
            <div className="space-y-4">
              <ErrorState message={error || "Request not found"} />
              <button
                type="button"
                onClick={() => router.back()}
                className="text-sm underline text-[var(--emerald-green)]"
              >
                Go back
              </button>
            </div>
          ) : (
            <Card className="p-6 md:p-8">
              <DonationRequestForm initial={request} mode="edit" />
            </Card>
          )}
        </div>
      </DashboardShell>
    </RoleGuard>
  );
}
