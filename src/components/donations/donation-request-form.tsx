"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { ErrorState } from "@/components/ui/form-controls";
import { donationService } from "@/services";
import { notify } from "@/lib/toast";
import {
  BANGLADESH_DISTRICTS,
  BLOOD_GROUPS,
  getUpazilasForDistrict,
  normalizeDistrict,
} from "@/constants";
import type { CreateDonationRequestFormValues, DonationRequest } from "@/types";

interface DonationRequestFormProps {
  initial?: DonationRequest;
  mode: "create" | "edit";
}

export function DonationRequestForm({ initial, mode }: DonationRequestFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CreateDonationRequestFormValues>({
    defaultValues: {
      title: initial?.title || "",
      description: initial?.description || "",
      bloodGroup: initial?.bloodGroup || "",
      unitsNeeded: initial?.unitsNeeded || 1,
      district: initial?.district || "",
      upazila: initial?.upazila || "",
    },
  });

  const district = watch("district");
  const upazilas = getUpazilasForDistrict(district);

  useEffect(() => {
    if (initial?.district) {
      setValue("district", normalizeDistrict(initial.district));
      if (!getUpazilasForDistrict(initial.district).includes(initial.upazila)) {
        setValue("upazila", "");
      }
    }
  }, [initial, setValue]);

  const onSubmit = async (data: CreateDonationRequestFormValues) => {
    setError(null);
    setIsSubmitting(true);
    try {
      if (mode === "edit" && initial) {
        const response = await donationService.updateDonationRequest(initial.id, data);
        notify.success("Donation request updated successfully!");
        router.push(`/donation-requests/${response.data.request.id || initial.id}`);
      } else {
        const response = await donationService.createDonationRequest(data);
        notify.success("Donation request created successfully!");
        router.push(`/donation-requests/${response.data.request.id}`);
      }
      router.refresh();
    } catch (err: any) {
      notify.error(err, "Failed to save donation request.");
      setError(err.response?.data?.message || "Failed to save donation request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {error && <ErrorState message={error} />}

      <Input
        label="Request Title"
        placeholder="e.g. Urgent O+ blood needed for surgery"
        error={errors.title?.message}
        {...register("title", {
          required: "Title is required",
          minLength: { value: 3, message: "Title must be at least 3 characters" },
        })}
      />

      <Textarea
        label="Description"
        placeholder="Provide details about the patient, hospital, or urgency"
        error={errors.description?.message}
        {...register("description")}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

        <Input
          label="Units Needed"
          type="number"
          min={1}
          max={50}
          error={errors.unitsNeeded?.message}
          {...register("unitsNeeded", {
            required: "Units needed is required",
            valueAsNumber: true,
            min: { value: 1, message: "At least 1 unit is required" },
          })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="District"
          error={errors.district?.message}
          {...register("district", {
            required: "District is required",
            onChange: () => setValue("upazila", ""),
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
          error={errors.upazila?.message}
          {...register("upazila", { required: "Upazila is required" })}
        >
          <option value="">Select upazila</option>
          {upazilas.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </Select>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <Button type="submit" variant="danger" disabled={isSubmitting}>
          {isSubmitting
            ? "Saving..."
            : mode === "create"
            ? "Create Donation Request"
            : "Save Changes"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
