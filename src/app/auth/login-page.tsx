"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LoginFormValues } from "@/types";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ErrorState } from "@/components/ui/form-controls";

const dashboardForRole = (role: string) => {
  if (role === "admin") return "/admin/dashboard";
  if (role === "volunteer") return "/volunteer/dashboard";
  return "/donor/dashboard";
};

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>();

  const onSubmit = async (data: LoginFormValues) => {
    setError(null);
    setIsLoading(true);
    try {
      const user = await login(data.email.trim(), data.password);
      const redirect = new URLSearchParams(window.location.search).get("redirect");
      router.push(redirect || dashboardForRole(user.role));
      router.refresh();
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[var(--deep-green)] via-[var(--emerald-green)] to-[var(--deep-green)] flex items-center justify-center px-6 py-12">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-2xl font-bold text-[var(--deep-green)] mb-2 text-center">
          Welcome Back
        </h1>
        <p className="text-sm text-[var(--muted-gray)] mb-6 text-center">
          Sign in to continue saving lives with VitalDrop
        </p>

        {error && (
          <div className="mb-4">
            <ErrorState message={error} />
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div>
            <Input
              type="email"
              label="Email"
              placeholder="Enter your email"
              autoComplete="email"
              error={errors.email?.message}
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
              })}
            />
          </div>

          <div>
            <Input
              type="password"
              label="Password"
              placeholder="Enter your password"
              autoComplete="current-password"
              error={errors.password?.message}
              {...register("password", { required: "Password is required" })}
            />
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-6 flex items-center gap-2 text-sm text-[var(--muted-gray)]">
          <span className="flex-1 h-[1px] bg-[var(--border)]" />
          <span>Or continue with</span>
          <span className="flex-1 h-[1px] bg-[var(--border)]" />
        </div>

        <p className="mt-6 text-center text-sm text-[var(--muted-gray)]">
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="underline text-[var(--emerald-green)] font-medium">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
