import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { paymentService } from "@/services";

export default function PaymentHistoryPage() {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  
  const [payments, setPayments] = useState<any[]>([]);
  
  useEffect(() => {
    fetchPayments();
  }, [pathname]);

  const fetchPayments = async () => {
    try {
      const response = await paymentService.getPaymentHistory();
      setPayments(response.data);
    } catch (err) {
      console.error("Failed to fetch payment history:", err);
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
        {isLoading ? (
          <div className="min-h-[400px] flex items-center justify-center">
            <span className="text-[var(--muted-gray)]">Loading...</span>
          </div>
        ) : (
          <div className="max-w-[1400px] mx-auto">
            <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">
              Payment History
            </h1>
            
            {payments.length === 0 ? (
              <div className="bg-[var(--card)] rounded-2xl p-8 text-center">
                <p className="text-[var(--muted-gray)]">No payment records found.</p>
                <p className="mt-2 text-sm">Payments will appear here after successful transactions.</p>
              </div>
            ) : (
              <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card">
                <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">Payment Records</h2>
                
                <div className="overflow-x-auto">
                  <table className="w-full rounded-md border-border">
                    <thead>
                      <tr className="border-b border-border/50">
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Amount</th>
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Status</th>
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Date</th>
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Transaction ID</th>
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.map((payment) => (
                        <tr key={payment.id} className="border-b border-border/50 hover:bg-[var(--emerald-green)]/10">
                          <td className="text-sm text-[var(--emerald-green)]">{payment.amount}</td>
                          <td>
                            <span 
                              className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${payment.status === "succeeded" ? "bg-[var(--emerald-green)]/20 text-[var(--emerald-green)]" : "bg-[var(--blood-red)]/20 text-[var(--blood-red)]"}`}>
                              {payment.status}
                            </span>
                          </td>
                          <td className="text-sm text-[var(--muted-gray)]">
                            {new Date(payment.createdAt).toLocaleDateString()}
                          </td>
                          <td className="text-sm">
                            <Button 
                              variant="outline" 
                              size="sm"
                              >Details
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}