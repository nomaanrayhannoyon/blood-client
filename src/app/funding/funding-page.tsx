"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LoadingState, ErrorState } from "@/components/ui/form-controls";
import { useAuth } from "@/hooks/use-auth";
import { fundingService, paymentService } from "@/services";
import type { FundingRecord } from "@/types";

const navItems = [
  { href: "/donor/dashboard", label: "Dashboard" },
  { href: "/donation-requests", label: "Donation Requests" },
  { href: "/search-donors", label: "Search Donors" },
  { href: "/funding", label: "Funding" },
  { href: "/payment-history", label: "Payment History" },
];

export default function FundingPage() {
  const { user, isLoading } = useAuth();
  const [fundingRecords, setFundingRecords] = useState<FundingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [amount, setAmount] = useState("10");
  const [description, setDescription] = useState("");
  const [campaignTitle, setCampaignTitle] = useState("");
  const [campaignAmount, setCampaignAmount] = useState("");

  const fetchFundingRecords = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fundingService.getFundingRecords();
      setFundingRecords(response.data.records || []);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch funding records");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFundingRecords();
  }, [fetchFundingRecords]);

  const handleStripeContribution = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    setError(null);
    try {
      const response = await paymentService.createCheckoutSession(Number(amount), {
        description: description.trim() || "VitalDrop Blood Donation Support",
      });
      if (response.data.url) {
        window.location.href = response.data.url;
      } else {
        throw new Error("Stripe did not return a checkout URL");
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Unable to start Stripe checkout. Check STRIPE_SECRET_KEY configuration."
      );
    } finally {
      setIsCreating(false);
    }
  };

  const handleCreateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    setError(null);
    setSuccess(null);
    try {
      await fundingService.createFundingRecord({
        title: campaignTitle.trim(),
        amount: Number(campaignAmount),
        description: "Admin funding campaign",
      });
      setSuccess("Funding campaign created successfully.");
      setCampaignTitle("");
      setCampaignAmount("");
      fetchFundingRecords();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create campaign");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <DashboardShell
      roleLabel={user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : "Guest"}
      navItems={navItems}
    >
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">Funding</h1>

        {isLoading ? (
          <LoadingState />
        ) : (
          <>
            {error && <div className="mb-4"><ErrorState message={error} /></div>}
            {success && (
              <div className="mb-4 rounded-xl border border-[var(--emerald-green)]/30 bg-[var(--emerald-green)]/10 p-4 text-sm text-[var(--emerald-green)]">
                {success}
              </div>
            )}

            {/* Funding Records */}
            <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card mb-8">
              <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">Funding Records</h2>

              {loading ? (
                <LoadingState message="Loading funding records..." />
              ) : fundingRecords.length === 0 ? (
                <p className="text-[var(--muted-gray)]">No funding records found.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border/50">
                        {["Title", "Amount", "Donor", "Date"].map((h) => (
                          <th key={h} className="text-left text-sm font-medium text-[var(--primary-text)] py-2">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {fundingRecords.map((record, index) => (
                        <tr
                          key={record.id || index}
                          className="border-b border-border/50 hover:bg-[var(--emerald-green)]/10"
                        >
                          <td className="text-sm font-medium text-[var(--primary-text)] py-3">
                            {record.title}
                          </td>
                          <td className="text-sm text-[var(--emerald-green)] font-semibold">
                            ${record.amount}
                          </td>
                          <td className="text-sm text-[var(--primary-text)]">
                            {record.donorId ? "Donor" : "System"}
                          </td>
                          <td className="text-sm text-[var(--muted-gray)]">
                            {record.createdAt ? new Date(record.createdAt).toLocaleDateString() : "-"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Stripe contribution */}
            <div className="mt-6 bg-[var(--card)] rounded-2xl p-6 shadow-card mb-6">
              <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">Give Fund</h2>
              {!user ? (
                <div className="space-y-3">
                  <p className="text-sm text-[var(--muted-gray)]">
                    Sign in to contribute securely via Stripe.
                  </p>
                  <Button asChild variant="danger" href="/auth/login">
                    Sign In to Donate
                  </Button>
                </div>
              ) : user.isBlocked ? (
                <ErrorState message="Your account is blocked and cannot make contributions." />
              ) : (
                <form onSubmit={handleStripeContribution} className="space-y-4 max-w-lg">
                  <Input
                    label="Amount (USD)"
                    placeholder="Amount"
                    type="number"
                    min="1"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                  <Textarea
                    label="Description (optional)"
                    placeholder="Message of support"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                  <Button type="submit" disabled={isCreating} variant="danger" className="w-full">
                    {isCreating ? "Redirecting to Stripe..." : "Pay with Stripe"}
                  </Button>
                </form>
              )}
              <p className="mt-4 text-sm text-[var(--muted-gray)]">
                All payments are processed securely by{" "}
                <Link href="/payment" className="underline text-[var(--emerald-green)]">
                  Stripe Checkout
                </Link>
                . Funding records are created only after server-side verification.
              </p>
            </div>

            {/* Admin campaign creation */}
            {user?.role === "admin" && !user.isBlocked && (
              <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card mb-6">
                <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">
                  Create Funding Campaign (Admin)
                </h2>
                <form onSubmit={handleCreateCampaign} className="space-y-4 max-w-lg">
                  <Input
                    label="Campaign Title"
                    value={campaignTitle}
                    onChange={(e) => setCampaignTitle(e.target.value)}
                    required
                  />
                  <Input
                    label="Amount (USD)"
                    type="number"
                    min="1"
                    value={campaignAmount}
                    onChange={(e) => setCampaignAmount(e.target.value)}
                    required
                  />
                  <Button type="submit" variant="secondary" disabled={isCreating}>
                    Create Campaign
                  </Button>
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardShell>
  );
}
