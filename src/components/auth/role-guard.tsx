"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { LoadingState, ErrorState } from "@/components/ui/form-controls";

interface RoleGuardProps {
  roles: Array<"admin" | "donor" | "volunteer">;
  children: React.ReactNode;
}

export function RoleGuard({ roles, children }: RoleGuardProps) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/auth/login");
    }
  }, [isLoading, user, router]);

  if (isLoading) return <LoadingState message="Checking your session..." />;
  if (!user) return null;
  if (user.isBlocked) {
    return (
      <div className="max-w-xl mx-auto px-6 py-12">
        <ErrorState message="Your account has been blocked. Please contact support." />
      </div>
    );
  }
  if (!roles.includes(user.role)) {
    return (
      <div className="max-w-xl mx-auto px-6 py-12">
        <ErrorState message="Access denied. You do not have permission to view this page." />
      </div>
    );
  }
  return <>{children}</>;
}
