import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { paymentService } from "@/services";

export default function PaymentPage() {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  
  const [amount, setAmount] = useState(500);
  const [description, setDescription] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  
  const fetchPaymentHistory = async () => {
    try {
      const response = await paymentService.getPaymentHistory();
    } catch (err) {
      console.error("Failed to fetch payment history:", err);
    }
  };

  useEffect(() => {
    fetchPaymentHistory();
  }, [pathname]);

  const handleCreateCheckout = async () => {
    setIsCreating(true);
    try {
      const response = await paymentService.createCheckoutSession(amount, {
        userId: user?.id || "",
        description: description,
      });
      if (response.url) {
        window.location.href = response.url;
      }
    } catch (err: any) {
      console.error("Failed to create checkout session:", err);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="bg-[var(--deep-green)] h-screen w-64 flex-shrink-0 border-r border-border/50">
        <div className="p-6 pt-8">
          <h2 className="text-xl font-bold text-white mb-4">VitalDrop</h2>
          {user?.role === "admin" ? (
            <p className="text-[var(--muted-gray)] text-sm">Admin</p>
          ) : user?.role === "donor" ? (
            <p className="text-[var(--muted-gray)] text-sm">Donor</p>
          ) : user?.role === "volunteer" ? (
            <p className="text-[var(--muted-gray)] text-sm">Volunteer</p>
          ) : (
            <p className="text-[var(--muted-gray)] text-sm">Guest</p>
          )}
          
          <Button 
            onClick={logout}
            className="mt-4 w-full text-left justify-between"
          >
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <div className="max-w-[1400px] mx-auto">
          <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">
            Make a Donation
          </h1>
          
          {isLoading ? (
            <div className="min-h-[400px] flex items-center justify-center">
              <span className="text-[var(--muted-gray)]">Loading...</span>
            </div>
          ) : user?.role !== "admin" && user?.role !== "donor" ? (
            <div className="p-6 text-[var(--blood-red)]">
              <p>Access denied. Donor privileges required.</p>
            </div>
          ) : (
            <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card mb-8">
              <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">
                Give Fund
              </h2>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                handleCreateCheckout();
              }}>
                <Input
                  placeholder="Donation amount (BDT)"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  required
                  className="mb-4"
                />
                <Input
                  placeholder="Description (optional)"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mb-4"
                />
                <Button type="submit" disabled={isCreating} className="w-full">
                  {isCreating ? "Creating session..." : "Pay Now"}
                </Button>
              </form>
            </div>

            {/* Payment History */}
            <div>
              <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">
                My Donations
              </h2>
              <p className="text-[var(--muted-gray)] mb-4">
                Your payment history will appear here after successful transactions.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}