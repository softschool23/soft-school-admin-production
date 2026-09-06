export type SchoolType = "K-12" | "College";
export type SchoolStatus = "Active" | "Inactive";
export type PaymentStatus = "Paid" | "Unpaid" | "Due soon" | "Overdue";

export interface PaymentRecord {
  id: string;
  period: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: PaymentStatus;
}

export interface PerHeadBilling {
  feePerStudent: number;
  softSchoolSharePercent: number;
  schoolSharePercent: number;
}

export interface StudentFeeTransaction {
  id: string;
  period: string;
  dueDate: string;
  activeStudents: number;
  studentsPaid: number;
}

export interface PerHeadMetrics {
  remainingStudents: number;
  paidPercent: number;
  remainingPercent: number;
  expectedRevenue: number;
  collectedRevenue: number;
  softSchoolExpected: number;
  schoolExpected: number;
  softSchoolCollected: number;
  schoolCollected: number;
}

export interface School {
  id: string;
  name: string;
  shortName: string;
  type: SchoolType;
  status: SchoolStatus;
  paymentStatus: PaymentStatus;
  location: string;
  email: string;
  phone: string;
  joinedAt: string;
  nextDueDate: string;
  students: { total: number; active: number; inactive: number; male: number; female: number };
  staff: { total: number; active: number; inactive: number };
  payments: PaymentRecord[];
  perHeadBilling: PerHeadBilling;
  studentFeeTransactions: StudentFeeTransaction[];
}

