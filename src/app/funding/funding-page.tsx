import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { fundingService } from "@/services";
import { UseFundingRecord } from "@/types";

export default function FundingPage() {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  
  const [fundingRecords, setFundingRecords] = useState<UseFundingRecord[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  
  useEffect(() => {
    fetchFundingRecords();
  }, [pathname]);

  const fetchFundingRecords = async () => {
    try {
      const response = await fundingService.getFundingRecords();
      setFundingRecords(response.data);
    } catch (err) {
      console.error("Failed to fetch funding records:", err);
    }
  };

  const handleCreate = async (e: React.EventEvent) => {
    e.preventDefault();
    setIsCreating(false);
    router.push("/funding/history");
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
              Funding
            </h1>
            
            {/* Funding Records */}
            <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card mb-8">
              <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">Funding Records</h2>
              
              {fundingRecords.length === 0 ? (
                <p className="text-[var(--muted-gray)]">No funding records found.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full rounded-md border-border">
                    <thead>
                      <tr className="border-b border-border/50">
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Title</th>
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Amount</th>
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Donor</th>
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Date</th>
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fundingRecords.map((record) => (
                        <tr key={record.id} className="border-b border-border/50 hover:bg-[var(--emerald-green)]/10">
                          <td className="text-sm font-medium text-[var(--primary-text)]">{record.title}</td>
                          <td className="text-sm text-[var(--emerald-green)]">{record.amount}</td>
                          <td className="text-sm text-[var(--primary-text)]">
                            {record.donorId ? "Donor" : "System"}
                          </td>
                          <td className="text-sm text-[var(--muted-gray)]">
                            {new Date(record.createdAt).toLocaleDateString()}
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
              )}
            </div>

            {/* Create Funding Record */}
            {user?.role === "admin" || user?.role === "donor" && (
              <div className="mt-6 bg-[var(--card)] rounded-2xl p-6 shadow-card">
                <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">
                  Give Fund
                </h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
    const title = (e.target as any).title.value;
    const amount = (e.target as any).amount.value;
    const description = (e.target as any).description.value;
    
    fundingService.createFundingRecord({ title, description, amount });
    setIsCreating(true);
    router.push("/funding/history");
                  }}
                >
                  <Input
                    placeholder="Fundraiser title"
                    required
                    name="title"
                  />
                  <Input
                    placeholder="Amount (BDT)"
                    type="number"
                    required
                    name="amount"
                  />
                  <Input
                    placeholder="Description (optional)"
                    type="textarea"
                    name="description"
                  />
                  <Button type="submit" className="mt-4 w-full">
                    Contribute
                  </Button>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}