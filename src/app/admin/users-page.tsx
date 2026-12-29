import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { userService } from "@/services";

export default function AdminUsersPage() {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  
  const [users, setUsers] = useState<any[]>([]);
  const [isBlocking, setIsBlocking] = useState<string | null>(null);
  const [blockStatus, setBlockStatus] = useState(false);
  
  useEffect(() => {
    fetchUsers();
  }, [pathname]);

  const fetchUsers = async () => {
    try {
      const response = await userService.getAllUsers();
      setUsers(response.data.users);
    } catch (err) {
      console.error("Failed to fetch users:", err);
    }
  };

  const handleBlockToggle = async (userId: string) => {
    try {
      setIsBlocking(userId);
      const response = await userService.updateUserBlockStatus(userId, !blockStatus);
      setUsers(users.map((u: any) => u._id === userId ? response.data.user : u));
      setBlockStatus(!blockStatus);
    } catch (err: any) {
      console.error("Failed to update user block status:", err);
    } finally {
      setIsBlocking(null);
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
            <h1 className="text-3xl font-bold text-[var(--deep-green)] mb-6">User Management</h1>
            
            {/* Users Table */}
            <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card">
              <h2 className="text-xl font-bold text-[var(--deep-green)] mb-4">All Users</h2>
              
              {isLoading ? (
                <p className="text-[var(--muted-gray)]">Loading users...</p>
              ) : users.length === 0 ? (
                <p className="text-[var(--muted-gray)]">No users found.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full rounded-md border-border">
                    <thead>
                      <tr className="border-b border-border/50">
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Name</th>
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Email</th>
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Role</th>
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">District</th>
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Blocked</th>
                        <th className="text-left text-sm font-medium text-[var(--primary-text)]">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user: any) => (
                        <tr key={user.id} className="border-b border-border/50 hover:bg-[var(--emerald-green)]/10">
                          <td className="text-sm font-medium text-[var(--primary-text)]">{user.name}</td>
                          <td className="text-sm text-[var(--primary-text)]">{user.email}</td>
                          <td>
                            <span 
                              className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${user.role === "admin" ? "bg-red-100 text-red-800" : user.role === "donor" ? "bg-[var(--emerald-green)]/20 text-[var(--emerald-green)]" : "bg-[var(--deep-green)]/20 text-[var(--deep-green)]"}`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="text-sm text-[var(--primary-text)]">{user.district || "-"}</td>
                          <td>
                            <span 
                              className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${user.isBlocked ? "bg-[var(--blood-red)]/20 text-[var(--blood-red)]" : "bg-[var(--emerald-green)]/20 text-[var(--emerald-green)]"}`}>
                              {user.isBlocked ? "Blocked" : "Active"}
                            </span>
                          </td>
                          <td className="text-sm">
                            {user.isBlocked ? (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleBlockToggle(user.id)}
                                >Unblock
                              </Button>
                            ) : (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleBlockToggle(user.id)}
                                >Block
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Block User Modal */}
            {isBlocking && (
              <div className="mt-4 fixed inset-0 bg-black/50 backdrop-blur-zend z-50 flex items-center justify-center">
                <div className="bg-[var(--card)] rounded-2xl p-8 max-w-sm w-full">
                  <h3 className="text-xl font-bold text-[var(--deep-green)] mb-4">
                    Block User
                  </h3>
                  <p className="text-[var(--muted-gray)] mb-6">
                    Are you sure you want to block {isBlocking}?
                  </p>
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setBlockStatus(false)}
                      >Cancel
                    </Button>
                    <Button 
                      bg-[var(--blood-red)] 
                      text-white
                      size="sm"
                      onClick={() => handleBlockToggle(isBlocking!)}
                      >Block
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}