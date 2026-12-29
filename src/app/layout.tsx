import "./globals.css";
import { Metadata } from "next";

import { ReactComponent as Logo } from "@/assets/logo.svg";

export const metadata: Metadata = {
  title: "VitalDrop - Blood Donation Application",
  description: "Donate blood, save lives",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[var(--background)] text-[var(--foreground)] antialiased">
        <nav className="border-b border-border/50 bg-[var(--card)]/80 backdrop-blur-md fixed w-full z-50">
          <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Logo className="h-8 w-8" />
              <span className="text-xl font-bold text-[var(--deep-green)]">VitalDrop</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-[var(--primary-text)] hover:text-[var(--blood-red)] transition-colors">Features</a>
              <a href="#about" className="text-[var(--primary-text)] hover:text-[var(--blood-red)] transition-colors">About</a>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-[var(--primary-text)] hover:text-[var(--blood-red)] transition-colors px-4 py-2 rounded text-sm">
                Login
              </button>
              <button className="bg-[var(--emerald-green)] text-white px-4 py-2 rounded text-sm hover:bg-[var(--deep-green)] transition-colors">
                Register
              </button>
            </div>
          </div>
        </nav>

        <main className="pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}