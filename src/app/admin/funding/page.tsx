"use client";

import { useCallback, useEffect, useState } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { ErrorState, LoadingState } from "@/components/ui/form-controls";
import { RoleGuard } from "@/components/auth/role-guard";
import { fundingService } from "@/services";
import { ADMIN_NAV } from "@/constants/nav";
import type { FundingRecord } from "@/types";

export default function AdminFundingPage() {
  const [records, setRecords] = useState<FundingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchRecords = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fundingService.getFundingRecords();
      setRecords(response.data.records || []);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch funding records");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      await fundingService.createFundingRecord({
        title: title.trim(),
        amount: Number(amount),
        description: description.trim(),
      });
      setSuccess("Funding campaign created.");
      setTitle("");
      setAmount("");
      setDescription("");
      fetchRecords();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create campaign");
    } finally {
      setSaving(false);
    }
  };

  const total = records.reduce((sum, r) => sum + Number(r.amount || 0), 0);

  return (
    <RoleGuard roles={["admin"]}>
      <DashboardShell roleLabel="Admin" navItems={ADMIN_NAV}>
        <div className="max-w-[1400px] mx-auto">
          <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">
            Funding Management
          </h1>

          {error && <div className="mb-4"><ErrorState message={error} /></div>}
          {success && (
            <div className="mb-4 rounded-xl border border-[var(--emerald-green)]/30 bg-[var(--emerald-green)]/10 p-4 text-sm text-[var(--emerald-green)]">
              {success}
            </div>
          )}

          <Card className="p-5 mb-8">
            <div className="text-sm text-[var(--muted-gray)]">Total Funding Raised ($)</div>
            <div className="text-3xl font-bold text-[var(--emerald-green)] mt-1">
              {total.toLocaleString()}
            </div>
          </Card>

          <Card className="p-6 mb-8">
            <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">
              Create Funding Campaign
            </h2>
            <form onSubmit={handleCreate} className="space-y-4 max-w-xl">
              <Input
                label="Campaign Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <Input
                label="Target Amount (USD)"
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
              <Textarea
                label="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <Button type="submit" variant="danger" disabled={saving}>
                {saving ? "Creating..." : "Create Campaign"}
              </Button>
            </form>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">
              Funding Records
            </h2>
            {loading ? (
              <LoadingState message="Loading funding records..." />
            ) : records.length === 0 ? (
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
                    {records.map((record, index) => (
                      <tr key={record.id || index} className="border-b border-border/50 hover:bg-[var(--emerald-green)]/10">
                        <td className="py-3 text-sm font-medium text-[var(--primary-text)]">
                          {record.title}
                        </td>
                        <td className="text-sm font-semibold text-[var(--emerald-green)]">
                          ${record.amount}
                        </td>
                        <td className="text-sm text-[var(--muted-gray)]">
                          {record.donorId ? "Member" : "System"}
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
          </Card>
        </div>
      </DashboardShell>
    </RoleGuard>
  );
}
