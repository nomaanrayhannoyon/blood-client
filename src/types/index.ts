export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bloodGroup?: string;
  district?: string;
  upazila?: string;
  role: "admin" | "donor" | "volunteer";
  isBlocked: boolean;
  createdAt: Date;
}

export interface DonationRequest {
  id: string;
  title: string;
  description: string;
  bloodGroup: string;
  unitsNeeded: number;
  location: string;
  district: string;
  upazila: string;
  status: "pending" | "inProgress" | "done" | "canceled";
  donorId?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Donor {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bloodGroup?: string;
  district?: string;
  upazila?: string;
  totalDonations: number;
  lastDonationDate?: Date;
}

export interface PaymentRecord {
  id: string;
  userId: string;
  amount: number;
  stripePaymentId: string;
  status: "pending" | "succeeded" | "failed";
  createdAt: Date;
}

export interface FundingRecord {
  id: string;
  title: string;
  description: string;
  amount: number;
  donorId?: string;
  createdAt: Date;
}

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface RegisterFormValues {
  fullName: string;
  email: string;
  avatarUrl?: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  password: string;
  confirmPassword: string;
}

export interface CreateDonationRequestFormValues {
  title: string;
  description: string;
  bloodGroup: string;
  unitsNeeded: number;
  district: string;
  upazila: string;
}

export interface SearchDonorsFormValues {
  bloodGroup?: string;
  district?: string;
  upazila?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: Date;
}

// Backward-compatible aliases used by existing page components
export type UseDonationRequest = DonationRequest;
export type UseDonor = Donor;
export type UseFundingRecord = FundingRecord;
export type UseUser = User;