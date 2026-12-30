"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { HeartPulse, Menu, X, MessageCircle } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

const dashboardHref = (role?: string) => {
  if (role === "admin") return "/admin/dashboard";
  if (role === "volunteer") return "/volunteer/dashboard";
  return "/donor/dashboard";
};

export function Navbar() {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await logout();
    router.push("/");
    router.refresh();
  };

  const links = [
    { href: "/", label: "Home" },
    { href: "/donation-requests", label: "Donation Requests" },
    { href: "/search-donors", label: "Search Donors" },
    { href: "/funding", label: "Funding" },
  ];

  return (
    <nav className="border-b border-border/50 bg-[var(--card)]/95 backdrop-blur-md fixed w-full z-50">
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
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-[var(--blood-red)] ${
                pathname === link.href
                  ? "text-[var(--blood-red)]"
                  : "text-[var(--primary-text)]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {user && (
            <Link
              href={dashboardHref(user.role)}
              className="text-sm font-medium text-[var(--deep-green)] hover:text-[var(--emerald-green)] transition-colors"
            >
              Dashboard
            </Link>
          )}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {!isLoading && user ? (
            <>
              <div className="flex items-center gap-2 text-sm text-[var(--primary-text)]">
                <span className="h-8 w-8 rounded-full bg-[var(--emerald-green)] text-white flex items-center justify-center font-semibold text-xs">
                  {user.name?.substring(0, 1).toUpperCase() || "U"}
                </span>
                <span className="max-w-[120px] truncate">{user.name}</span>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm" href="/auth/login">
                Login
              </Button>
              <Button asChild size="sm" href="/auth/register">
                Register
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="md:hidden p-2 text-[var(--deep-green)]"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border/50 bg-[var(--card)] px-6 py-4 flex flex-col gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--primary-text)] py-1"
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <>
              <Link
                href={dashboardHref(user.role)}
                className="text-sm font-medium text-[var(--emerald-green)] py-1"
              >
                Dashboard
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <div className="flex gap-2">
              <Button asChild variant="outline" size="sm" href="/auth/login">
                Login
              </Button>
              <Button asChild size="sm" href="/auth/register">
                Register
              </Button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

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
        className="ml-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--emerald-green)] text-white shadow-lg hover:bg-[var(--deep-green)] transition-colors"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>
    </div>
  );
}
