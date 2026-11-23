"use client";

import Link from "next/link";
import { ArrowRight, Building2, GraduationCap, School, UsersRound } from "lucide-react";
import StatCard from "@/src/components/admin/StatCard";
import StatusBadge from "@/src/components/ui/StatusBadge";
import { Skeleton } from "@/src/components/ui/Skeleton";
import { useGetOrganisationsOverviewQuery } from "@/src/Network/platformApi/organisations";
import { useGetPortfolioQuery } from "@/src/Network/academicsApi/portfolio";
import { useAuthStore } from "@/src/lib/stores/authStore";
import { OrgType, ORG_TYPE_LABEL } from "@/src/lib/api/types";
import { Routes } from "@/src/lib/routes";
import dayjs from "@/src/lib/dayjs";

// ─── Static render data ───────────────────────────────────────────────────────

const PORTFOLIO_BARS = [
  { label: "K-12 schools", key: "k12" as const, color: "bg-primary-500" },
  { label: "Colleges", key: "college" as const, color: "bg-blue-600" },
];

const PAYMENT_HEALTH_CARDS = [
  { label: "Paid", key: "paid" as const, color: "bg-emerald-500" },
  { label: "Due soon", key: "due_soon" as const, color: "bg-amber-400" },
  { label: "Unpaid", key: "unpaid" as const, color: "bg-orange-500" },
  { label: "Overdue", key: "overdue" as const, color: "bg-red-500" },
];

