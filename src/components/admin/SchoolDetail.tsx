"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, CalendarDays, Check, GraduationCap, LogIn, Mail, MapPin, Phone, Plus, Power, School as SchoolIcon, Trash2, Users, UsersRound, X } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import Button from "@/src/components/forms/button";
import { Input } from "@/src/components/forms/Input";
import { Select } from "@/src/components/forms/Select";
import ConfirmModal from "@/src/components/ui/ConfirmModal";
import DeleteSchoolModal from "@/src/components/ui/DeleteSchoolModal";
import Modal from "@/src/components/ui/Modal";
import StatusBadge from "@/src/components/ui/StatusBadge";
import PerHeadRevenueTable from "@/src/components/admin/PerHeadRevenueTable";
import { formatCurrency, PaymentRecord, School, SchoolStatus } from "@/src/lib/data/admin";
import dayjs from "@/src/lib/dayjs";

interface SchoolDetailProps { school: School; }

const paymentSchema = z.object({
  period: z.string().min(3, "Enter a descriptive payment period"),
  startDate: z.string().min(1, "Select a start date"),
  dueDate: z.string().min(1, "Select an end date"),
  amount: z.number().positive("Amount must be greater than zero"),
  status: z.enum(["Paid", "Unpaid"]),
}).refine((data) => data.dueDate >= data.startDate, { message: "End date must be after the start date", path: ["dueDate"] });

type PaymentFormData = z.infer<typeof paymentSchema>;

const paymentStatusOptions = [
  { value: "Unpaid", label: "Unpaid" },
  { value: "Paid", label: "Paid" },
];

