import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { donationService } from "@/services";
import { UseDonationRequest } from "@/types";

export default function DonorDashboard() {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  
  const [requests, setRequests] = useState<UseDonationRequest[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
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

  const handleStatusChange = async (requestId: string, newStatus: string) => {
    try {
      await donationService.updateDonationRequest(requestId, { status: newStatus });
      fetchRequests();
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="bg-[var(--deep-green)] h-screen w-64 flex-shrink-0 border-r border-border/50">
        <div className="p-6 pt-8">
          <h2 className="text-xl font-bold text-white mb-4">VitalDrop</h2>
          <p className="text-[var(--muted-gray)] text-sm mb-6">
            Welcome, {user?.name}
          </p>
          
          <nav>
            <ul className="space-y-2">
              <li>
                <Button 
                  asChild 
                  href="/donor/dashboard"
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
                  href="/donor/requests"
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-white bg-opacity-20 hover:bg-opacity-40 transition-colors"
                  )}
                >
                  My Requests
                </Button>
              </li>
              <li>
                <Button 
                  asChild 
                  href="/donor/profile"
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-white bg-opacity-20 hover:bg-opacity-40 transition-colors"
                  )}
                >
                  Profile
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
        ) : user?.role !== "admin" && user?.role !== "donor" ? (
          <div className="p-6 text-[var(--blood-red)]">
            <p>Access denied. Insufficient permissions.</p>
          </div>
        ) : user?.role === "admin" ? (
          <div className="max-w-[1400px] mx-auto">
            <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">Admin Dashboard</h1>
            {/* Admin content would go here */}
            <p>Admin dashboard content</p>
          </div>
        ) : user?.role === "donor" ? (
          <div className="max-w-[1400px] mx-auto">
            <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">Donor Dashboard</h1>
            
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

            {/* Create Donation Request Form */}
            <div className="mt-6 bg-[var(--card)] rounded-2xl p-6 shadow-card">
              <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">Create Donation Request</h2>
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  setShowCreate(false);
                  router.push("/donor/requests");
                }}
              >
                <Button 
                  variant="secondary" 
                  size="sm"
                  onClick={() => setShowCreate(true)}
                >
                  + Create New Request
                </Button>
                {/* Create Request Modal */}
                {showCreate && (
                  <div className="mt-4 space-y-4">
                    <Input
                      placeholder="Title"
                      required
                      className="mb-2"
                    />
                    <Input
                      placeholder="Description"
                      type="textarea"
                      required
                      className="mb-2"
                    />
                    <select required className="mb-2">
                      <option value="">Select blood group</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                    </select>
                    <select required className="mb-4">
                      <option value="">Select district</option>
                      <option value="Dhaka">Dhaka</option>
                    </select>
                    <select required className="mb-4">
                      <option value="">Select upazila</option>
                    </select>
                    <Button type="submit" className="w-full">
                      Create Request
                    </Button>
                  </div>
                )}
              </form>
            </div>

            {/* My Donation Requests */}
            <div className="mt-6 bg-[var(--card)] rounded-2xl p-6 shadow-card">
              <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">My Donation Requests</h2>
              <div className="overflow-x-auto">
                <table className="w-full rounded-md border-border">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left text-sm font-medium text-[var(--primary-text)]">Title</th>
                      <th className="text-left text-sm font-medium text-[var(--primary-text)]">Blood Group</th>
                      <th className="text-left text-sm font-medium text-[var(--primary-text)]">Status</th>
                      <th className="text-left text-sm font-medium text-[var(--primary-text)]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map((req) => (
                      <tr key={req.id} className="border-b border-border/50 hover:bg-[var(--emerald-green)]/10">
                        <td className="text-sm font-medium text-[var(--primary-text)]">{req.title}</td>
                        <td className="text-sm text-[var(--emerald-green)]">{req.bloodGroup}</td>
                        <td>
                          <span 
                            className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${req.status === "pending" ? "bg-[var(--emerald-green)]/20 text-[var(--emerald-green)]" : req.status === "inProgress" ? "bg-[var(--emerald-green)]/20 text-[var(--emerald-green)]" : "bg-[var(--blood-red)]/20 text-[var(--blood-red)]"}`}>
                            {req.status}
                          </span>
                        </td>
                        <td className="text-sm">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleStatusChange(req.id, "done")}
                          >
                            Done
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleStatusChange(req.id, "canceled")}
                          >
                            Canceled
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}