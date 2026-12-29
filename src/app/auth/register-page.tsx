import { useState } from "react";
import { useForm } from "react-hook-form";
import { RegisterFormValues } from "@/types";
import { authService } from "@/services";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { BANGLADESH_DISTRICTS } from "@/constants";

export default function RegisterPage() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>();

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    try {
      await authService.register(data);
      window.location.href = "/donor/dashboard";
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const onBloodGroupChange = (value: string) => {
    // Update upazila options based on selected district
    setTimeout(() => {
      // This would dynamically update upazila based on district
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--deep-green)] via-[var(--emerald-green)] to-[var(--deep-green)] flex items-center justify-center px-6 pt-20">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 max-w-xs">
        <h2 className="text-2xl font-bold text-[var(--deep-green)] mb-6 text-center">
          Create Account
        </h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Full Name */}
          <div>
            <Input
              placeholder="Full Name"
              {...register("fullName", { required: "Full name is required" })}
              className={errors.fullName && "border-[var(--blood-red)]"}
            />
            {errors.fullName && (
              <p className="text-sm text-[var(--blood-red)] mt-1">{errors.fullName.message}</p>
            )}
          </div>
          
          {/* Email */}
          <div>
            <Input
              placeholder="Enter your email"
              {...register("email", { required: "Email is required", pattern: [/^\S+@\S+$/] })}
              className={errors.email && "border-[var(--blood-red)]"}
            />
            {errors.email && (
              <p className="text-sm text-[var(--blood-red)] mt-1">{errors.email.message}</p>
            )}
          </div>
          
          {/* Avatar Upload */}
          <div>
            <Input
              placeholder="Avatar URL (optional)"
              type="text"
              {...register("avatarUrl")}
              className="bg-[var(--card)]"
            />
            <p className="text-xs text-[var(--muted-gray)] mt-1">Supported: imgbb, local images</p>
          </div>
          
          {/* Blood Group */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Blood Group
            </label>
            <select 
              {...register("bloodGroup", { required: "Blood group is required" })}
              className="w-full rounded-md border border-border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0"
              onChange={onBloodGroupChange}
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
            {errors.bloodGroup && (
              <p className="text-sm text-[var(--blood-red)] mt-1">{errors.bloodGroup.message}</p>
            )}
          </div>
          
          {/* District */}
          <div>
            <label className="block text-sm font-medium mb-2">
              District
            </label>
            <select 
              {...register("district", { required: "District is required" })}
              className="w-full rounded-md border border-border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0"
            >
              <option value="">Select district</option>
              {BANGLADESH_DISTRICTS.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
            {errors.district && (
              <p className="text-sm text-[var(--blood-red)] mt-1">{errors.district.message}</p>
            )}
          </div>
          
          {/* Upazila */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Upazila
            </label>
            <select 
              {...register("upazila", { required: "Upazila is required" })}
              className="w-full rounded-md border border-border px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0"
            >
              <option value="">Select upazila</option>
            </select>
            {errors.upazila && (
              <p className="text-sm text-[var(--blood-red)] mt-1">{errors.upazila.message}</p>
            )}
          </div>
          
          {/* Password */}
          <div>
            <Input
              type="password"
              placeholder="Create password"
              {...register("password", { required: "Password is required", minLength: 6 })}
              className={errors.password && "border-[var(--blood-red)]"}
            />
            {errors.password && (
              <p className="text-sm text-[var(--blood-red)] mt-1">{errors.password.message}</p>
            )}
          </div>
          
          {/* Confirm Password */}
          <div>
            <Input
              type="password"
              placeholder="Confirm password"
              {...register("confirmPassword", { 
                required: "Confirm password is required",
                validate: {
                  confirmPassword: (value: string) => value === (document.getElementById("password-field") as HTMLInputElement)?.value || "Passwords do not match"
                }
              })}
              className={errors.confirmPassword && "border-[var(--blood-red)]"}
            />
            {errors.confirmPassword && (
              <p className="text-sm text-[var(--blood-red)] mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>
          
          {/* Submit Button */}
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Creating account..." : "Create Account"}
          </Button>
        </form>
        
        {/* Already have account link */}
        <p className="mt-6 text-center text-sm text-[var(--muted-gray)]">
          Already have an account? <a href="/auth/login" className="underline text-[var(--emerald-green)] font-medium">Sign in</a>
        </p>
      </div>
    </div>
  );
}