"use client";

import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { Navbar, ChatbotLauncher } from "@/components/layout/navbar";
import { SkipLink } from "@/components/ui/skip-link";

export function AppChrome({ children }: { children: React.ReactNode }) {
  const [embedded, setEmbedded] = useState(false);

  useEffect(() => {
    try {
      setEmbedded(window.self !== window.top);
    } catch {
      setEmbedded(true);
    }
  }, []);

  const toaster = (
    <Toaster
      position="top-right"
      richColors
      closeButton
      toastOptions={{
        style: {
          background: "#FFFFFF",
          color: "#10231F",
          border: "1px solid rgba(22, 163, 106, 0.25)",
          fontFamily: "Inter, sans-serif",
        },
      }}
    />
  );

  if (embedded) {
    return (
      <>
        {children}
        {toaster}
      </>
    );
  }

  return (
    <>
      <SkipLink />
      <Navbar />
      <div id="main-content" className="pt-16">
        {children}
      </div>
      <ChatbotLauncher />
      {toaster}
    </>
  );
}
