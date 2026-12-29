import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormValues } from "@/types";
import { authService } from "@/services";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>();

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
      await authService.login(data);
      // Redirect to dashboard after login
      window.location.href = "/donor/dashboard";
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--deep-green)] via-[var(--emerald-green)] to-[var(--deep-green)] flex items-center justify-center px-6 pt-20">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 max-w-xs">
        <h2 className="text-2xl font-bold text-[var(--deep-green)] mb-6 text-center">
          Welcome Back
        </h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email Field */}
          <div>
            <Input
              placeholder="Enter your email"
              {...register("email", { required: "Email is required" })}
              className={errors.email && "border-[var(--blood-red)]"}
            />
            {errors.email && (
              <p className="text-sm text-[var(--blood-red)] mt-1">{errors.email.message}</p>
            )}
          </div>
          
          {/* Password Field */}
          <div>
            <Input
              type="password"
              placeholder="Enter your password"
              {...register("password", { required: "Password is required" })}
              className={errors.password && "border-[var(--blood-red)]"}
            />
            {errors.password && (
              <p className="text-sm text-[var(--blood-red)] mt-1">{errors.password.message}</p>
            )}
          </div>
          
          {/* Remember Me and Forgot Password */}
          <div className="flex items-center justify-between text-sm text-[var(--muted-gray)]">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4 rounded border" />
              Remember me
            </label>
            <a href="#" className="underline hover:text-[var(--blood-red)]">
              Forgot password?
            </a>
          </div>
          
          {/* Submit Button */}
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
        
        {/* Divider */}
        <div className="mt-6 flex items-center gap-2 text-sm text-[var(--muted-gray)]">
          <span className="flex-1 h-[1px] bg-border"></span>
          <span>Or continue with</span>
          <span className="flex-1 h-[1px] bg-border"></span>
        </div>
        
        {/* Register Link */}
        <p className="mt-6 text-center text-sm text-[var(--muted-gray)]">
          Don't have an account? <a href="/auth/register" className="underline text-[var(--emer-green)] font-medium">Register</a>
        </p>
      </div>
    </div>
  );
}