"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, ChevronLeft, ChevronRight, Filter, Power, SlidersHorizontal, Trash2 } from "lucide-react";
import { toast } from "sonner";
import Button from "@/src/components/forms/button";
import SearchInput from "@/src/components/forms/SearchInput";
import { Select } from "@/src/components/forms/Select";
import ConfirmModal from "@/src/components/ui/ConfirmModal";
import DeleteSchoolModal from "@/src/components/ui/DeleteSchoolModal";
import { Skeleton } from "@/src/components/ui/Skeleton";
import StatusBadge from "@/src/components/ui/StatusBadge";
import { toastError } from "@/src/lib/api/errors";
import { OrgType, ORG_TYPE_LABEL } from "@/src/lib/api/types";
import type { ApiOrgType, ApiPaymentStatus, OrgItem } from "@/src/lib/api/types";
import { Routes } from "@/src/lib/routes";
import {
  useGetOrganisationsQuery,
  usePatchOrganisationMutation,
  useDeleteOrganisationMutation,
} from "@/src/Network/platformApi/organisations";
import dayjs from "@/src/lib/dayjs";

// ─── Static render data ───────────────────────────────────────────────────────

const TABLE_HEADINGS = ["School", "Category", "School status", "Payment window", "Payment", "Next due", ""] as const;

const typeOptions = [
  { value: "all", label: "All school types" },
  { value: OrgType.K12, label: ORG_TYPE_LABEL[OrgType.K12] },
  { value: OrgType.COLLEGE, label: ORG_TYPE_LABEL[OrgType.COLLEGE] },
];

