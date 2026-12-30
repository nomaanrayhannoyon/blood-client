"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { HeartPulse, MessageCircle, LogOut, Menu, X, User, Edit, ChevronDown } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { notify } from "@/lib/toast";
import { cn } from "@/lib/utils";

const dashboardHref = (role?: string) => {
  if (role === "admin") return "/admin/dashboard";
  if (role === "volunteer") return "/volunteer/dashboard";
  return "/donor/dashboard";
};

export function UserAvatar({
  src,
  alt = "User",
  className,
}: {
  src?: string;
  alt?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative h-8 w-8 rounded-full overflow-hidden cursor-pointer",
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          className="h-full w-full rounded-full object-cover"
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center text-[var(--emerald-green)] text-sm font-medium">
          {alt.charAt(0) || "U"}
        </span>
      )}
      <ChevronDown className="absolute -top-0.5 right-0 h-2 w-2 text-[var(--emerald-green)]" />
    </div>
  );
}

UserAvatar.displayName = "UserAvatar";

export function ChatbotLauncher() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-6 right-6 z-40">
      {open && (
        <div className="mb-3 w-[340px] max-w-[calc(100vw-3rem)] rounded-2xl border border-border/50 bg-white shadow-modal overflow-hidden">
          <div className="bg-[var(--deep-green)] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-white font-medium text-sm">
              <HeartPulse className="h-4 w-4 text-[var(--emerald-green)]" />
              VitalDrop Assistant
            </div>
            <button
              type="button"
              aria-label="Close chatbot"
              onClick={() => setOpen(false)}
              className="text-white/70 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <iframe
            src="/chatbot"
            title="VitalDrop AI Chatbot"
            className="h-[420px] w-full border-0"
          />
        </div>
      )}
      <button
        type="button"
        aria-label="Open AI Chatbot"
        onClick={() => setOpen(!open)}
        className="ml-auto flex h-12 w-12 items-center justify-centered rounded-full bg-[var(--emerald-green)] text-white shadow-lg hover:bg-[var(--deep-green)] transition-colors"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>
    </div>
  );
}

/**
 * Profile dropdown menu items
 */
const profileDropdownItems = (user: any, handleLogout: () => void) => {
  if (!user) return [];

  return [
    {
      label: "Edit Profile",
      href: "/donor/profile",
      icon: User,
      onClick: undefined,
    },
    {
      label: "Dashboard",
      href: dashboardHref(user.role),
      icon: User,
      onClick: undefined,
    },
    {
      label: "Logout",
      icon: LogOut,
      onClick: () => handleLogout(),
    },
  ];
};

export function Navbar() {
  const { user, isLoading, logout, refreshUser } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Initial fetch of user data on mount
  useEffect(() => {
    if (!isLoading) {
      refreshUser();
    }
  }, [isLoading, refreshUser]);

  const handleLogout = async () => {
    try {
      await logout();
      notify.success("Logged out successfully!");
      router.push("/auth/login");
      router.refresh();
      setDropdownOpen(false);
    } catch (err: any) {
      notify.error(err, "Logout failed. Please try again.");
    }
  };

  // Build profile dropdown items
  const items = user ? profileDropdownItems(user, handleLogout) : [];

  return (
    <nav
      className="border-b border-border/50 bg-[var(--card)]/95 backdrop-blur-md fixed w-full z-50"
    >
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo.svg"
            alt="VitalDrop Logo"
            width={34}
            height={34}
            className="h-8 w-8"
          />
          <span className="text-xl font-bold text-[var(--deep-green)]">VitalDrop</span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          <Link href="/" className="text-sm font-medium transition-colors hover:text-[var(--blood-red)]">
            Home
          </Link>
          <Link href="/donation-requests" className="text-sm font-medium transition-colors hover:text-[var(--blood-red)]">
            Donation Requests
          </Link>
          <Link href="/search-donors" className="text-sm font-medium transition-colors hover:text-[var(--blood-red)]">
            Search Donors
          </Link>
          <Link href="/funding" className="text-sm font-medium transition-colors hover:text-[var(--blood-red)]">
            Funding
          </Link>
        </div>

        {/* User profile area - compact avatar at extreme right */}
        <div className="hidden md:flex items-center gap-2">
          {isLoading ? (
            <span className="text-sm text-[var(--muted-gray)]">Loading...</span>
          ) : user ? (
            <div
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-label="Open profile menu"
              className="relative cursor-pointer"
            >
              {/* Compact avatar at extreme right - NO name displayed */}
              <UserAvatar
                src={user.avatar}
                alt={user.name || "User"}
                className="h-8 w-8 rounded-full border-2 border-[var(--deep-green)]"
              />
            </div>
          ) : (
            <>
              <Button
                asChild variant="ghost" size="sm" href="/auth/login"
              >
                Login
              </Button>
              <Button
                asChild size="sm" href="/auth/register"
                className={pathname === "/auth/login" ? "hidden" : undefined}
              >
                Register
              </Button>
            </>
          )}
        </div>

        {/* Mobile menu trigger */}
        <div className="md:hidden">
          <button
            type="button"
            aria-label="Toggle menu"
            className="p-2 text-[var(--deep-green)]"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop dropdown menu */}
      {dropdownOpen && user && (
        <div
          className="absolute right-0 top-full mt-2 w-56 rounded-md bg-[var(--card)] border border-border/50 shadow-lg z-50 min-w-xs p-4"
          style={{ maxHeight: "calc(100vh - 100px)" }}
        >
          {/* User header inside dropdown */}
          <div className="text-center mb-4">
            <UserAvatar
              src={user.avatar}
              alt={user.name || "User"}
              className="h-12 w-12 mx-auto rounded-full mb-2"
            />
            <div className="text-sm text-[var(--primary-text)] mb-1">
              {user.name || "Unknown"}
            </div>
            <div className="text-xs text-[var(--muted-gray)]">
              {user.email || ""}
            </div>
          </div>

          {/* Divider */}
          <div className="my-2 border-y border-border/50"></div>

          {/* Menu items */}
          {items.map((item, index) => {
            const handleClick = item.onClick && item.onClick instanceof Function
      ? () => item.onClick()
      : item.label === "Logout"
      ? () => handleLogout()
      : item.href
      ? () => router.push(item.href)
      : () => handleLogout();

            return (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="py-2 text-left text-sm font-medium transition-colors hover:bg-[var(--emerald-green)]/10"
                onClick={handleClick}
              >
                <span className="flex items-center gap-2">
                  {item.icon && <item.icon className="h-4 w-4" />}
                  {item.label}
                </span>
              </Button>
            );
          })}
        </div>
      )}

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          className="md:hidden border-t border-border/50 bg-[var(--card)] px-6 py-4 flex flex-col gap-3"
        >
          {user ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => router.push("/donor/profile")}
                className="w-full text-left py-2 text-sm font-medium"
              >
                Edit Profile
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={() => router.push(dashboardHref(user.role))}
                className="w-full text-left py-2 text-sm font-medium mt-2"
              >
                Dashboard
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleLogout}
                className="w-full text-left py-2 text-sm font-medium mt-2"
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                asChild variant="ghost" size="sm" href="/auth/login"
              >
                Login
              </Button>
              <Button
                asChild size="sm" href="/auth/register"
              >
                Register
              </Button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}