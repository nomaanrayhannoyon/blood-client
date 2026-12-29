import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { donorService } from "@/services";
import { BANGLADESH_DISTRICTS, BANGLADESH_UPAZILAS } from "@/constants";
import { UseDonor } from "@/types";

export default function SearchDonorsPage() {
  const [bloodGroup, setBloodGroup] = useState<string>("");
  const [district, setDistrict] = useState<string>("");
  const [upazila, setUpazila] = useState<string>("");
  const { user } = useAuth();
  const searchParams = useSearchParams();
  
  const [donors, setDonors] = useState<UseDonor[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Initialize filters from URL search params
  useEffect(() => {
    const params = Object.fromEntries(searchParams.entries());
    if (params.bloodGroup) setBloodGroup(params.bloodGroup as string);
    if (params.district) setDistrict(params.district as string);
    if (params.upazila) setUpazila(params.upazila as string);
  }, [searchParams]);

  const search = async () => {
    setIsLoading(true);
    try {
      const response = await donorService.searchDonors({ bloodGroup, district, upazila });
      setDonors(response.donors);
    } catch (err) {
      console.error("Failed to search donors:", err);
    } finally {
      setIsLoading(false);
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
            Search Donors
          </h1>
          
          {/* Search Form */}
          <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card mb-8">
            <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">Filter Donors</h2>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const url = new URL(window.location.href);
              url.searchParams.set("bloodGroup", bloodGroup);
              url.searchParams.set("district", district);
              url.searchParams.set("upazila", upazila);
              window.history.pushState({}, "", url);
              search();
            }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-[var(--muted-gray)] mb-1">
                    Blood Group
                  </label>
                  <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full rounded-md border border-border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0"
                  >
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
                </div>
                
                <div>
                  <label className="block text-sm text-[var(--muted-gray)] mb-1">
                    District
                  </label>
                  <select
                    value={district}
                    onChange={(e) => {
                      setDistrict(e.target.value);
                      // Reset upazila when district changes
                      setUpazila("");
                    }}
                    className="w-full rounded-md border border-border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0"
                  >
                    <option value="">Select district</option>
                    {BANGLADESH_DISTRICTS.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm text-[var(--muted-gray)] mb-1">
                    Upazila
                  </label>
                  <select
                    value={upazila}
                    onChange={(e) => setUpazila(e.target.value)}
                    className="w-full rounded-md border border-border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0"
                  >
                    <option value="">Select upazila</option>
                  </select>
                </div>
              </div>
              
              <div>
                <Button type="submit" className="w-full">
                  Search Donors
                </Button>
              </div>
            </form>
          </div>

          {/* Results */}
          {isLoading ? (
            <div className="mt-8 text-center">
              <span className="text-[var(--muted-gray)]">Searching...</span>
            </div>
          ) : donors.length === 0 ? (
            <div className="mt-8 text-center text-[var(--muted-gray)]">
              <p>No donors found matching your criteria.</p>
              <p className="mt-2">Try adjusting your search filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {donors.map((donor) => (
                <div 
                  key={donor.id}
                  className="bg-[var(--card)] rounded-xl p-4 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-2">
                    {donor.avatar ? (
                      <img
                        src={donor.avatar}
                        alt={donor.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <div
                        className="h-10 w-10 rounded-full bg-[var(--emerald-green)] flex items-center justify-center"
                      >
                        <span className="text-xl text-white">
                          {donor.name.substring(0, 1)}
                        </span>
                      </div>
                    )}
                    <div>
                      <h4 className="font-medium text-[var(--primary-text)]">{donor.name}</h4>
                      <p className="text-sm text-[var(--muted-gray)]">{donor.bloodGroup} blood group</p>
                    </div>
                  </div>
                  <p className="text-sm">
                    <span className="text-[var(--emerald-green)]">{donor.district}</span>
                    {donor.upazila && `, ${donor.upazila}`}
                  </p>
                  <p className="text-xs text-[var(--muted-gray)]">
                    Total donations: {donor.totalDonations}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}