const statusOptions = [
  { value: "all", label: "All statuses" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

const paymentOptions = [
  { value: "all", label: "All payments" },
  { value: "paid", label: "Paid" },
  { value: "unpaid", label: "Unpaid" },
  { value: "due_soon", label: "Due soon" },
  { value: "overdue", label: "Overdue" },
  { value: "not_configured", label: "Not configured" },
];

interface PendingToggle { school: OrgItem; nextActive: boolean }

const PAGE_LIMIT = 20;

const SchoolsList = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [payment, setPayment] = useState("all");
  const [page, setPage] = useState(1);
  const [pendingToggle, setPendingToggle] = useState<PendingToggle | null>(null);
  const [pendingDelete, setPendingDelete] = useState<OrgItem | null>(null);

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
    clearTimeout((handleSearch as unknown as { _t: ReturnType<typeof setTimeout> })._t);
    (handleSearch as unknown as { _t: ReturnType<typeof setTimeout> })._t = setTimeout(
      () => setDebouncedSearch(value),
      350,
    );
  };

  const queryParams = useMemo(() => ({
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
    ...(type !== "all" ? { orgType: type as ApiOrgType } : {}),
    ...(status !== "all" ? { status: status as "active" | "inactive" } : {}),
    ...(payment !== "all" ? { paymentStatus: payment as ApiPaymentStatus } : {}),
    page,
    limit: PAGE_LIMIT,
  }), [debouncedSearch, type, status, payment, page]);

  const { data, isLoading, isError } = useGetOrganisationsQuery(queryParams);
  const schools = data?.items ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_LIMIT));

  const [patchOrg] = usePatchOrganisationMutation();
  const [deleteOrg] = useDeleteOrganisationMutation();

  const confirmToggle = () => {
    if (!pendingToggle) return;
    const { school, nextActive } = pendingToggle;
    setPendingToggle(null);
    patchOrg({ id: school._id, body: { isActive: nextActive } })
      .unwrap()
      .then(() => toast.success(`${school.name} has been ${nextActive ? "activated" : "deactivated"}`))
      .catch((err) => toastError(err, { fallback: `Failed to update ${school.name}` }));
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    const school = pendingDelete;
    setPendingDelete(null);
    deleteOrg(school._id)
      .unwrap()
      .then(() => toast.success(`${school.name} has been deleted`))
      .catch((err) => toastError(err, { fallback: `Failed to delete ${school.name}` }));
  };

  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setType("all");
    setStatus("all");
    setPayment("all");
    setPage(1);
  };

  const locationLabel = (org: OrgItem) =>
    [org.state, org.country].filter(Boolean).join(", ") || "—";

  return (
    <div className="space-y-5">
      {/* Filters */}
      <div className="rounded-2xl border bg-card p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <SearchInput value={search} onChange={handleSearch} placeholder="Search school or location..." className="flex-1 [&_input]:h-11 [&_input]:rounded-xl" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 xl:w-auto">
            <Select options={typeOptions} value={typeOptions.find((o) => o.value === type)} onChange={(o) => { setType(o?.value ?? "all"); setPage(1); }} placeholder="School type" />
            <Select options={statusOptions} value={statusOptions.find((o) => o.value === status)} onChange={(o) => { setStatus(o?.value ?? "all"); setPage(1); }} placeholder="Status" />
            <Select options={paymentOptions} value={paymentOptions.find((o) => o.value === payment)} onChange={(o) => { setPayment(o?.value ?? "all"); setPage(1); }} placeholder="Payment" />
          </div>
          <Button type="button" variant="outline" onClick={clearFilters} className="h-11 gap-2 rounded-xl text-sm font-bold">
            <SlidersHorizontal className="h-4 w-4" />Reset
          </Button>
        </div>
      </div>

      {!isLoading && (
        <div className="flex items-center justify-between px-1">
          <p className="text-sm text-muted-foreground"><span className="font-bold text-foreground">{total}</span> schools found</p>
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground"><Filter className="h-4 w-4" />Filtered view</div>
        </div>
      )}

      {isLoading && (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-16 w-full rounded-2xl" />)}
        </div>
      )}

      {isError && (
        <div className="rounded-2xl border bg-card px-5 py-10 text-center">
          <p className="font-bold text-foreground">Failed to load schools</p>
          <p className="mt-1 text-sm text-muted-foreground">Check your connection and try refreshing.</p>
        </div>
      )}

      {/* Desktop table */}
      {!isLoading && !isError && schools.length > 0 && (
        <div className="hidden overflow-hidden rounded-2xl border bg-card shadow-sm md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px]">
              <thead className="border-b bg-muted/60">
                <tr>
                  {TABLE_HEADINGS.map((h) => (
                    <th key={h} className="px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {schools.map((school) => {
                  const isActive = school.isActive;
                  return (
                    <tr key={school._id} className="transition-colors hover:bg-muted/40">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-xs font-bold text-primary-700 dark:bg-primary-950/50 dark:text-primary-200">{school.shortName}</span>
                          <div>
                            <p className="text-sm font-bold text-foreground">{school.name}</p>
                            <p className="mt-1 text-xs text-muted-foreground">{locationLabel(school)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm font-medium text-foreground">{ORG_TYPE_LABEL[school.orgType]}</td>
                      <td className="px-5 py-4"><StatusBadge status={isActive ? "active" : "inactive"} /></td>
                      <td className="px-5 py-4 text-sm text-foreground">
                        {school.paymentWindow?.period ?? <span className="text-muted-foreground">—</span>}
                      </td>
                      <td className="px-5 py-4"><StatusBadge status={school.paymentStatus} /></td>
                      <td className="px-5 py-4 text-sm text-muted-foreground">
                        {school.paymentWindow?.dueAt ? dayjs(school.paymentWindow.dueAt).format("MMM D, YYYY") : "—"}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button type="button" variant="ghost" size="sm" onClick={() => setPendingToggle({ school, nextActive: !isActive })} className={`min-h-0 gap-1.5 px-2 py-1 text-xs font-bold hover:bg-transparent ${isActive ? "text-red-600 hover:text-red-700" : "text-emerald-600 hover:text-emerald-700"}`}>
                            <Power className="h-3.5 w-3.5" />{isActive ? "Deactivate" : "Activate"}
                          </Button>
                          <Button type="button" variant="ghost" size="sm" onClick={() => setPendingDelete(school)} className="min-h-0 gap-1.5 px-2 py-1 text-xs font-bold text-red-600 hover:bg-transparent hover:text-red-700">
                            <Trash2 className="h-3.5 w-3.5" />Delete
                          </Button>
                          <Link href={Routes.schoolDetail(school._id)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-muted-foreground hover:border-primary-500 hover:text-primary-600">
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Mobile cards */}
      {!isLoading && !isError && schools.length > 0 && (
        <div className="grid gap-4 md:hidden">
          {schools.map((school) => {
            const isActive = school.isActive;
            return (
              <div key={school._id} className="rounded-2xl border bg-card p-5 shadow-sm">
                <Link href={Routes.schoolDetail(school._id)}>
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-sm font-bold text-primary-700 dark:bg-primary-950/50 dark:text-primary-200">{school.shortName}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-bold text-foreground">{school.name}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{locationLabel(school)}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </Link>
                <div className="mt-4 grid grid-cols-2 gap-3 border-t pt-4">
                  <div><p className="text-xs text-muted-foreground">School status</p><div className="mt-2"><StatusBadge status={isActive ? "active" : "inactive"} /></div></div>
                  <div><p className="text-xs text-muted-foreground">Payment</p><div className="mt-2"><StatusBadge status={school.paymentStatus} /></div></div>
                  {school.paymentWindow?.period && (
                    <div className="col-span-2"><p className="text-xs text-muted-foreground">Payment window</p><p className="mt-1 text-sm font-medium text-foreground">{school.paymentWindow.period}</p></div>
                  )}
                </div>
                <div className="mt-3 flex items-center gap-4 border-t pt-3">
                  <Button type="button" variant="ghost" size="sm" onClick={() => setPendingToggle({ school, nextActive: !isActive })} className={`min-h-0 gap-1.5 px-0 py-1 text-xs font-bold hover:bg-transparent ${isActive ? "text-red-600 hover:text-red-700" : "text-emerald-600 hover:text-emerald-700"}`}>
                    <Power className="h-3.5 w-3.5" />{isActive ? "Deactivate school" : "Activate school"}
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={() => setPendingDelete(school)} className="min-h-0 gap-1.5 px-0 py-1 text-xs font-bold text-red-600 hover:bg-transparent hover:text-red-700">
                    <Trash2 className="h-3.5 w-3.5" />Delete school
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!isLoading && !isError && schools.length === 0 && (
        <div className="rounded-2xl border bg-card px-5 py-16 text-center">
          <Building2 className="mx-auto h-10 w-10 text-muted-foreground" />
          <h3 className="mt-4 font-bold text-foreground">No schools found</h3>
          <p className="mt-1 text-sm text-muted-foreground">Try changing or resetting your filters.</p>
        </div>
      )}

      {/* Pagination */}
      {!isLoading && !isError && totalPages > 1 && (
        <div className="flex items-center justify-between px-1">
          <p className="text-sm text-muted-foreground">
            Page <span className="font-bold text-foreground">{page}</span> of{" "}
            <span className="font-bold text-foreground">{totalPages}</span>
          </p>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="gap-1.5 rounded-xl"
            >
              <ChevronLeft className="h-4 w-4" />Prev
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="gap-1.5 rounded-xl"
            >
              Next<ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={Boolean(pendingToggle)}
        onClose={() => setPendingToggle(null)}
        onConfirm={confirmToggle}
        title={pendingToggle?.nextActive ? "Activate school" : "Deactivate school"}
        description={pendingToggle?.nextActive ? `This will reactivate ${pendingToggle.school.name} and restore access for all associated users.` : `This will deactivate ${pendingToggle?.school.name}. All associated users will lose access until the school is reactivated.`}
        confirmText={pendingToggle?.nextActive ? "Activate" : "Deactivate"}
        variant={pendingToggle?.nextActive ? "success" : "danger"}
      />
      <DeleteSchoolModal
        isOpen={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
        schoolName={pendingDelete?.name ?? ""}
      />
    </div>
  );
};

export default SchoolsList;
