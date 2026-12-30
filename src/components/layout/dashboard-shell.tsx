"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export interface NavItem {
  href: string;
  label: string;
}

interface DashboardShellProps {
  roleLabel: string;
  navItems: NavItem[];
  children: React.ReactNode;
}

export function DashboardShell({ roleLabel, navItems, children }: DashboardShellProps) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/auth/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[var(--background)]">
      <aside className="bg-[var(--deep-green)] w-full md:w-64 md:min-h-screen flex-shrink-0">
        <div className="p-6 pt-8">
          <Link href="/" className="flex items-center gap-2 mb-2">
            <Image src="/images/logo.svg" alt="VitalDrop" width={30} height={30} />
            <span className="text-xl font-bold text-white">VitalDrop</span>
          </Link>
          <p className="text-[var(--muted-gray)] text-sm mb-6">
            {roleLabel} · {user?.name || ""}
          </p>

          <nav>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      pathname === item.href
                        ? "bg-[var(--emerald-green)] text-white"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="mt-6 w-full justify-start text-white hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-8 min-w-0">{children}</main>
    </div>
  );
}
