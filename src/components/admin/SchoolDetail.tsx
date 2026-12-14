"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft, CalendarDays, Check, GraduationCap, LogIn, Mail, MapPin,
  Pencil, Phone, Plus, Power, School as SchoolIcon, Trash2, Users, UsersRound, X,
} from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import Button from "@/src/components/forms/button";
import { Input } from "@/src/components/forms/Input";
import { Select } from "@/src/components/forms/Select";
import ConfirmModal from "@/src/components/ui/ConfirmModal";
import DeleteSchoolModal from "@/src/components/ui/DeleteSchoolModal";
import Modal from "@/src/components/ui/Modal";
import { Skeleton } from "@/src/components/ui/Skeleton";
import StatusBadge from "@/src/components/ui/StatusBadge";
import PerHeadRevenueTable from "@/src/components/admin/PerHeadRevenueTable";
import InvoicePDF from "@/src/components/pdf/InvoicePDF";
import ReceiptPDF from "@/src/components/pdf/ReceiptPDF";
import DynamicPDFDownloadButton from "@/src/components/pdf/DynamicPDFDownloadButton";
import { toastError } from "@/src/lib/api/errors";
import { OrgType, ORG_TYPE_LABEL } from "@/src/lib/api/types";
import type { PaymentWindow } from "@/src/lib/api/types";
import { Routes } from "@/src/lib/routes";
import { formatCurrency } from "@/src/lib/utils";
import dayjs from "@/src/lib/dayjs";
import {
  useGetOrganisationQuery,
  usePatchOrganisationMutation,
  useDeleteOrganisationMutation,
} from "@/src/Network/platformApi/organisations";
import {
  useGetPaymentWindowsQuery,
  useCreatePaymentWindowMutation,
  usePatchPaymentWindowStatusMutation,
  usePatchPaymentWindowMutation,
} from "@/src/Network/platformApi/paymentWindows";
import { useGetPortfolioQuery } from "@/src/Network/academicsApi/portfolio";

// ─── Static render data ───────────────────────────────────────────────────────

const PAYMENT_TABLE_HEADINGS = ["Payment window", "Due date", "Amount", "Status", "Settlement", "Document", ""] as const;

// ─── Form schema ──────────────────────────────────────────────────────────────

const paymentSchema = z
  .object({
    period: z.string().min(3, "Enter a descriptive payment period").max(120),
    startDate: z.string().min(1, "Select a start date"),
    dueDate: z.string().min(1, "Select a due date"),
    amount: z.number().positive("Amount must be greater than zero").max(1_000_000_000_000),
    status: z.enum(["paid", "unpaid"]),
  })
  .refine((d) => d.dueDate >= d.startDate, {
    message: "Due date must be on or after the start date",
    path: ["dueDate"],
  });

type PaymentFormData = z.infer<typeof paymentSchema>;

const paymentStatusOptions = [
  { value: "unpaid", label: "Unpaid" },
  { value: "paid", label: "Paid" },
];

// ─── Component ────────────────────────────────────────────────────────────────

interface SchoolDetailProps { schoolId: string }

