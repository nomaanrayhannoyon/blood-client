"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { RegisterFormValues } from "@/types";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { AvatarUpload } from "@/components/ui/avatar-upload";
import { notify } from "@/lib/toast";
import {
  BANGLADESH_DISTRICTS,
  BLOOD_GROUPS,
  getUpazilasForDistrict,
} from "@/constants";

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const { register: registerUser } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormValues>({ mode: "onSubmit" });

  const selectedDistrict = watch("district");
  const avatarUrl = watch("avatarUrl");
  const upazilas = getUpazilasForDistrict(selectedDistrict);

  const onSubmit = async (data: RegisterFormValues) => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      await registerUser({
        fullName: data.fullName.trim(),
        email: data.email.trim(),
        password: data.password,
        confirmPassword: data.confirmPassword,
        bloodGroup: data.bloodGroup,
        district: data.district,
        upazila: data.upazila,
        avatar: data.avatarUrl?.trim() || undefined,
      });
      notify.success("Account created successfully! Please sign in.");
      router.push("/auth/login");
      router.refresh();
    } catch (err: any) {
      notify.error(err, "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[var(--deep-green)] via-[var(--emerald-green)] to-[var(--deep-green)] flex items-center justify-center px-6 py-12">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-2xl font-bold text-[var(--deep-green)] mb-2 text-center">
          Create Account
        </h1>
        <p className="text-sm text-[var(--muted-gray)] mb-6 text-center">
          Join VitalDrop as a blood donor today
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Input
            label="Full Name"
            placeholder="Full Name"
            autoComplete="name"
            error={errors.fullName?.message}
            {...register("fullName", {
              required: "Full name is required",
              minLength: { value: 2, message: "Name must be at least 2 characters" },
            })}
          />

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

          <Input
            label="Avatar URL (optional)"
            placeholder="https://..."
            error={errors.avatarUrl?.message}
            {...register("avatarUrl")}
          />
          <AvatarUpload
            value={avatarUrl || ""}
            onChange={(url) => setValue("avatarUrl", url, { shouldDirty: true })}
          />

          <Select
            label="Blood Group"
            error={errors.bloodGroup?.message}
            {...register("bloodGroup", { required: "Blood group is required" })}
          >
            <option value="">Select blood group</option>
            {BLOOD_GROUPS.map((group) => (
              <option key={group} value={group}>
                {group}
              </option>
            ))}
          </Select>

          <Select
            label="District"
            error={errors.district?.message}
            {...register("district", {
              required: "District is required",
              onChange: () =>
                setValue("upazila", "", { shouldDirty: true, shouldValidate: false }),
            })}
          >
            <option value="">Select district</option>
            {BANGLADESH_DISTRICTS.map((dist) => (
              <option key={dist} value={dist}>
                {dist}
              </option>
            ))}
          </Select>

          <Select
            label="Upazila"
            disabled={!selectedDistrict}
            error={errors.upazila?.message}
            {...register("upazila", { required: "Upazila is required" })}
          >
            <option value="">{selectedDistrict ? "Select upazila" : "Select a district first"}</option>
            {upazilas.map((upazila) => (
              <option key={upazila} value={upazila}>
                {upazila}
              </option>
            ))}
          </Select>

          <PasswordInput
            label="Password"
            placeholder="Create password"
            autoComplete="new-password"
            error={errors.password?.message}
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Password must be at least 6 characters" },
            })}
          />

          <PasswordInput
            label="Confirm Password"
            placeholder="Confirm password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword", {
              required: "Confirm password is required",
              validate: (value) =>
                value === getValues("password") || "Passwords do not match",
            })}
          />

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-[var(--muted-gray)]">
          Already have an account?{" "}
          <Link href="/auth/login" className="underline text-[var(--emerald-green)] font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
