import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

/**
 * Shape the NestJS / platform API returns for validation and business errors.
 * RTK Query exposes the response body as `error.data` (not `error.response.data`).
 */
interface ApiErrorBody {
  message?: string | string[];
  error?: string;
  statusCode?: number;
}

interface RtkError {
  status?: number;
  data?: ApiErrorBody;
}

// ─── Core helpers ─────────────────────────────────────────────────────────────

/**
 * Extract the HTTP status code from an RTK Query error or any thrown value.
 */
export const getErrorStatus = (err: unknown): number | undefined => {
  const e = err as RtkError | undefined;
  return typeof e?.status === "number" ? e.status : undefined;
};

/**
 * Extract a human-readable message from an RTK Query error.
 *
 * Priority (mirrors school-web-app handleRegistrationError pattern):
 *   1. `error.data.message` array — single → show directly, multiple → bullet-join
 *   2. `error.data.message` string
 *   3. `error.data.error` string
 *   4. fallback string
 */
export const getErrorMessage = (
  err: unknown,
  fallback = "Something went wrong. Please try again.",
): string => {
  const e = err as RtkError | undefined;
  const data = e?.data;

  if (data?.message) {
    if (Array.isArray(data.message) && data.message.length > 0) {
      return data.message.length === 1
        ? data.message[0]
        : data.message.map((msg: string) => `• ${msg}`).join("\n");
    }
    if (typeof data.message === "string") {
      return data.message;
    }
  }

  if (typeof data?.error === "string") {
    return data.error;
  }

  return fallback;
};

// ─── Toast helper ─────────────────────────────────────────────────────────────

/**
 * Show a toast for a caught RTK Query error.
 * Mirrors school-web-app's catch pattern.
 */
export const toastError = (
  err: unknown,
  options: {
    fallback?: string;
    overrides?: Record<number, string>;
    silent?: number[];
  } = {},
): boolean => {
  const { fallback, overrides = {}, silent = [] } = options;
  const status = getErrorStatus(err);

  if (status !== undefined && silent.includes(status)) {
    return false;
  }

  if (status !== undefined && overrides[status]) {
    toast.error(overrides[status]);
    return true;
  }

  toast.error(getErrorMessage(err, fallback));
  return true;
};
