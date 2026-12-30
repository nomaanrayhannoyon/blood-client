"use client";

import { useState } from "react";
import Link from "next/link";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { ErrorState } from "@/components/ui/form-controls";
import { RoleGuard } from "@/components/auth/role-guard";
import { useAuth } from "@/hooks/use-auth";
import { paymentService } from "@/services";
import { DONOR_NAV } from "@/constants/nav";

export default function PaymentPage() {
  const { user } = useAuth();
  const [amount, setAmount] = useState("10");
  const [description, setDescription] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCreateCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    setError(null);
    try {
      const response = await paymentService.createCheckoutSession(Number(amount), {
        userId: user?.id || "",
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
          "Failed to create Stripe checkout session. Please check server Stripe configuration."
      );
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <RoleGuard roles={["donor", "admin"]}>
      <DashboardShell roleLabel="Payment" navItems={DONOR_NAV}>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-2">
            Make a Donation
          </h1>
          <p className="text-sm text-[var(--muted-gray)] mb-6">
            Support VitalDrop with a secure Stripe payment.
          </p>

          {error && (
            <div className="mb-6">
              <ErrorState message={error} />
            </div>
          )}

          <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card">
            <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">Give Fund</h2>
            <form onSubmit={handleCreateCheckout} className="space-y-5">
              <Input
                label="Donation amount (USD)"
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
              <Button type="submit" variant="danger" disabled={isCreating} className="w-full">
                {isCreating ? "Creating Stripe session..." : "Pay Now with Stripe"}
              </Button>
            </form>
            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <Link href="/payment-history" className="underline text-[var(--emerald-green)]">
                View Payment History
              </Link>
              <Link href="/funding" className="underline text-[var(--emerald-green)]">
                View Funding Records
              </Link>
            </div>
          </div>
        </div>
      </DashboardShell>
    </RoleGuard>
  );
}
