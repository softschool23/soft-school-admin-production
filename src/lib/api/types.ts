// ─── Shared primitives ───────────────────────────────────────────────────────

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface LoginPayload {
  identifier: string;
  password: string;
  roleName: "admin" | "super_admin";
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface UserProfile {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  roleName: string;
}

// ─── Organisations ────────────────────────────────────────────────────────────

/** API snake_case payment status values */
export type ApiPaymentStatus = "paid" | "unpaid" | "due_soon" | "overdue" | "not_configured";

/** API org type values */
export type ApiOrgType = "k12" | "college";

/**
 * Runtime-safe org type constants.
 * Use these instead of bare string literals so a rename is a one-line change.
 *
 * @example
 *   OrgType.K12      // "k12"
 *   OrgType.COLLEGE  // "college"
 */
export const OrgType = {
  K12: "k12",
  COLLEGE: "college",
} as const satisfies Record<string, ApiOrgType>;

/** Human-readable label for an org type. */
export const ORG_TYPE_LABEL: Record<ApiOrgType, string> = {
  k12: "K-12",
  college: "College",
};

export interface PaymentWindowSummary {
  _id: string;
  period: string;
  startsAt: string;
  dueAt: string;
  amount: number;
  status: "paid" | "unpaid";
  paidAt?: string;
}

export interface OrgItem {
  _id: string;
  name: string;
  shortName: string;
  email: string;
  phone: string;
  state?: string;
  country?: string;
  /** Derived/normalised by the portal list endpoint */
  orgType: ApiOrgType;
  isActive: boolean;
  paymentStatus: ApiPaymentStatus;
  paymentWindow: PaymentWindowSummary | null;
  createdAt: string;
  updatedAt: string;
}

export interface OrgListParams {
  page?: number;
  limit?: number;
  search?: string;
  orgType?: ApiOrgType;
  status?: "active" | "inactive";
  paymentStatus?: ApiPaymentStatus;
}

// ─── Overview ─────────────────────────────────────────────────────────────────

export interface PortfolioCount {
  total: number;
  active: number;
  inactive: number;
}

export interface PaymentHealthCount {
  paid: number;
  unpaid: number;
  due_soon: number;
  overdue: number;
  not_configured: number;
}

export interface OverviewResponse {
  totalOrganisations: number;
  portfolio: {
    k12: PortfolioCount;
    college: PortfolioCount;
  };
  paymentHealth: PaymentHealthCount;
  attention: OrgItem[];
}

// ─── Payment windows ──────────────────────────────────────────────────────────

export interface PaymentWindow {
  _id: string;
  organisationId: string;
  period: string;
  startsAt: string;
  dueAt: string;
  amount: number;
  currency: string;
  status: "paid" | "unpaid";
  paidAt?: string;
  createdBy?: string;
  updatedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePaymentWindowPayload {
  period: string;
  startsAt: string;
  dueAt: string;
  amount: number;
  status: "paid" | "unpaid";
}

export interface PaymentWindowListResponse extends PaginatedResponse<PaymentWindow> {
  paymentStatus: ApiPaymentStatus;
  currentWindow: PaymentWindow | null;
}

// ─── Population statistics (academics service) ───────────────────────────────

export interface StudentCounts {
  total: number;
  active: number;
  inactive: number;
  male: number;
  female: number;
  unknownGender: number;
}

export interface StaffCounts {
  total: number;
  active: number;
  inactive: number;
}

export interface PopulationTotals {
  students: StudentCounts;
  staff: StaffCounts;
}

export interface OrgPopulation {
  organisationId: string;
  students: StudentCounts;
  staff: StaffCounts;
}

export interface PortfolioResponse {
  organisationType: ApiOrgType;
  totals: PopulationTotals;
  organisations: OrgPopulation[];
}

export interface PortfolioParams {
  organisationType: ApiOrgType;
  /** Up to 100 comma-separated MongoDB IDs */
  organisationIds?: string;
}

// ─── Plans ────────────────────────────────────────────────────────────────────

export interface Plan {
  _id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Academic session & term ──────────────────────────────────────────────────

export interface AcademicSession {
  _id: string;
  name: string;
  organisationId: string;
}

export interface AcademicTerm {
  _id: string;
  name: string;
  organisationId: string;
}

export interface SessionControlCurrent {
  organisationId: string;
  currentSessionId: string;
  currentTermId: string;
  currentSession?: AcademicSession;
  currentTerm?: AcademicTerm;
}
