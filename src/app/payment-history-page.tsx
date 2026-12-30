"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ErrorState, LoadingState, StatusBadge } from "@/components/ui/form-controls";
import { RoleGuard } from "@/components/auth/role-guard";
import { paymentService } from "@/services";
import { DONOR_NAV } from "@/constants/nav";
import type { PaymentRecord } from "@/types";

export default function PaymentHistoryPage() {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const response = await paymentService.getPaymentHistory();
      setPayments(response.data.history || []);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load payment history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <RoleGuard roles={["donor", "admin", "volunteer"]}>
      <DashboardShell roleLabel="Payment History" navItems={DONOR_NAV}>
        <div className="max-w-[1400px] mx-auto">
          <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">Payment History</h1>

          {error && (
            <div className="mb-4">
              <ErrorState message={error} />
            </div>
          )}

          {loading ? (
            <LoadingState message="Loading payment records..." />
          ) : payments.length === 0 ? (
            <div className="bg-[var(--card)] rounded-2xl p-8 text-center">
              <p className="text-[var(--muted-gray)]">No payment records found.</p>
              <p className="mt-2 text-sm text-[var(--muted-gray)]">
                Contributions made through Stripe will appear here.
              </p>
            </div>
          ) : (
            <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card">
              <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">Payment Records</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/50">
                      {["Amount", "Status", "Date", "Stripe Session ID"].map((h) => (
                        <th key={h} className="text-left text-sm font-medium text-[var(--primary-text)] py-2">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((payment, index) => (
                      <tr
                        key={payment.id || payment.stripePaymentId || index}
                        className="border-b border-border/50 hover:bg-[var(--emerald-green)]/10"
                      >
                        <td className="py-3 text-sm font-semibold text-[var(--emerald-green)]">
                          ${payment.amount}
                        </td>
                        <td><StatusBadge status={payment.status} /></td>
                        <td className="text-sm text-[var(--muted-gray)]">
                          {payment.createdAt ? new Date(payment.createdAt).toLocaleDateString() : "-"}
                        </td>
                        <td className="text-xs text-[var(--muted-gray)] font-mono">
                          {payment.stripePaymentId}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </DashboardShell>
    </RoleGuard>
  );
}
