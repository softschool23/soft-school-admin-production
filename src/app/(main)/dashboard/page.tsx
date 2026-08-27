import Link from "next/link";
import { ArrowRight, Building2, GraduationCap, School, UsersRound } from "lucide-react";
import StatCard from "@/src/components/admin/StatCard";
import StatusBadge from "@/src/components/ui/StatusBadge";
import { getAdminStats, schools } from "@/src/lib/data/admin";
import dayjs from "@/src/lib/dayjs";

const DashboardPage = () => {
  const stats = getAdminStats();
  const attentionSchools = schools.filter((school) => ["Due soon", "Unpaid", "Overdue"].includes(school.paymentStatus));

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm font-semibold text-primary-600">Friday, 28 August 2026</p><h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Good morning, Maya</h1><p className="mt-2 text-sm text-muted-foreground sm:text-base">Here’s what’s happening across your school network.</p></div>
        <Link href="/schools" className="inline-flex items-center gap-2 self-start rounded-xl border bg-card px-4 py-2.5 text-sm font-bold text-foreground shadow-sm hover:bg-muted">View all schools<ArrowRight className="h-4 w-4" /></Link>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total schools" value={stats.totalSchools.toLocaleString()} detail={`${stats.k12Schools} K-12 · ${stats.collegeSchools} colleges`} icon={Building2} />
        <StatCard label="K-12 students" value={stats.k12Students.toLocaleString()} detail={`Across ${stats.k12Schools} schools`} icon={School} tone="blue" />
        <StatCard label="College students" value={stats.collegeStudents.toLocaleString()} detail={`Across ${stats.collegeSchools} institutions`} icon={GraduationCap} tone="violet" />
        <StatCard label="Total students" value={stats.totalStudents.toLocaleString()} detail="Combined learner population" icon={UsersRound} tone="orange" />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
          <div><h2 className="text-lg font-bold text-foreground">Client portfolio</h2><p className="mt-1 text-sm text-muted-foreground">Active and inactive schools by service type</p></div>
          <div className="mt-7 space-y-7">
            {[
              { label: "K-12 schools", active: stats.k12Active, inactive: stats.k12Inactive, color: "bg-primary-500" },
              { label: "Colleges", active: stats.collegeActive, inactive: stats.collegeInactive, color: "bg-blue-600" },
            ].map((item) => {
              const total = item.active + item.inactive;
              const width = `${(item.active / total) * 100}%`;
              return <div key={item.label}><div className="mb-3 flex items-center justify-between"><p className="text-sm font-bold text-foreground">{item.label}</p><p className="text-sm text-muted-foreground">{total} total</p></div><div className="h-3 overflow-hidden rounded-full bg-red-100 dark:bg-red-950/50"><div className={`h-full rounded-full ${item.color}`} style={{ width }} /></div><div className="mt-3 flex gap-6 text-xs"><span className="flex items-center gap-2 text-muted-foreground"><span className={`h-2 w-2 rounded-full ${item.color}`} />{item.active} active</span><span className="flex items-center gap-2 text-muted-foreground"><span className="h-2 w-2 rounded-full bg-red-400" />{item.inactive} inactive</span></div></div>;
            })}
          </div>
          <div className="mt-7 grid grid-cols-2 gap-3 rounded-xl bg-muted p-4"><div><p className="text-xs font-medium text-muted-foreground">Active clients</p><p className="mt-1 text-2xl font-bold text-emerald-600">{stats.activeSchools}</p></div><div className="border-l pl-4"><p className="text-xs font-medium text-muted-foreground">Inactive clients</p><p className="mt-1 text-2xl font-bold text-red-600">{stats.inactiveSchools}</p></div></div>
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-4"><div><h2 className="text-lg font-bold text-foreground">Payment health</h2><p className="mt-1 text-sm text-muted-foreground">Current subscription status</p></div><span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">{attentionSchools.length} need attention</span></div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {[{ label: "Paid", value: schools.filter((s) => s.paymentStatus === "Paid").length, color: "bg-emerald-500" }, { label: "Due soon", value: schools.filter((s) => s.paymentStatus === "Due soon").length, color: "bg-amber-400" }, { label: "Unpaid", value: schools.filter((s) => s.paymentStatus === "Unpaid").length, color: "bg-orange-500" }, { label: "Overdue", value: schools.filter((s) => s.paymentStatus === "Overdue").length, color: "bg-red-500" }].map((item) => <div key={item.label} className="rounded-xl border p-4"><div className={`h-2 w-8 rounded-full ${item.color}`} /><p className="mt-4 text-2xl font-bold text-foreground">{item.value}</p><p className="mt-1 text-xs text-muted-foreground">{item.label}</p></div>)}
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b px-5 py-5 sm:px-6"><div><h2 className="text-lg font-bold text-foreground">Payment attention</h2><p className="mt-1 text-sm text-muted-foreground">Schools that are due or almost due</p></div><Link href="/schools" className="text-sm font-bold text-primary-600 hover:text-primary-700">See all</Link></div>
        <div className="divide-y">
          {attentionSchools.map((school) => <Link key={school.id} href={`/schools/${school.id}`} className="flex flex-col gap-4 px-5 py-4 transition-colors hover:bg-muted/60 sm:flex-row sm:items-center sm:px-6"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{school.shortName}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold text-foreground">{school.name}</span><span className="mt-1 block text-xs text-muted-foreground">{school.type} · {school.location}</span></span><span className="sm:text-right"><span className="mb-1 block"><StatusBadge status={school.paymentStatus} /></span><span className="block text-xs text-muted-foreground">Due {dayjs(school.nextDueDate).format("MMM D, YYYY")}</span></span><ArrowRight className="hidden h-4 w-4 text-muted-foreground sm:block" /></Link>)}
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
