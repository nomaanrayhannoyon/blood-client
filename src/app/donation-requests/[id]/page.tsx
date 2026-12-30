"use client";

import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ErrorState, LoadingState, StatusBadge } from "@/components/ui/form-controls";
import { useAuth } from "@/hooks/use-auth";
import { donationService } from "@/services";
import type { DonationRequest } from "@/types";

export default function DonationRequestDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const [request, setRequest] = useState<DonationRequest | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const fetchRequest = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await donationService.getDonationRequest(id);
      setRequest(response.data.request);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load donation request.");
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchRequest();
  }, [fetchRequest]);

  const updateStatus = async (status: string) => {
    setBusy(true);
    setActionError(null);
    try {
      const response = await donationService.updateDonationRequest(id, { status });
      setRequest(response.data.request);
    } catch (err: any) {
      setActionError(err.response?.data?.message || "Failed to update status.");
    } finally {
      setBusy(false);
    }
  };

  if (isLoading) return <LoadingState message="Loading request details..." />;

  if (error || !request) {
    return (
      <div className="max-w-xl mx-auto px-6 py-16">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold text-[var(--deep-green)] mb-3">
            Donation Request Not Found
          </h1>
          <p className="text-[var(--muted-gray)] mb-6">
            {error || "The donation request you are looking for does not exist."}
          </p>
          <Button asChild href="/donation-requests">
            Browse Requests
          </Button>
        </Card>
      </div>
    );
  }

  const createdById =
    typeof request.createdBy === "string"
      ? request.createdBy
      : (request.createdBy as any)?._id || (request.createdBy as any)?.id;
  const donorById =
    typeof request.donorId === "string"
      ? request.donorId
      : (request.donorId as any)?._id || (request.donorId as any)?.id;
  const isOwner = Boolean(user && createdById === user.id);
  const isAssignedDonor = Boolean(user && donorById === user.id);
  const isStaff = user?.role === "admin" || user?.role === "volunteer";
  const isTerminal = request.status === "done" || request.status === "canceled";

  const availableActions: Array<{ label: string; status: string; variant?: any }> = [];
  if (!isTerminal && user && !user.isBlocked) {
    if (isStaff) {
      if (request.status === "pending") {
        availableActions.push({ label: "Set In Progress", status: "inProgress" });
      }
      availableActions.push(
        { label: "Mark as Done", status: "done", variant: "secondary" },
        { label: "Cancel Request", status: "canceled", variant: "danger" }
      );
    } else if (user.role === "donor") {
      if (request.status === "pending") {
        if (isOwner) {
          availableActions.push({ label: "Mark In Progress", status: "inProgress" });
          availableActions.push({ label: "Cancel Request", status: "canceled", variant: "danger" });
        } else {
          availableActions.push({
            label: "I Will Donate (In Progress)",
            status: "inProgress",
            variant: "danger",
          });
        }
      } else if (request.status === "inProgress") {
        if (isAssignedDonor || isOwner) {
          availableActions.push({ label: "Mark as Done", status: "done" });
          availableActions.push({ label: "Cancel Request", status: "canceled", variant: "danger" });
        }
      }
    }
  }

  return (
    <div className="max-w-[1100px] mx-auto px-6 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="ghost" size="sm" href="/donation-requests">
          ← Back to Requests
        </Button>
        {isOwner && request.status === "pending" && (
          <Button
            asChild
            variant="outline"
            size="sm"
            href={`/donor/requests/${request.id}/edit`}
          >
            Edit Request
          </Button>
        )}
      </div>

      {actionError && (
        <div className="mb-6">
          <ErrorState message={actionError} />
        </div>
      )}

      <Card className="p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-[var(--deep-green)]">{request.title}</h1>
            <p className="text-sm text-[var(--muted-gray)] mt-2">
              Requested by{" "}
              <span className="font-medium text-[var(--primary-text)]">
                {(request.createdBy as any)?.name || "VitalDrop Member"}
              </span>
              {request.createdAt &&
                ` · ${new Date(request.createdAt).toLocaleDateString()}`}
            </p>
          </div>
          <StatusBadge status={request.status} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="rounded-xl bg-[var(--blood-red)]/10 p-4">
            <div className="text-sm text-[var(--muted-gray)] mb-1">Blood Group Needed</div>
            <div className="text-3xl font-bold text-[var(--blood-red)]">
              {request.bloodGroup}
            </div>
          </div>
          <div className="rounded-xl bg-[var(--emerald-green)]/10 p-4">
            <div className="text-sm text-[var(--muted-gray)] mb-1">Units Needed</div>
            <div className="text-3xl font-bold text-[var(--emerald-green)]">
              {request.unitsNeeded}
            </div>
          </div>
          <div className="rounded-xl bg-[var(--deep-green)]/5 p-4">
            <div className="text-sm text-[var(--muted-gray)] mb-1">Location</div>
            <div className="font-semibold text-[var(--primary-text)]">
              {request.upazila ? `${request.upazila}, ` : ""}
              {request.district}
            </div>
            {request.location && (
              <div className="text-sm text-[var(--muted-gray)] mt-1">{request.location}</div>
            )}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-bold text-[var(--deep-green)] mb-2">Description</h2>
          <p className="text-[var(--primary-text)] whitespace-pre-line">
            {request.description || "No description provided."}
          </p>
        </div>

        {(request.donorId as any)?.name && (
          <div className="mb-8 rounded-xl border border-[var(--emerald-green)]/30 bg-[var(--emerald-green)]/10 p-4">
            <h2 className="text-sm font-semibold text-[var(--emerald-green)]">
              Donor Confirmed
            </h2>
            <p className="text-sm text-[var(--primary-text)] mt-1">
              {(request.donorId as any).name} ({(request.donorId as any).bloodGroup || "Donor"})
            </p>
          </div>
        )}

        {availableActions.length > 0 && (
          <div className="border-t border-border/50 pt-6">
            <h2 className="text-lg font-bold text-[var(--deep-green)] mb-3">
              Manage Donation Status
            </h2>
            <div className="flex flex-wrap gap-3">
              {availableActions.map((action) => (
                <Button
                  key={action.status}
                  variant={action.variant || "default"}
                  size="sm"
                  disabled={busy}
                  onClick={() => updateStatus(action.status)}
                >
                  {busy ? "Updating..." : action.label}
                </Button>
              ))}
            </div>
          </div>
        )}

        {!user && request.status === "pending" && (
          <div className="border-t border-border/50 pt-6">
            <p className="text-sm text-[var(--muted-gray)] mb-3">
              Sign in as a donor to respond to this request.
            </p>
            <Button asChild variant="danger" size="sm" href="/auth/login">
              Sign In to Help
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