const SchoolDetail = ({ schoolId }: SchoolDetailProps) => {
  const router = useRouter();

  const { data: school, isLoading: orgLoading } = useGetOrganisationQuery(schoolId);
  const { data: windowsData, isLoading: windowsLoading } = useGetPaymentWindowsQuery({ orgId: schoolId });
  const windows: PaymentWindow[] = windowsData?.items ?? [];

  const orgType = school?.orgType ?? OrgType.K12;
  const { data: portfolio } = useGetPortfolioQuery({
    organisationType: orgType,
    organisationIds: schoolId,
  });
  const pop = portfolio?.organisations.find((o) => o.organisationId === schoolId);

  const students = useMemo(
    () => pop?.students ?? { total: 0, active: 0, inactive: 0, male: 0, female: 0, unknownGender: 0 },
    [pop],
  );
  const staff = useMemo(
    () => pop?.staff ?? { total: 0, active: 0, inactive: 0 },
    [pop],
  );

  const [patchOrg] = usePatchOrganisationMutation();
  const [deleteOrg] = useDeleteOrganisationMutation();
  const [createWindow] = useCreatePaymentWindowMutation();
  const [patchWindowStatus] = usePatchPaymentWindowStatusMutation();
  const [patchWindow] = usePatchPaymentWindowMutation();

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [editingWindow, setEditingWindow] = useState<PaymentWindow | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isImpersonateOpen, setIsImpersonateOpen] = useState(false);

  const { register, control, handleSubmit, reset, formState: { errors, isSubmitting: isFormSubmitting } } = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
    defaultValues: { period: "", startDate: "", dueDate: "", amount: 0, status: "unpaid" },
  });

  const statCards = useMemo(() => [
    { label: "Total students", value: students.total, detail: `${students.active.toLocaleString()} active`, icon: GraduationCap, color: "text-primary-600 bg-primary-50 dark:bg-primary-950/50" },
    { label: "Active students", value: students.active, detail: `${students.inactive.toLocaleString()} inactive`, icon: UsersRound, color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50" },
    { label: "Total staff", value: staff.total, detail: `${staff.active.toLocaleString()} active`, icon: Users, color: "text-blue-600 bg-blue-50 dark:bg-blue-950/50" },
    { label: "Inactive staff", value: staff.inactive, detail: `of ${staff.total.toLocaleString()} staff`, icon: SchoolIcon, color: "text-orange-600 bg-orange-50 dark:bg-orange-950/50" },
  ], [students, staff]);

  if (orgLoading) {
    return (
      <div className="space-y-7">
        <Skeleton className="h-10 w-40 rounded-xl" />
        <Skeleton className="h-44 w-full rounded-2xl" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />)}
        </div>
      </div>
    );
  }

  if (!school) {
    return (
      <div className="rounded-2xl border bg-card px-5 py-16 text-center">
        <p className="font-bold text-foreground">School not found</p>
        <p className="mt-1 text-sm text-muted-foreground">It may have been deleted or the ID is invalid.</p>
        <Link href={Routes.SCHOOLS} className="mt-4 inline-block text-sm font-bold text-primary-600">Back to schools</Link>
      </div>
    );
  }

  const isActive = school.isActive;
  const locationLabel = [school.state, school.country].filter(Boolean).join(", ") || "—";
  const orgTypeLabel = ORG_TYPE_LABEL[school.orgType];

  const handleToggleStatus = () => {
    setIsConfirmOpen(false);
    patchOrg({ id: school._id, body: { isActive: !isActive } })
      .unwrap()
      .then(() => toast.success(`${school.name} has been ${!isActive ? "activated" : "deactivated"}`))
      .catch((err) => toastError(err, { fallback: "Failed to update school status" }));
  };

  const handleDelete = () => {
    setIsDeleteOpen(false);
    deleteOrg(school._id)
      .unwrap()
      .then(() => {
        toast.success(`${school.name} has been deleted`);
        router.push(Routes.SCHOOLS);
      })
      .catch((err) => toastError(err, { fallback: "Failed to delete school" }));
  };

  const handleImpersonate = () => {
    setIsImpersonateOpen(false);
    toast.info("Impersonation is not yet available.", { description: "This feature requires a separate audited session design." });
  };

  const changePaymentStatus = (windowId: string, status: "paid" | "unpaid") => {
    patchWindowStatus({ orgId: school._id, windowId, status })
      .unwrap()
      .then(() => toast.success(`Payment marked as ${status}`))
      .catch((err) => toastError(err, { fallback: "Failed to update payment status" }));
  };

  const openEdit = (w: PaymentWindow) => {
    setEditingWindow(w);
    reset({
      period: w.period,
      startDate: w.startsAt.slice(0, 10),
      dueDate: w.dueAt.slice(0, 10),
      amount: w.amount,
      status: w.status,
    });
  };

  const closePaymentModal = () => {
    setIsPaymentModalOpen(false);
    setEditingWindow(null);
    reset({ period: "", startDate: "", dueDate: "", amount: 0, status: "unpaid" });
  };

  const onSubmitPayment = (data: PaymentFormData) => {
    if (editingWindow) {
      // Edit mode — patch the existing window
      patchWindow({
        orgId: school._id,
        windowId: editingWindow._id,
        body: { period: data.period, startsAt: data.startDate, dueAt: data.dueDate, amount: data.amount },
      })
        .unwrap()
        .then(() => {
          toast.success("Payment window updated");
          closePaymentModal();
        })
        .catch((err) => toastError(err, { fallback: "Failed to update payment window" }));
      return;
    }
    // Create mode
    createWindow({
      orgId: school._id,
      body: { period: data.period, startsAt: data.startDate, dueAt: data.dueDate, amount: data.amount, status: data.status },
    })
      .unwrap()
      .then(() => {
        toast.success("New payment window created");
        closePaymentModal();
      })
      .catch((err) => toastError(err, {
        fallback: "Failed to create payment window",
        overrides: { 409: "A window with this period and dates already exists for this school." },
      }));
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link href={Routes.SCHOOLS} className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />Back to schools
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => setIsImpersonateOpen(true)} className="gap-2 rounded-xl">
            <LogIn className="h-4 w-4" />Impersonate school
          </Button>
          <Button type="button" variant={isActive ? "outline" : "primary"} size="sm" onClick={() => setIsConfirmOpen(true)} className="gap-2 rounded-xl">
            <Power className="h-4 w-4" />{isActive ? "Deactivate" : "Activate"}
          </Button>
          <Button type="button" size="sm" onClick={() => setIsDeleteOpen(true)} className="gap-2 rounded-xl bg-red-600 text-white hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700">
            <Trash2 className="h-4 w-4" />Delete school
          </Button>
        </div>
      </div>

      {/* School info */}
      <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-lg font-bold text-primary-700 dark:bg-primary-950/50 dark:text-primary-200">{school.shortName}</span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{school.name}</h1>
                <StatusBadge status={isActive ? "active" : "inactive"} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{orgTypeLabel} client since {dayjs(school.createdAt).format("MMMM YYYY")}</p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-2 rounded-xl bg-muted px-4 py-3 xl:items-end">
            <p className="text-xs font-medium text-muted-foreground">Current payment status</p>
            {(() => {
              // Derive status from actual payment windows data rather than
              // school.paymentStatus which can lag or return not_configured incorrectly
              const latestWindow = windowsData?.currentWindow ?? windows[0] ?? null;
              if (!latestWindow) {
                return <span className="rounded-full bg-slate-500/20 px-3 py-1 text-xs font-bold text-slate-300">Not configured</span>;
              }
              if (latestWindow.status === "paid") {
                return (
                  <>
                    <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400">Paid</span>
                    {latestWindow.paidAt && (
                      <span className="text-xs text-muted-foreground">Paid {dayjs(latestWindow.paidAt).format("MMM D, YYYY")}</span>
                    )}
                  </>
                );
              }
              const now = dayjs();
              const due = dayjs(latestWindow.dueAt);
              const diffDays = due.diff(now, "day");
              let label = "Unpaid";
              let color = "bg-amber-500/20 text-amber-400";
              if (due.isBefore(now)) { label = "Overdue"; color = "bg-red-500/20 text-red-400"; }
              else if (diffDays <= 7) { label = "Due soon"; color = "bg-amber-500/20 text-amber-400"; }
              return (
                <>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${color}`}>{label}</span>
                  <span className="text-xs text-muted-foreground">Due {due.format("MMM D, YYYY")}</span>
                </>
              );
            })()}
          </div>
        </div>
        <div className="mt-6 grid gap-3 border-t pt-5 text-sm text-muted-foreground md:grid-cols-3">
          <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary-600" />{locationLabel}</span>
          <a href={`mailto:${school.email}`} className="flex items-center gap-2 hover:text-primary-600 transition-colors"><Mail className="h-4 w-4 text-primary-600" />{school.email}</a>
          <span className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary-600" />{school.phone}</span>
        </div>
      </section>

      {/* Population stat cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-2xl border bg-card p-5 shadow-sm">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}><Icon className="h-5 w-5" /></div>
              <p className="mt-4 text-xs font-semibold text-muted-foreground">{item.label}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{item.value.toLocaleString()}</p>
              <p className="mt-1 text-xs text-muted-foreground">{item.detail}</p>
            </div>
          );
        })}
      </section>

      {/* Gender chart + Payment history */}
      <section className="grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-foreground">Student gender</h2>
          <p className="mt-1 text-sm text-muted-foreground">Current total enrolment</p>
          <div className="mt-8 flex items-end justify-center gap-7">
            {students.total > 0 ? (
              <>
                <div className="text-center">
                  <div className="flex h-36 w-24 items-end overflow-hidden rounded-t-2xl bg-blue-50 dark:bg-blue-950/40">
                    <div className="w-full rounded-t-2xl bg-blue-500" style={{ height: `${(students.male / students.total) * 100}%` }} />
                  </div>
                  <p className="mt-3 text-2xl font-bold text-foreground">{students.male.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Male</p>
                </div>
                <div className="text-center">
                  <div className="flex h-36 w-24 items-end overflow-hidden rounded-t-2xl bg-violet-50 dark:bg-violet-950/40">
                    <div className="w-full rounded-t-2xl bg-violet-500" style={{ height: `${(students.female / students.total) * 100}%` }} />
                  </div>
                  <p className="mt-3 text-2xl font-bold text-foreground">{students.female.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Female</p>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">No student data available</p>
            )}
          </div>
        </div>

        {/* Payment history */}
        <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h2 className="text-lg font-bold text-foreground">Payment history</h2>
              <p className="mt-1 text-sm text-muted-foreground">Manage payment windows and settlement status</p>
            </div>
            <Button type="button" size="sm" onClick={() => { setEditingWindow(null); reset({ period: "", startDate: "", dueDate: "", amount: 0, status: "unpaid" }); setIsPaymentModalOpen(true); }} className="gap-2">
              <Plus className="h-4 w-4" />New payment flag
            </Button>
          </div>
          {windowsLoading ? (
            <div className="space-y-3 p-5">
              {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-xl" />)}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead className="border-b bg-muted/60">
                  <tr>
                    {PAYMENT_TABLE_HEADINGS.map((h) => (
                      <th key={h} className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {windows.length === 0 ? (
                    <tr><td colSpan={7} className="px-5 py-10 text-center text-sm text-muted-foreground">No payment windows yet. Create the first one above.</td></tr>
                  ) : windows.map((w) => (
                      <tr key={w._id}>
                        <td className="px-5 py-4">
                          <p className="text-sm font-bold text-foreground">{w.period}</p>
                          {w.paidAt && <p className="mt-1 text-xs text-muted-foreground">Paid {dayjs(w.paidAt).format("MMM D, YYYY")}</p>}
                        </td>
                        <td className="px-5 py-4 text-sm text-muted-foreground">{dayjs(w.dueAt).format("MMM D, YYYY")}</td>
                        <td className="px-5 py-4 text-sm font-bold text-foreground">{formatCurrency(w.amount)}</td>
                        <td className="px-5 py-4"><StatusBadge status={w.status} /></td>
                        <td className="px-5 py-4">
                          {w.status === "paid" ? (
                            <Button type="button" variant="ghost" size="sm" onClick={() => changePaymentStatus(w._id, "unpaid")} className="min-h-0 gap-1.5 px-0 py-1 text-xs font-bold text-red-600 hover:bg-transparent hover:text-red-700">
                              <X className="h-3.5 w-3.5" />Mark unpaid
                            </Button>
                          ) : (
                            <Button type="button" variant="ghost" size="sm" onClick={() => changePaymentStatus(w._id, "paid")} className="min-h-0 gap-1.5 px-0 py-1 text-xs font-bold text-emerald-600 hover:bg-transparent hover:text-emerald-700">
                              <Check className="h-3.5 w-3.5" />Mark paid
                            </Button>
                          )}
                        </td>
                        <td className="px-5 py-4">
                          {w.status === "paid" && w.paidAt ? (
                            <DynamicPDFDownloadButton
                              document={
                                <ReceiptPDF
                                  schoolName={school.name}
                                  schoolLocation={[school.state, school.country].filter(Boolean).join(", ") || "Nigeria"}
                                  period={w.period}
                                  amount={w.amount}
                                  paidAt={w.paidAt}
                                  receiptNumber={`REC-${dayjs(w.paidAt).format("YYYY")}-${w._id.slice(-4).toUpperCase()}`}
                                  invoiceRef={`SS-INV-${w._id.slice(0, 8).toUpperCase()}`}
                                />
                              }
                              fileName={`Official Payment Receipt - ${school.name}.pdf`}
                              label="Receipt"
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700"
                            />
                          ) : (
                            <DynamicPDFDownloadButton
                              document={
                                <InvoicePDF
                                  schoolName={school.name}
                                  schoolLocation={[school.state, school.country].filter(Boolean).join(", ") || "Nigeria"}
                                  period={w.period}
                                  amount={w.amount}
                                  dueAt={w.dueAt}
                                  createdAt={w.createdAt}
                                />
                              }
                              fileName={`SoftSchool Invoice - ${school.name}.pdf`}
                              label="Invoice"
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 hover:text-primary-700"
                            />
                          )}
                        </td>
                        {/* Edit */}
                        <td className="px-3 py-4">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => openEdit(w)}
                            className="min-h-0 p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                            aria-label="Edit payment window"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <PerHeadRevenueTable billing={null} transactions={[]} />

      {/* Modals */}
      <ConfirmModal isOpen={isImpersonateOpen} onClose={() => setIsImpersonateOpen(false)} onConfirm={handleImpersonate} title="Impersonate school" description={`Impersonation requires a separate audited session design and is not yet available.`} confirmText="Understood" variant="warning" />
      <ConfirmModal isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)} onConfirm={handleToggleStatus} title={isActive ? "Deactivate school" : "Activate school"} description={isActive ? `This will mark ${school.name} as inactive in the portfolio.` : `This will mark ${school.name} as active in the portfolio.`} confirmText={isActive ? "Deactivate" : "Activate"} variant={isActive ? "danger" : "success"} />
      <DeleteSchoolModal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} onConfirm={handleDelete} schoolName={school.name} />

      <Modal isOpen={isPaymentModalOpen || Boolean(editingWindow)} onClose={closePaymentModal} title={editingWindow ? "Edit payment window" : "Set a payment flag"} description={editingWindow ? "Update the payment window details." : "Create a payment window and expected amount for this school."} size="lg">
        <form onSubmit={handleSubmit(onSubmitPayment)} className="space-y-5" noValidate>
          <Input label="Payment period" placeholder="e.g. 2026 Q4 service" error={errors.period?.message} {...register("period")} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Window starts" type="date" error={errors.startDate?.message} {...register("startDate")} />
            <Input label="Payment due" type="date" error={errors.dueDate?.message} {...register("dueDate")} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Amount (NGN)" type="number" min="1" placeholder="0" error={errors.amount?.message} {...register("amount", { valueAsNumber: true })} />
            {!editingWindow && (
              <Controller name="status" control={control} render={({ field }) => (
                <Select label="Initial status" options={paymentStatusOptions} value={paymentStatusOptions.find((o) => o.value === field.value)} onChange={(o) => field.onChange(o?.value)} error={errors.status?.message} />
              )} />
            )}
          </div>
          <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={closePaymentModal}>Cancel</Button>
            <Button type="submit" loading={isFormSubmitting} className="gap-2">
              <CalendarDays className="h-4 w-4" />
              {editingWindow ? "Save changes" : "Create payment window"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default SchoolDetail;
