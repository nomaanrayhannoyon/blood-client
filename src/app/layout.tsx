import "./globals.css";
import type { Metadata } from "next";
import { AppChrome } from "@/components/layout/app-chrome";

export const metadata: Metadata = {
  title: "VitalDrop - Blood Donation Application",
  description: "Donate blood, save lives together. Connect donors, patients and volunteers across Bangladesh.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[var(--background)] text-[var(--foreground)] antialiased min-h-screen">
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