const DashboardPage = () => {
  const user = useAuthStore((s) => s.user);
  const firstName = user?.firstName ?? "there";

  const { data: overview, isLoading: overviewLoading } = useGetOrganisationsOverviewQuery();
  const { data: k12Stats, isLoading: k12Loading } = useGetPortfolioQuery({ organisationType: OrgType.K12 });
  const { data: collegeStats, isLoading: collegeLoading } = useGetPortfolioQuery({ organisationType: OrgType.COLLEGE });

  const isLoading = overviewLoading || k12Loading || collegeLoading;

  const k12Students = k12Stats?.totals.students.total ?? 0;
  const collegeStudents = collegeStats?.totals.students.total ?? 0;
  const totalStudents = k12Students + collegeStudents;

  const totalSchools = overview?.totalOrganisations ?? 0;
  const k12Total = overview?.portfolio.k12.total ?? 0;
  const collegeTotal = overview?.portfolio.college.total ?? 0;
  const activeSchools = (overview?.portfolio.k12.active ?? 0) + (overview?.portfolio.college.active ?? 0);
  const inactiveSchools = (overview?.portfolio.k12.inactive ?? 0) + (overview?.portfolio.college.inactive ?? 0);

  const paymentHealth = overview?.paymentHealth;
  const attentionSchools = overview?.attention ?? [];

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-primary-600">
            {dayjs().format("dddd, D MMMM YYYY")}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Good morning, {firstName}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Here&apos;s what&apos;s happening across your school network.
          </p>
        </div>
        <Link
          href={Routes.SCHOOLS}
          className="inline-flex items-center gap-2 self-start rounded-xl border bg-card px-4 py-2.5 text-sm font-bold text-foreground shadow-sm hover:bg-muted"
        >
          View all schools
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Stat cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))
        ) : (
          <>
            <StatCard label="Total schools" value={totalSchools.toLocaleString()} detail={`${k12Total} K-12 · ${collegeTotal} colleges`} icon={Building2} />
            <StatCard label="K-12 students" value={k12Students.toLocaleString()} detail={`Across ${k12Total} schools`} icon={School} tone="blue" />
            <StatCard label="College students" value={collegeStudents.toLocaleString()} detail={`Across ${collegeTotal} institutions`} icon={GraduationCap} tone="violet" />
            <StatCard label="Total students" value={totalStudents.toLocaleString()} detail="Combined learner population" icon={UsersRound} tone="orange" />
          </>
        )}
      </section>

      {/* Portfolio + payment health */}
      <section className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-foreground">Client portfolio</h2>
            <p className="mt-1 text-sm text-muted-foreground">Active and inactive schools by service type</p>
          </div>
          {isLoading ? (
            <div className="mt-7 space-y-7">
              <Skeleton className="h-16 rounded-xl" />
              <Skeleton className="h-16 rounded-xl" />
            </div>
          ) : (
            <>
              <div className="mt-7 space-y-7">
                {PORTFOLIO_BARS.map((item) => {
                  const active = overview?.portfolio[item.key].active ?? 0;
                  const inactive = overview?.portfolio[item.key].inactive ?? 0;
                  const total = overview?.portfolio[item.key].total ?? 0;
                  const width = total > 0 ? `${(active / total) * 100}%` : "0%";
                  return (
                    <div key={item.label}>
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-sm font-bold text-foreground">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{total} total</p>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-red-100 dark:bg-red-950/50">
                        <div className={`h-full rounded-full ${item.color}`} style={{ width }} />
                      </div>
                      <div className="mt-3 flex gap-6 text-xs">
                        <span className="flex items-center gap-2 text-muted-foreground">
                          <span className={`h-2 w-2 rounded-full ${item.color}`} />{active} active
                        </span>
                        <span className="flex items-center gap-2 text-muted-foreground">
                          <span className="h-2 w-2 rounded-full bg-red-400" />{inactive} inactive
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-7 grid grid-cols-2 gap-3 rounded-xl bg-muted p-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Active clients</p>
                  <p className="mt-1 text-2xl font-bold text-emerald-600">{activeSchools}</p>
                </div>
                <div className="border-l pl-4">
                  <p className="text-xs font-medium text-muted-foreground">Inactive clients</p>
                  <p className="mt-1 text-2xl font-bold text-red-600">{inactiveSchools}</p>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-foreground">Payment health</h2>
              <p className="mt-1 text-sm text-muted-foreground">Current subscription status</p>
            </div>
            {!isLoading && (
              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                {(paymentHealth?.due_soon ?? 0) + (paymentHealth?.overdue ?? 0) + (paymentHealth?.unpaid ?? 0)} need attention
              </span>
            )}
          </div>
          {isLoading ? (
            <div className="mt-6 grid grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-3">
              {PAYMENT_HEALTH_CARDS.map((item) => (
                <div key={item.label} className="rounded-xl border p-4">
                  <div className={`h-2 w-8 rounded-full ${item.color}`} />
                  <p className="mt-4 text-2xl font-bold text-foreground">{paymentHealth?.[item.key] ?? 0}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Attention list */}
      <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b px-5 py-5 sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-foreground">Payment attention</h2>
            <p className="mt-1 text-sm text-muted-foreground">Schools that are due or almost due</p>
          </div>
          <Link href={Routes.SCHOOLS} className="text-sm font-bold text-primary-600 hover:text-primary-700">
            See all
          </Link>
        </div>
        {isLoading ? (
          <div className="divide-y">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-4 sm:px-6">
                <Skeleton className="h-11 w-11 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-40 rounded" />
                  <Skeleton className="h-3 w-28 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : attentionSchools.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-muted-foreground">
            No schools need attention right now.
          </div>
        ) : (
          <div className="divide-y">
            {attentionSchools.map((school) => (
              <Link
                key={school._id}
                href={Routes.schoolDetail(school._id)}
                className="flex flex-col gap-4 px-5 py-4 transition-colors hover:bg-muted/60 sm:flex-row sm:items-center sm:px-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {school.shortName}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-foreground">{school.name}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {ORG_TYPE_LABEL[school.orgType]} · {school.state ?? school.country ?? ""}
                  </span>
                </span>
                <span className="sm:text-right">
                  <span className="mb-1 block"><StatusBadge status={school.paymentStatus} /></span>
                  {school.paymentWindow?.dueAt && (
                    <span className="block text-xs text-muted-foreground">
                      Due {dayjs(school.paymentWindow.dueAt).format("MMM D, YYYY")}
                    </span>
                  )}
                </span>
                <ArrowRight className="hidden h-4 w-4 text-muted-foreground sm:block" />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default DashboardPage;
