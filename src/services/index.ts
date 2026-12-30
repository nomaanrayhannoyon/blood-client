import axios from "axios";
import type {
  CreateDonationRequestFormValues,
  SearchDonorsFormValues,
} from "@/types";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Auth APIs
export const authService = {
  register: (data: {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    bloodGroup?: string;
    district?: string;
    upazila?: string;
    avatar?: string;
  }) => api.post("/api/auth/register", data),
  login: (data: { email: string; password: string }) =>
    api.post("/api/auth/login", data),
  logout: () => api.post("/api/auth/logout"),
  getCurrentUser: () => api.get("/api/auth/me"),
};

// Donation Request APIs
export const donationService = {
  getAllDonationRequests: (params?: {
    status?: string;
    bloodGroup?: string;
    district?: string;
    upazila?: string;
    createdBy?: string;
    mine?: boolean;
    page?: number;
    limit?: number;
  }) => api.get("/api/donation-requests", { params }),
  getDonationRequest: (id: string) => api.get(`/api/donation-requests/${id}`),
  createDonationRequest: (data: CreateDonationRequestFormValues) =>
    api.post("/api/donation-requests", data),
  updateDonationRequest: (
    id: string,
    data: Partial<CreateDonationRequestFormValues> & { status?: string }
  ) => api.patch(`/api/donation-requests/${id}`, data),
  deleteDonationRequest: (id: string) =>
    api.delete(`/api/donation-requests/${id}`),
};

// User APIs
export const userService = {
  getAllUsers: (params?: { page?: number; limit?: number; role?: string }) =>
    api.get("/api/users", { params }),
  getUserById: (id: string) => api.get(`/api/users/${id}`),
  updateUserBlockStatus: (id: string, isBlocked: boolean) =>
    api.patch(`/api/users/${id}/block`, { isBlocked }),
  updateUserRole: (id: string, role: string) =>
    api.patch(`/api/users/${id}/role`, { role }),
  updateProfile: (data: {
    name?: string;
    bloodGroup?: string;
    district?: string;
    upazila?: string;
    avatar?: string;
  }) => api.patch("/api/users/profile", data),
};

// Donor APIs
export const donorService = {
  getDonorById: (id: string) => api.get(`/api/donors/${id}`),
  searchDonors: (params?: SearchDonorsFormValues & { page?: number; limit?: number }) =>
    api.get("/api/donors/search", { params }),
};

// Payment APIs (Stripe only)
export const paymentService = {
  createCheckoutSession: (
    amount: number,
    metadata: Record<string, string> = {}
  ) => api.post("/api/payments/checkout", { amount, metadata }),
  verifyPayment: (sessionId: string) =>
    api.get(`/api/payments/verify/${sessionId}`),
  getPaymentHistory: () => api.get("/api/payments/history"),
};

// Funding APIs
export const fundingService = {
  getFundingRecords: () => api.get("/api/funding"),
  createFundingRecord: (data: {
    title: string;
    description?: string;
    amount: number;
  }) => api.post("/api/funding", data),
};

// Statistics APIs
export const statisticsService = {
  getStatistics: () => api.get("/api/statistics"),
};

// Chatbot APIs
export const chatbotService = {
  sendMessage: (content: string) =>
    api.post("/api/chatbot/message", { content }),
  getChatHistory: () => api.get("/api/chatbot/history"),
};

// Avatar upload (ImageBB)
export const uploadService = {
  uploadAvatar: (image: string) => api.post("/api/uploads/avatar", { image }),
};

export default api;
