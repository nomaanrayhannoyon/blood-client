"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Select, StatusBadge, LoadingState, ErrorState } from "@/components/ui/form-controls";
import { useAuth } from "@/hooks/use-auth";
import { userService } from "@/services";
import { ADMIN_NAV } from "@/constants/nav";
import type { User } from "@/types";

const navItems = ADMIN_NAV;

export default function AdminUsersPage() {
  const { user, isLoading: authLoading } = useAuth();
  const pathname = usePathname();

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [roleFilter, setRoleFilter] = useState("");
  const limit = 10;

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await userService.getAllUsers({
        page,
        limit,
        role: roleFilter || undefined,
      });
      setUsers(response.data.users || []);
      setTotal(response.data.total ?? response.data.users?.length ?? 0);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  }, [page, roleFilter]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers, pathname]);

  const handleBlockToggle = async (target: User) => {
    setBusyId(target.id);
    try {
      const response = await userService.updateUserBlockStatus(target.id, !target.isBlocked);
      setUsers((prev) =>
        prev.map((u) => (u.id === target.id ? response.data.user : u))
      );
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update block status");
    } finally {
      setBusyId(null);
    }
  };

  const handleRoleChange = async (target: User, role: string) => {
    setBusyId(target.id);
    try {
      const response = await userService.updateUserRole(target.id, role);
      setUsers((prev) =>
        prev.map((u) => (u.id === target.id ? response.data.user : u))
      );
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update user role");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <DashboardShell roleLabel="Admin" navItems={navItems}>
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">User Management</h1>

        {authLoading ? (
          <LoadingState />
        ) : user?.role !== "admin" ? (
          <ErrorState message="Access denied. Admin privileges required." />
        ) : (
          <>
            {error && <div className="mb-4"><ErrorState message={error} /></div>}

            <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <h2 className="text-xl font-bold text-[var(--deep-green)]">All Users</h2>
                <div className="w-44">
                  <Select
                    aria-label="Filter by role"
                    value={roleFilter}
                    onChange={(e) => {
                      setRoleFilter(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="">All roles</option>
                    <option value="donor">Donor</option>
                    <option value="volunteer">Volunteer</option>
                    <option value="admin">Admin</option>
                  </Select>
                </div>
              </div>

              {loading ? (
                <LoadingState message="Loading users..." />
              ) : users.length === 0 ? (
                <p className="text-[var(--muted-gray)]">No users found.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full rounded-md">
                    <thead>
                      <tr className="border-b border-border/50">
                        {["Name", "Email", "Role", "District", "Status", "Actions"].map((h) => (
                          <th key={h} className="text-left text-sm font-medium text-[var(--primary-text)] py-2">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id} className="border-b border-border/50 hover:bg-[var(--emerald-green)]/10">
                          <td className="text-sm font-medium text-[var(--primary-text)] py-3">{u.name}</td>
                          <td className="text-sm text-[var(--primary-text)]">{u.email}</td>
                          <td>
                            <Select
                              aria-label={`Role for ${u.name}`}
                              value={u.role}
                              disabled={busyId === u.id || u.id === user?.id}
                              onChange={(e) => handleRoleChange(u, e.target.value)}
                              className="py-1 text-xs w-32"
                            >
                              <option value="donor">Donor</option>
                              <option value="volunteer">Volunteer</option>
                              <option value="admin">Admin</option>
                            </Select>
                          </td>
                          <td className="text-sm text-[var(--primary-text)]">{u.district || "-"}</td>
                          <td><StatusBadge status={u.isBlocked ? "blocked" : "active"} /></td>
                          <td className="text-sm">
                            <Button
                              variant={u.isBlocked ? "secondary" : "danger"}
                              size="sm"
                              disabled={busyId === u.id || u.id === user?.id}
                              onClick={() => handleBlockToggle(u)}
                            >
                              {u.isBlocked ? "Unblock" : "Block"}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {total > limit && (
              <div className="mt-4 flex items-center justify-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </Button>
                <span className="text-sm text-[var(--muted-gray)]">
                  Page {page} of {Math.ceil(total / limit)}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={page * limit >= total}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardShell>
  );
}