const SchoolDetail = ({ school }: SchoolDetailProps) => {
  const router = useRouter();
  const [payments, setPayments] = useState<PaymentRecord[]>(school.payments);
  const [status, setStatus] = useState<SchoolStatus>(school.status);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isImpersonateOpen, setIsImpersonateOpen] = useState(false);

  const isActive = status === "Active";

  const handleToggleStatus = () => {
    const next: SchoolStatus = isActive ? "Inactive" : "Active";
    setStatus(next);
    setIsConfirmOpen(false);
    toast.success(`${school.name} has been ${next === "Active" ? "activated" : "deactivated"}`);
  };

  const handleDelete = () => {
    setIsDeleteOpen(false);
    toast.success(`${school.name} has been deleted`);
    router.push("/schools");
  };

  const handleImpersonate = () => {
    setIsImpersonateOpen(false);
    toast.success(`Signed in as ${school.name}`, { description: "You are now viewing the portal on behalf of this school." });
    router.push("/dashboard");
  };
  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<PaymentFormData>({ resolver: zodResolver(paymentSchema), defaultValues: { period: "", startDate: "", dueDate: "", amount: 0, status: "Unpaid" } });

  const changePaymentStatus = (id: string, status: "Paid" | "Unpaid") => {
    setPayments((current) => current.map((payment) => payment.id === id ? { ...payment, status, paidDate: status === "Paid" ? dayjs().format("YYYY-MM-DD") : undefined } : payment));
    toast.success(`Payment marked as ${status.toLowerCase()}`);
  };

  const onSubmit = (data: PaymentFormData) => {
    setPayments((current) => [{ id: `payment-${current.length + 1}`, period: data.period, amount: data.amount, dueDate: data.dueDate, paidDate: data.status === "Paid" ? dayjs().format("YYYY-MM-DD") : undefined, status: data.status }, ...current]);
    toast.success("New payment flag added");
    setIsModalOpen(false);
    reset({ period: "", startDate: "", dueDate: "", amount: 0, status: "Unpaid" });
  };

  const statCards = [
    { label: "Total students", value: school.students.total, detail: `${school.students.active.toLocaleString()} active`, icon: GraduationCap, color: "text-primary-600 bg-primary-50 dark:bg-primary-950/50" },
    { label: "Active students", value: school.students.active, detail: `${school.students.inactive.toLocaleString()} inactive`, icon: UsersRound, color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50" },
    { label: "Total staff", value: school.staff.total, detail: `${school.staff.active.toLocaleString()} active`, icon: Users, color: "text-blue-600 bg-blue-50 dark:bg-blue-950/50" },
    { label: "Inactive staff", value: school.staff.inactive, detail: `of ${school.staff.total.toLocaleString()} staff`, icon: SchoolIcon, color: "text-orange-600 bg-orange-50 dark:bg-orange-950/50" },
  ];

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/schools" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />Back to schools</Link>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => setIsImpersonateOpen(true)} className="gap-2 rounded-xl"><LogIn className="h-4 w-4" />Impersonate school</Button>
          <Button type="button" variant={isActive ? "outline" : "primary"} size="sm" onClick={() => setIsConfirmOpen(true)} className="gap-2 rounded-xl"><Power className="h-4 w-4" />{isActive ? "Deactivate" : "Activate"}</Button>
          <Button type="button" size="sm" onClick={() => setIsDeleteOpen(true)} className="gap-2 rounded-xl bg-red-600 text-white hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700"><Trash2 className="h-4 w-4" />Delete school</Button>
        </div>
      </div>

      <section className="rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex items-start gap-4"><span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-lg font-bold text-primary-700 dark:bg-primary-950/50 dark:text-primary-200">{school.shortName}</span><div><div className="flex flex-wrap items-center gap-2"><h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{school.name}</h1><StatusBadge status={status} /></div><p className="mt-2 text-sm text-muted-foreground">{school.type} client since {dayjs(school.joinedAt).format("MMMM YYYY")}</p></div></div>
          <div className="flex flex-col items-start gap-2 rounded-xl bg-muted px-4 py-3 xl:items-end"><p className="text-xs font-medium text-muted-foreground">Current payment status</p><div className="flex items-center gap-3"><StatusBadge status={school.paymentStatus} /><span className="text-xs text-muted-foreground">Due {dayjs(school.nextDueDate).format("MMM D, YYYY")}</span></div></div>
        </div>
        <div className="mt-6 grid gap-3 border-t pt-5 text-sm text-muted-foreground md:grid-cols-3"><span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary-600" />{school.location}</span><span className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary-600" />{school.email}</span><span className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary-600" />{school.phone}</span></div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{statCards.map((item) => { const Icon = item.icon; return <div key={item.label} className="rounded-2xl border bg-card p-5 shadow-sm"><div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}><Icon className="h-5 w-5" /></div><p className="mt-4 text-xs font-semibold text-muted-foreground">{item.label}</p><p className="mt-1 text-2xl font-bold text-foreground">{item.value.toLocaleString()}</p><p className="mt-1 text-xs text-muted-foreground">{item.detail}</p></div>; })}</section>

      <section className="grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6"><h2 className="text-lg font-bold text-foreground">Student gender</h2><p className="mt-1 text-sm text-muted-foreground">Current total enrolment</p><div className="mt-8 flex items-end justify-center gap-7"><div className="text-center"><div className="flex h-36 w-24 items-end overflow-hidden rounded-t-2xl bg-blue-50 dark:bg-blue-950/40"><div className="w-full rounded-t-2xl bg-blue-500" style={{ height: `${(school.students.male / school.students.total) * 100}%` }} /></div><p className="mt-3 text-2xl font-bold text-foreground">{school.students.male.toLocaleString()}</p><p className="text-xs text-muted-foreground">Male</p></div><div className="text-center"><div className="flex h-36 w-24 items-end overflow-hidden rounded-t-2xl bg-violet-50 dark:bg-violet-950/40"><div className="w-full rounded-t-2xl bg-violet-500" style={{ height: `${(school.students.female / school.students.total) * 100}%` }} /></div><p className="mt-3 text-2xl font-bold text-foreground">{school.students.female.toLocaleString()}</p><p className="text-xs text-muted-foreground">Female</p></div></div></div>
        <div className="overflow-hidden rounded-2xl border bg-card shadow-sm"><div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"><div><h2 className="text-lg font-bold text-foreground">Payment history</h2><p className="mt-1 text-sm text-muted-foreground">Manage payment windows and settlement status</p></div><Button type="button" size="sm" onClick={() => setIsModalOpen(true)} className="gap-2"><Plus className="h-4 w-4" />New payment flag</Button></div><div className="overflow-x-auto"><table className="w-full min-w-[720px]"><thead className="border-b bg-muted/60"><tr>{["Payment window", "Due date", "Amount", "Status", "Action"].map((heading) => <th key={heading} className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{heading}</th>)}</tr></thead><tbody className="divide-y">{payments.map((payment) => <tr key={payment.id}><td className="px-5 py-4"><p className="text-sm font-bold text-foreground">{payment.period}</p>{payment.paidDate && <p className="mt-1 text-xs text-muted-foreground">Paid {dayjs(payment.paidDate).format("MMM D, YYYY")}</p>}</td><td className="px-5 py-4 text-sm text-muted-foreground">{dayjs(payment.dueDate).format("MMM D, YYYY")}</td><td className="px-5 py-4 text-sm font-bold text-foreground">{formatCurrency(payment.amount)}</td><td className="px-5 py-4"><StatusBadge status={payment.status} /></td><td className="px-5 py-4">{payment.status === "Paid" ? <Button type="button" variant="ghost" size="sm" onClick={() => changePaymentStatus(payment.id, "Unpaid")} className="min-h-0 gap-1.5 px-0 py-1 text-xs font-bold text-red-600 hover:bg-transparent hover:text-red-700"><X className="h-3.5 w-3.5" />Mark unpaid</Button> : <Button type="button" variant="ghost" size="sm" onClick={() => changePaymentStatus(payment.id, "Paid")} className="min-h-0 gap-1.5 px-0 py-1 text-xs font-bold text-emerald-600 hover:bg-transparent hover:text-emerald-700"><Check className="h-3.5 w-3.5" />Mark paid</Button>}</td></tr>)}</tbody></table></div></div>
      </section>

      <PerHeadRevenueTable
        billing={school.perHeadBilling}
        transactions={school.studentFeeTransactions}
      />

      <ConfirmModal
        isOpen={isImpersonateOpen}
        onClose={() => setIsImpersonateOpen(false)}
        onConfirm={handleImpersonate}
        title="Impersonate school"
        description={`You are about to sign into the portal on behalf of ${school.name}. Any actions you take will appear as if performed by this school.`}
        confirmText="Sign in as school"
        variant="warning"
      />

      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleToggleStatus}
        title={isActive ? "Deactivate school" : "Activate school"}
        description={isActive ? `This will deactivate ${school.name}. All associated users will lose access until the school is reactivated.` : `This will reactivate ${school.name} and restore access for all associated users.`}
        confirmText={isActive ? "Deactivate" : "Activate"}
        variant={isActive ? "danger" : "success"}
      />

      <DeleteSchoolModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
        schoolName={school.name}
      />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Set a payment flag" description="Create a payment window and expected amount for this school." size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
          <Input label="Payment period" placeholder="e.g. 2026 Q4 service" error={errors.period?.message} {...register("period")} />
          <div className="grid gap-4 sm:grid-cols-2"><Input label="Window starts" type="date" error={errors.startDate?.message} {...register("startDate")} /><Input label="Payment due" type="date" error={errors.dueDate?.message} {...register("dueDate")} /></div>
          <div className="grid gap-4 sm:grid-cols-2"><Input label="Amount (NGN)" type="number" min="1" placeholder="0" error={errors.amount?.message} {...register("amount", { valueAsNumber: true })} /><Controller name="status" control={control} render={({ field }) => <Select label="Initial status" options={paymentStatusOptions} value={paymentStatusOptions.find((option) => option.value === field.value)} onChange={(option) => field.onChange(option?.value)} error={errors.status?.message} />} /></div>
          <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end"><Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button><Button type="submit" className="gap-2"><CalendarDays className="h-4 w-4" />Create payment window</Button></div>
        </form>
      </Modal>
    </div>
  );
};

export default SchoolDetail;
