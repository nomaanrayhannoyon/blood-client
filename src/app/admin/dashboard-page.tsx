import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { donationService } from "@/services";
import { UseDonationRequest } from "@/types";

export default function AdminDashboard() {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  
  const [requests, setRequests] = useState<UseDonationRequest[]>([]);
  const [filterStatus, setFilterStatus] = useState<string | undefined>(undefined);
  
  useEffect(() => {
    fetchRequests();
  }, [pathname]);

  const fetchRequests = async () => {
    try {
      const params: any = {};
      if (filterStatus) params.status = filterStatus;
      const response = await donationService.getAllDonationRequests(params);
      setRequests(response.data.requests);
    } catch (err) {
      console.error("Failed to fetch requests:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="bg-[var(--deep-green)] h-screen w-64 flex-shrink-0 border-r border-border/50">
        <div className="p-6 pt-8">
          <h2 className="text-xl font-bold text-white mb-4">VitalDrop</h2>
          <p className="text-[var(--muted-gray)] text-sm mb-6">
            Welcome, Admin
          </p>
          
          <nav>
            <ul className="space-y-2">
              <li>
                <Button 
                  asChild 
                  href="/admin/dashboard"
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-white bg-opacity-20 hover:bg-opacity-40 transition-colors"
                  )}
                >
                  Dashboard
                </Button>
              </li>
              <li>
                <Button 
                  asChild 
                  href="/admin/users"
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-white bg-opacity-20 hover:bg-opacity-40 transition-colors"
                  )}
                >
                  Users
                </Button>
              </li>
              <li>
                <Button 
                  asChild 
                  href="/admin/requests"
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-white bg-opacity-20 hover:bg-opacity-40 transition-colors"
                  )}
                >
                  Donation Requests
                </Button>
              </li>
              <li>
                <Button 
                  asChild 
                  href="/admin/funding"
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-white bg-opacity-20 hover:bg-opacity-40 transition-colors"
                  )}
                >
                  Funding
                </Button>
              </li>
              <li>
                <Button 
                  asChild 
                  href="/auth/logout"
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-white bg-opacity-20 hover:bg-opacity-40 transition-colors"
                  )}
                >
                  Logout
                </Button>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {isLoading ? (
          <div className="min-h-[400px] flex items-center justify-center">
            <span className="text-[var(--muted-gray)]">Loading...</span>
          </div>
        ) : user?.role !== "admin" ? (
          <div className="p-6 text-[var(--blood-red)]">
            <p>Access denied. Admin privileges required.</p>
          </div>
        ) : (
          <div className="max-w-[1400px] mx-auto">
            <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">Admin Dashboard</h1>
            
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Card>
                <div className="p-4">
                  <div className="text-[var(--muted-gray)] text-sm mb-1">Total Requests</div>
                  <div className="text-2xl font-bold text-[var(--deep-green)]">{requests.length}</div>
                </div>
              </Card>
              <Card>
                <div className="p-4">
                  <div className="text-[var(--muted-gray)] text-sm mb-1">Pending</div>
                  <div className="text-2xl font-bold text-[var(--emerald-green)]">{requests.filter(r => r.status === "pending").length}</div>
                </div>
              </Card>
              <Card>
                <div className="p-4">
                  <div className="text-[var(--muted-gray)] text-sm mb-1">In Progress</div>
                  <div className="text-2xl font-bold text-[var(--emerald-green)]">{requests.filter(r => r.status === "inProgress").length}</div>
                </div>
              </Card>
              <Card>
                <div className="p-4">
                  <div className="text-[var(--muted-gray)] text-sm mb-1">Completed</div>
                  <div className="text-2xl font-bold text-[var(--emerald-green)]">{requests.filter(r => r.status === "done").length}</div>
                </div>
              </Card>
            </div>

            {/* All Donation Requests Table */}
            <div className="mt-6 bg-[var(--card)] rounded-2xl p-6 shadow-card">
              <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">All Donation Requests</h2>
              
              <div className="overflow-x-auto">
                <table className="w-full rounded-md border-border">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left text-sm font-medium text-[var(--primary-text)]">Title</th>
                      <th className="text-left text-sm font-medium text-[var(--primary-text)]">Blood Group</th>
                      <th className="text-left text-sm font-medium text-[var(--primary-text)]">District</th>
                      <th className="text-left text-sm font-medium text-[var(--primary-text)]">Status</th>
                      <th className="text-left text-sm font-medium text-[var(--primary-text)]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map((req) => (
                      <tr key={req.id} className="border-b border-border/50 hover:bg-[var(--emerald-green)]/10">
                        <td className="text-sm font-medium text-[var(--primary-text)]">{req.title}</td>
                        <td className="text-sm text-[var(--emerald-green)]">{req.bloodGroup}</td>
                        <td className="text-sm text-[var(--primary-text)]">{req.district}</td>
                        <td>
                          <span 
                            className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${req.status === "pending" ? "bg-[var(--emerald-green)]/20 text-[var(--emerald-green)]" : req.status === "inProgress" ? "bg-[var(--emerald-green)]/20 text-[var(--emerald-green)]" : "bg-[var(--blood-red)]/20 text-[var(--blood-red)]"}`}>
                            {req.status}
                          </span>
                        </td>
                        <td className="text-sm">
                          {/* Admin can manage all requests */}
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => console.log("View details:", req.id)}
                          >
                            Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Filter by status */}
            <div className="mt-4">
              <div className="flex gap-2 mb-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setFilterStatus(undefined)}
                  >All</Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setFilterStatus("pending")}
                  >Pending {requests.filter(r => r.status === "pending").length}</Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setFilterStatus("inProgress")}
                  >In Progress {requests.filter(r => r.status === "inProgress").length}</Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setFilterStatus("done")}
                  >Done {requests.filter(r => r.status === "done").length}</Button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}