export const schools: School[] = [
  {
    id: "greenfield-academy",
    name: "Greenfield Academy",
    shortName: "GA",
    type: "K-12",
    status: "Active",
    paymentStatus: "Paid",
    location: "Lagos, Nigeria",
    email: "admin@greenfield.edu.ng",
    phone: "+234 802 456 1990",
    joinedAt: "2023-02-14",
    nextDueDate: "2026-10-01",
    students: { total: 1248, active: 1194, inactive: 54, male: 638, female: 610 },
    staff: { total: 96, active: 91, inactive: 5 },
    payments: [
      { id: "ga-1", period: "2026 Annual licence", amount: 2400000, dueDate: "2026-01-15", paidDate: "2026-01-09", status: "Paid" },
      { id: "ga-2", period: "2025 Annual licence", amount: 2100000, dueDate: "2025-01-15", paidDate: "2025-01-12", status: "Paid" },
    ],
    perHeadBilling: { feePerStudent: 75000, softSchoolSharePercent: 15, schoolSharePercent: 85 },
    studentFeeTransactions: [
      { id: "ga-fee-1", period: "2026 Term 2 school fees", dueDate: "2026-08-15", activeStudents: 1194, studentsPaid: 972 },
      { id: "ga-fee-2", period: "2026 Term 1 school fees", dueDate: "2026-04-12", activeStudents: 1180, studentsPaid: 1162 },
      { id: "ga-fee-3", period: "2025 Term 3 school fees", dueDate: "2025-12-10", activeStudents: 1165, studentsPaid: 1165 },
    ],
  },
  {
    id: "crown-polytechnic",
    name: "Crown Polytechnic",
    shortName: "CP",
    type: "College",
    status: "Active",
    paymentStatus: "Due soon",
    location: "Ibadan, Nigeria",
    email: "registry@crownpoly.edu.ng",
    phone: "+234 809 223 4187",
    joinedAt: "2024-06-08",
    nextDueDate: "2026-09-05",
    students: { total: 3876, active: 3540, inactive: 336, male: 2088, female: 1788 },
    staff: { total: 284, active: 266, inactive: 18 },
    payments: [
      { id: "cp-1", period: "2026 Q3 service", amount: 1850000, dueDate: "2026-09-05", status: "Due soon" },
      { id: "cp-2", period: "2026 Q2 service", amount: 1850000, dueDate: "2026-06-05", paidDate: "2026-06-03", status: "Paid" },
    ],
    perHeadBilling: { feePerStudent: 120000, softSchoolSharePercent: 12, schoolSharePercent: 88 },
    studentFeeTransactions: [
      { id: "cp-fee-1", period: "2026 Q3 tuition", dueDate: "2026-09-05", activeStudents: 3540, studentsPaid: 2210 },
      { id: "cp-fee-2", period: "2026 Q2 tuition", dueDate: "2026-06-05", activeStudents: 3488, studentsPaid: 3401 },
      { id: "cp-fee-3", period: "2026 Q1 tuition", dueDate: "2026-03-05", activeStudents: 3412, studentsPaid: 3360 },
    ],
  },
  {
    id: "bright-future-school",
    name: "Bright Future School",
    shortName: "BF",
    type: "K-12",
    status: "Active",
    paymentStatus: "Unpaid",
    location: "Abuja, Nigeria",
    email: "hello@brightfuture.sch.ng",
    phone: "+234 803 991 0244",
    joinedAt: "2024-11-21",
    nextDueDate: "2026-08-30",
    students: { total: 852, active: 808, inactive: 44, male: 421, female: 431 },
    staff: { total: 71, active: 66, inactive: 5 },
    payments: [
      { id: "bf-1", period: "2026 Term 2 service", amount: 780000, dueDate: "2026-08-30", status: "Unpaid" },
      { id: "bf-2", period: "2026 Term 1 service", amount: 780000, dueDate: "2026-04-15", paidDate: "2026-04-11", status: "Paid" },
    ],
    perHeadBilling: { feePerStudent: 55000, softSchoolSharePercent: 15, schoolSharePercent: 85 },
    studentFeeTransactions: [
      { id: "bf-fee-1", period: "2026 Term 2 school fees", dueDate: "2026-08-30", activeStudents: 808, studentsPaid: 486 },
      { id: "bf-fee-2", period: "2026 Term 1 school fees", dueDate: "2026-04-15", activeStudents: 792, studentsPaid: 771 },
    ],
  },
  {
    id: "northbridge-college",
    name: "Northbridge College",
    shortName: "NC",
    type: "College",
    status: "Inactive",
    paymentStatus: "Overdue",
    location: "Kano, Nigeria",
    email: "admin@northbridge.edu.ng",
    phone: "+234 701 804 5521",
    joinedAt: "2022-09-10",
    nextDueDate: "2026-08-12",
    students: { total: 2140, active: 0, inactive: 2140, male: 1260, female: 880 },
    staff: { total: 168, active: 0, inactive: 168 },
    payments: [
      { id: "nc-1", period: "2026 Q3 service", amount: 1450000, dueDate: "2026-08-12", status: "Overdue" },
      { id: "nc-2", period: "2026 Q2 service", amount: 1450000, dueDate: "2026-05-12", paidDate: "2026-05-20", status: "Paid" },
    ],
    perHeadBilling: { feePerStudent: 95000, softSchoolSharePercent: 10, schoolSharePercent: 90 },
    studentFeeTransactions: [
      { id: "nc-fee-1", period: "2026 Q3 tuition", dueDate: "2026-08-12", activeStudents: 0, studentsPaid: 0 },
      { id: "nc-fee-2", period: "2026 Q2 tuition", dueDate: "2026-05-12", activeStudents: 1984, studentsPaid: 1766 },
    ],
  },
  {
    id: "heritage-international",
    name: "Heritage International School",
    shortName: "HI",
    type: "K-12",
    status: "Inactive",
    paymentStatus: "Overdue",
    location: "Port Harcourt, Nigeria",
    email: "office@heritageintl.edu.ng",
    phone: "+234 806 444 7260",
    joinedAt: "2023-07-02",
    nextDueDate: "2026-08-18",
    students: { total: 615, active: 0, inactive: 615, male: 302, female: 313 },
    staff: { total: 52, active: 0, inactive: 52 },
    payments: [
      { id: "hi-1", period: "2026 Term 2 service", amount: 650000, dueDate: "2026-08-18", status: "Overdue" },
    ],
    perHeadBilling: { feePerStudent: 60000, softSchoolSharePercent: 15, schoolSharePercent: 85 },
    studentFeeTransactions: [
      { id: "hi-fee-1", period: "2026 Term 2 school fees", dueDate: "2026-08-18", activeStudents: 0, studentsPaid: 0 },
      { id: "hi-fee-2", period: "2026 Term 1 school fees", dueDate: "2026-04-20", activeStudents: 584, studentsPaid: 401 },
    ],
  },
  {
    id: "summit-university",
    name: "Summit University",
    shortName: "SU",
    type: "College",
    status: "Active",
    paymentStatus: "Paid",
    location: "Ilorin, Nigeria",
    email: "bursary@summit.edu.ng",
    phone: "+234 815 736 0920",
    joinedAt: "2025-01-18",
    nextDueDate: "2026-11-15",
    students: { total: 5420, active: 5112, inactive: 308, male: 2890, female: 2530 },
    staff: { total: 391, active: 374, inactive: 17 },
    payments: [
      { id: "su-1", period: "2026 Annual licence", amount: 4200000, dueDate: "2026-01-30", paidDate: "2026-01-25", status: "Paid" },
    ],
    perHeadBilling: { feePerStudent: 150000, softSchoolSharePercent: 12, schoolSharePercent: 88 },
    studentFeeTransactions: [
      { id: "su-fee-1", period: "2026 First semester tuition", dueDate: "2026-09-15", activeStudents: 5112, studentsPaid: 4288 },
      { id: "su-fee-2", period: "2025 Second semester tuition", dueDate: "2026-02-20", activeStudents: 4980, studentsPaid: 4894 },
    ],
  },
];

