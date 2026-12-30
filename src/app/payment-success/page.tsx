"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ErrorState, LoadingState } from "@/components/ui/form-controls";
import { paymentService } from "@/services";

export default function PaymentSuccessPage() {
  const [status, setStatus] = useState<"verifying" | "succeeded" | "pending" | "error">("verifying");
  const [message, setMessage] = useState("");
  const [amount, setAmount] = useState<number | null>(null);

  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get("session_id");
    if (!sessionId) {
      setStatus("error");
      setMessage("Missing Stripe session ID.");
      return;
    }
    paymentService
      .verifyPayment(sessionId)
      .then((response) => {
        const payment = response.data.payment;
        if (payment?.status === "succeeded") {
          setStatus("succeeded");
          setAmount(payment.amount);
          setMessage("Thank you! Your contribution has been verified by Stripe.");
        } else {
          setStatus("pending");
          setMessage("Your payment is being processed. It will update automatically via webhook.");
        }
      })
      .catch((err: any) => {
        setStatus("error");
        setMessage(
          err.response?.data?.message ||
            "We could not verify your payment right now. Please check your payment history."
        );
      });
  }, []);

  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      <Card className="p-8 text-center">
        {status === "verifying" ? (
          <LoadingState message="Verifying your Stripe payment..." />
        ) : (
          <>
            <div
              className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full text-3xl ${
                status === "succeeded"
                  ? "bg-[var(--emerald-green)]/15 text-[var(--emerald-green)]"
                  : "bg-[var(--blood-red)]/15 text-[var(--blood-red)]"
              }`}
            >
              {status === "succeeded" ? "✓" : "!"}
            </div>
            <h1 className="text-2xl font-bold text-[var(--deep-green)] mb-2">
              {status === "succeeded"
                ? "Payment Successful"
                : status === "pending"
                ? "Payment Processing"
                : "Verification Issue"}
            </h1>
            {amount !== null && (
              <p className="text-lg font-semibold text-[var(--emerald-green)] mb-2">
                ${amount} USD
              </p>
            )}
            {status === "error" ? (
              <div className="my-4 text-left"><ErrorState message={message} /></div>
            ) : (
              <p className="text-sm text-[var(--muted-gray)] mb-6">{message}</p>
            )}
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild href="/payment-history" variant="secondary">
                Payment History
              </Button>
              <Button asChild href="/funding">
                View Funding
              </Button>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
