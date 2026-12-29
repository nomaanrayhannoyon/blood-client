import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { donationService } from "@/services";
import { UseDonationRequest } from "@/types";

export default function DonationRequestDetailPage() {
  const { id } = useParams();
  const [request, setRequest] = useState<UseDonationRequest | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { user, isBlocked } = useAuth();
  
  useEffect(() => {
    fetchRequest();
  }, [id]);

  const fetchRequest = async () => {
    setIsLoading(true);
    try {
      const response = await donationService.getDonationRequest(id!);
      setRequest(response.data.request);
    } catch (err: any) {
      console.error("Failed to fetch donation request:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!request) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-[var(--card)] rounded-2xl p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold text-[var(--deep-green)] mb-4">
            Donation Request Not Found
          </h2>
          <p className="text-[var(--muted-gray)]">
            The donation request you are looking for does not exist or has been canceled.
          </p>
          <Button 
            onClick={() => window.history.back()}
            className="mt-4 bg-[var(--emerald-green)] text-white px-6 py-3 rounded-md"
          >
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  // Check if user can manage this request
  const canManage = user?.role === "admin" || user?.role === "donor";
  const isOwnRequest = user?.id === request?.donorId;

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
          <div className="max-w-[1400px] mx-auto bg-[var(--card)] rounded-2xl p-6 shadow-card">
            <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">
              {request.title}
            </h1>
            
            {/* Donation Request Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-sm text-[var(--muted-gray)] mb-2">Blood Group</h3>
                <p className="text-3xl font-bold text-[var(--emerald-green)]">{request.bloodGroup}</p>
              </div>
              <div>
                <h3 className="text-sm text-[var(--muted-gray)] mb-2">Units Needed</h3>
                <p className="text-3xl font-bold">{request.unitsNeeded}</p>
              </div>
              <div>
                <h3 className="text-sm text-[var(--muted-gray)] mb-2">District</h3>
                <p className="text-[var(--primary-text)]">{request.district}</p>
              </div>
              <div>
                <h3 className="text-sm text-[var(--muted-gray)] mb-2">Upazila</h3>
                <p className="text-[var(--primary-text)]">{request.upazila}</p>
              </div>
              <div>
                <h3 className="text-sm text-[var(--muted-gray)] mb-2">Status</h3>
                <p className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${request.status === "pending" ? "bg-[var(--emerald-green)]/20 text-[var(--emerald-green)]" : request.status === "inProgress" ? "bg-[var(--emerald-green)]/20 text-[var(--emerald-green)]" : request.status === "done" ? "bg-[var(--emerald-green)]/20 text-[var(--emerald-green)]" : "bg-[var(--blood-red)]/20 text-[var(--blood-red)]"}`}>
                  {request.status}
                </p>
              </div>
              <div>
                <h3 className="text-sm text-[var(--muted-gray)] mb-2">Description</h3>
                <p className="text-[var(--primary-text)]">{request.description || "No description provided"}</p>
              </div>
            </div>

            {/* Status Management - for donors and admins */}
            {canManage && request.status !== "done" && request.status !== "canceled" && (
              <div className="mt-6 p-4 bg-[var(--emerald-green)]/10 rounded-md border border-[var(--emerald-green)]/20">
                <h3 className="text-sm text-[var(--emer-green)] mb-2">Manage Donation Status</h3>
                {user?.role === "donor" && isOwnRequest && (
                  <>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => console.log("Mark as in progress")}
                      >Mark as In Progress
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                        onClick={() => console.log("Mark as done")}
                      >Mark as Done
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                        onClick={() => console.log("Cancel request")}
                      >Cancel
                    </Button>
                  </>
                )}
                {user?.role === "admin" && (
                  <>
                    <Button 
                      variant="outline" 
                      size="sm"
                        onClick={() => console.log("Set to pending")}
                      >Set to Pending
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                        onClick={() => console.log("Set to in progress")}
                      >Set to In Progress
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                        onClick={() => console.log("Set to done")}
                      >Set to Done
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                        onClick={() => console.log("Set to canceled")}
                      >Set to Canceled
                    </Button>
                  </>
                )}
              </div>
            )}

            {/* Confirmation for donors */}
            {isOwnRequest && request.status === "pending" && (
              <div className="mt-6 p-4 bg-[var(--emerald-green)]/10 rounded-md border border-[var(--emerald-green)]/20">
                <h3 className="text-sm text-[var(--emerald-green)] mb-2">
                  Your request is pending. Donors can respond to your request.
                </h3>
                <p className="text-sm text-[var(--muted-gray)]">
                  Wait for a donor to confirm or cancel your request.
                </p>
              </div>
            )}

            {/* Donor-only: mark in-progress as done or canceled */}
            {!isOwnRequest && user?.role === "donor" && request.status === "inProgress" && (
              <div className="mt-6 p-4 bg-[var(--blood-red)]/10 rounded-md border border-[var(--blood-red)]/20">
                <h3 className="text-sm text-[var(--blood-red)] mb-2">
                  You can mark this as Done or Canceled
                </h3>
                <Button 
                  variant="outline" 
                  size="sm"
                  >Mark as Done
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  >Mark as Canceled
                </Button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}