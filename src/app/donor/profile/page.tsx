"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { ErrorState, LoadingState } from "@/components/ui/form-controls";
import { RoleGuard } from "@/components/auth/role-guard";
import { useAuth } from "@/hooks/use-auth";
import { userService } from "@/services";
import { BANGLADESH_DISTRICTS, BANGLADESH_UPAZILAS, BLOOD_GROUPS } from "@/constants";
import { ADMIN_NAV, DONOR_NAV, VOLUNTEER_NAV } from "@/constants/nav";

const profileNav = (role?: string) => {
  if (role === "admin") return [...ADMIN_NAV, { href: "/donor/profile", label: "Profile" }];
  if (role === "volunteer") return [...VOLUNTEER_NAV, { href: "/donor/profile", label: "Profile" }];
  return DONOR_NAV;
};

export default function DonorProfilePage() {
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [avatar, setAvatar] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
      setBloodGroup(user.bloodGroup || "");
      setDistrict(user.district || "");
      setUpazila(user.upazila || "");
      setAvatar(user.avatar || "");
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      const response = await userService.updateProfile({
        name: name.trim(),
        bloodGroup: bloodGroup || undefined,
        district: district || undefined,
        upazila: upazila || undefined,
        avatar: avatar.trim() || undefined,
      });
      if (response.data.user) {
        await refreshUser();
      }
      setSuccess("Profile updated successfully.");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <RoleGuard roles={["donor", "admin", "volunteer"]}>
      <DashboardShell
        roleLabel={user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : "Member"}
        navItems={profileNav(user?.role)}
      >
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-2">My Profile</h1>
          <p className="text-sm text-[var(--muted-gray)] mb-6">
            Keep your blood group and location up to date so donors can find you.
          </p>

          {error && <div className="mb-4"><ErrorState message={error} /></div>}
          {success && (
            <div className="mb-4 rounded-xl border border-[var(--emerald-green)]/30 bg-[var(--emerald-green)]/10 p-4 text-sm text-[var(--emerald-green)]">
              {success}
            </div>
          )}

          <Card className="p-6 md:p-8">
            {!user ? (
              <LoadingState message="Loading profile..." />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center gap-4 mb-2">
                  {avatar ? (
                    <img
                      src={avatar}
                      alt={name}
                      className="h-16 w-16 rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-16 w-16 rounded-full bg-[var(--emerald-green)] text-white flex items-center justify-center text-2xl font-bold">
                      {name.substring(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="font-semibold text-[var(--deep-green)]">{name}</div>
                    <div className="text-sm text-[var(--muted-gray)]">{email}</div>
                    <div className="text-xs capitalize text-[var(--emerald-green)] mt-1">
                      {user.role}
                    </div>
                  </div>
                </div>

                <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
                <Input label="Email" value={email} disabled />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Select
                    label="Blood Group"
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                  >
                    <option value="">Select blood group</option>
                    {BLOOD_GROUPS.map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                  </Select>
                  <Input
                    label="Avatar URL"
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value)}
                    placeholder="https://..."
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Select
                    label="District"
                    value={district}
                    onChange={(e) => {
                      setDistrict(e.target.value);
                      setUpazila("");
                    }}
                  >
                    <option value="">Select district</option>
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
                    <option value="">Select upazila</option>
                    {(BANGLADESH_UPAZILAS[district] || []).map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </Select>
                </div>

                <Button type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save Profile"}
                </Button>
              </form>
            )}
          </Card>
        </div>
      </DashboardShell>
    </RoleGuard>
  );
}
