"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PaymentCancelledPage() {
  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      <Card className="p-8 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--blood-red)]/15 text-[var(--blood-red)] text-3xl">
          ×
        </div>
        <h1 className="text-2xl font-bold text-[var(--deep-green)] mb-2">
          Payment Cancelled
        </h1>
        <p className="text-sm text-[var(--muted-gray)] mb-6">
          No charge was made. You can try again whenever you are ready to support VitalDrop.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild href="/payment" variant="danger">
            Try Again
          </Button>
          <Button asChild href="/funding" variant="outline">
            Back to Funding
          </Button>
        </div>
      </Card>
    </div>
  );
}
