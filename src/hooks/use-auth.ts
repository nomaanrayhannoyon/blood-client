"use client";

import { useState, useEffect, useCallback } from "react";
import { authService } from "@/services";
import { notify } from "@/lib/toast";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bloodGroup?: string;
  district?: string;
  upazila?: string;
  role: "admin" | "donor" | "volunteer";
  isBlocked: boolean;
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadUser = useCallback(async () => {
    if (user !== null) {
      // User already set (e.g., from login), just hide loading
      setIsLoading(false);
      return;
    }
    try {
      const response = await authService.getCurrentUser();
      setUser(response.data.user || null);
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const login = async (email: string, password: string) => {
    const response = await authService.login({ email, password });
    const loggedInUser = response.data.user as AuthUser;
    setUser(loggedInUser);
    return loggedInUser;
  };

  const register = async (data: {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    bloodGroup?: string;
    district?: string;
    upazila?: string;
    avatar?: string;
  }) => {
    const response = await authService.register(data);
    const registeredUser = response.data.user as AuthUser;
    setUser(registeredUser);
    return registeredUser;
  };

  const logout = async () => {
    try {
      await authService.logout();
      // No toast here - toast is handled by caller
    } catch (err: any) {
      // No toast here - toast is handled by caller
    } finally {
      setUser(null);
    }
  };

  const hasRole = (...roles: AuthUser["role"][]) =>
    Boolean(user && roles.includes(user.role) && !user.isBlocked);

  return {
    user,
    isLoading,
    isAuthenticated: Boolean(user && !user.isBlocked),
    hasRole,
    login,
    register,
    logout,
    refreshUser: loadUser,
    setUser,
  };
}

// Backward-compatible type alias for existing page components
export type User = AuthUser;