export const invitations = [
  { id: "inv-1", name: "Amina Bello", email: "amina@softschool.com", role: "Management", status: "Accepted", sentAt: "2026-08-24" },
  { id: "inv-2", name: "Daniel Eze", email: "daniel@softschool.com", role: "Finance", status: "Pending", sentAt: "2026-08-27" },
  { id: "inv-3", name: "Tomi Adeyemi", email: "tomi@softschool.com", role: "Support", status: "Pending", sentAt: "2026-08-28" },
] as const;

export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

export const formatPercent = (value: number) => {
  const rounded = Math.round(value * 10) / 10;
  return `${rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(1)}%`;
};

export const getPerHeadMetrics = (
  transaction: StudentFeeTransaction,
  billing: PerHeadBilling,
): PerHeadMetrics => {
  const remainingStudents = Math.max(transaction.activeStudents - transaction.studentsPaid, 0);
  const hasActiveStudents = transaction.activeStudents > 0;
  const paidPercent = hasActiveStudents ? (transaction.studentsPaid / transaction.activeStudents) * 100 : 0;
  const remainingPercent = hasActiveStudents ? (remainingStudents / transaction.activeStudents) * 100 : 0;
  const expectedRevenue = transaction.activeStudents * billing.feePerStudent;
  const collectedRevenue = transaction.studentsPaid * billing.feePerStudent;

  return {
    remainingStudents,
    paidPercent,
    remainingPercent,
    expectedRevenue,
    collectedRevenue,
    softSchoolExpected: expectedRevenue * (billing.softSchoolSharePercent / 100),
    schoolExpected: expectedRevenue * (billing.schoolSharePercent / 100),
    softSchoolCollected: collectedRevenue * (billing.softSchoolSharePercent / 100),
    schoolCollected: collectedRevenue * (billing.schoolSharePercent / 100),
  };
};

export const getAdminStats = () => {
  const k12 = schools.filter((school) => school.type === "K-12");
  const colleges = schools.filter((school) => school.type === "College");
  const countStudents = (items: School[]) =>
    items.reduce((total, school) => total + school.students.total, 0);

  return {
    totalSchools: schools.length,
    k12Schools: k12.length,
    collegeSchools: colleges.length,
    totalStudents: countStudents(schools),
    k12Students: countStudents(k12),
    collegeStudents: countStudents(colleges),
    activeSchools: schools.filter((school) => school.status === "Active").length,
    inactiveSchools: schools.filter((school) => school.status === "Inactive").length,
    k12Active: k12.filter((school) => school.status === "Active").length,
    k12Inactive: k12.filter((school) => school.status === "Inactive").length,
    collegeActive: colleges.filter((school) => school.status === "Active").length,
    collegeInactive: colleges.filter((school) => school.status === "Inactive").length,
  };
};
