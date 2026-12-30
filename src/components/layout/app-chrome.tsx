"use client";

import { useEffect, useState } from "react";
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

  if (embedded) {
    return <>{children}</>;
  }

  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="main-content" className="pt-16">
        {children}
      </main>
      <ChatbotLauncher />
    </>
  );
}
