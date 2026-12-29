const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

// Add request interceptor for auth headers
api.interceptors.request.use((config) => {
  // Token will be handled by cookies/auth session
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Auth APIs
export const authService = {
  register: (data: { fullName: string; email: string; password: string; confirmPassword: string }) => 
    api.post("/api/auth/register", data),
  login: (data: { email: string; password: string }) => 
    api.post("/api/auth/login", data),
  logout: () => api.post("/api/auth/logout"),
  getCurrentUser: () => api.get("/api/auth/me"),
};

// Donation Request APIs
export const donationService = {
  getAllDonationRequests: (params?: { status?: string; bloodGroup?: string; district?: string }) => 
    api.get("/api/donation-requests", { params }),
  getDonationRequest: (id: string) => api.get(`/api/donation-requests/${id}`),
  createDonationRequest: (data: CreateDonationRequestFormValues) => 
    api.post("/api/donation-requests", data),
  updateDonationRequest: (id: string, data: Partial<CreateDonationRequestFormValues>) => 
    api.patch(`/api/donation-requests/${id}`, data),
  deleteDonationRequest: (id: string) => 
    api.delete(`/api/donation-requests/${id}`),
};

// Donor APIs
export const donorService = {
  getDonorById: (id: string) => api.get(`/api/donors/${id}`),
  searchDonors: (params?: SearchDonorsFormValues) => 
    api.get("/api/donors/search", { params }),
};

// Payment APIs
export const paymentService = {
  createCheckoutSession: (amount: number, metadata: Record<string, string>) => 
    api.post("/api/payments/checkout", { amount, metadata }),
  verifyPayment: (paymentId: string) => api.get(`/api/payments/verify/${paymentId}`),
  getPaymentHistory: () => api.get("/api/payments/history"),
};

// Funding APIs
export const fundingService = {
  getFundingRecords: () => api.get("/api/funding"),
  createFundingRecord: (data: { title: string; description: string; amount: number }) => 
    api.post("/api/funding", data),
};

// Chatbot APIs
export const chatbotService = {
  sendMessage: (content: string) => 
    api.post("/api/chatbot/message", { content }),
  getChatHistory: () => api.get("/api/chatbot/history"),
};

export default api;