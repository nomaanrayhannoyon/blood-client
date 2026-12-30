import { toast } from "sonner";

const DEFAULT_DURATION = 3500;
const ERROR_DURATION = 4500;

// Extract a safe, user-friendly message from axios/API errors.
// Never expose stack traces, raw exception internals, or secrets.
export function getErrorMessage(err: any, fallback = "Something went wrong. Please try again."): string {
  const apiMessage = err?.response?.data?.message;
  if (typeof apiMessage === "string" && apiMessage.trim()) {
    const clean = apiMessage.trim();
    if (!/internal server error|stack trace|ECONNREFUSED|at \w+ \(/i.test(clean)) {
      return clean.slice(0, 180);
    }
  }
  if (err?.code === "ERR_NETWORK" || err?.request && !err?.response) {
    return "Network error. Please check your connection and try again.";
  }
  if (typeof err?.message === "string" && /network|timeout|failed to fetch/i.test(err.message)) {
    return "Network error. Please check your connection and try again.";
  }
  return fallback;
}

export const notify = {
  success(message: string, id?: string) {
    return toast.success(message, { id, duration: DEFAULT_DURATION });
  },
  error(err: unknown, fallback?: string, id?: string) {
    return toast.error(getErrorMessage(err, fallback), { id, duration: ERROR_DURATION });
  },
  info(message: string, id?: string) {
    return toast.info(message, { id, duration: DEFAULT_DURATION });
  },
  loading(message: string, id?: string) {
    return toast.loading(message, { id });
  },
  dismiss(id?: string) {
    toast.dismiss(id);
  },
};
