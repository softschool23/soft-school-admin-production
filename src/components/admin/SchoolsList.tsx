"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Filter, Power, SlidersHorizontal, Trash2 } from "lucide-react";
import { toast } from "sonner";
import Button from "@/src/components/forms/button";
import SearchInput from "@/src/components/forms/SearchInput";
import { Select } from "@/src/components/forms/Select";
import ConfirmModal from "@/src/components/ui/ConfirmModal";
import DeleteSchoolModal from "@/src/components/ui/DeleteSchoolModal";
import StatusBadge from "@/src/components/ui/StatusBadge";
import { School, SchoolStatus } from "@/src/lib/data/admin";
import dayjs from "@/src/lib/dayjs";

interface SchoolsListProps { schools: School[]; }

interface PendingToggle {
  school: School;
  nextStatus: SchoolStatus;
}

const typeOptions = [
  { value: "All", label: "All school types" },
  { value: "K-12", label: "K-12" },
  { value: "College", label: "College" },
];

const statusOptions = [
  { value: "All", label: "All statuses" },
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
];

const paymentOptions = [
  { value: "All", label: "All payments" },
  { value: "Paid", label: "Paid" },
  { value: "Unpaid", label: "Unpaid" },
];

const SchoolsList = ({ schools }: SchoolsListProps) => {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");
  const [payment, setPayment] = useState("All");
  const [statuses, setStatuses] = useState<Record<string, SchoolStatus>>(() =>
    Object.fromEntries(schools.map((s) => [s.id, s.status]))
  );
  const [pendingToggle, setPendingToggle] = useState<PendingToggle | null>(null);
  const [pendingDelete, setPendingDelete] = useState<School | null>(null);

  const requestToggle = (school: School) => {
    const nextStatus: SchoolStatus = statuses[school.id] === "Active" ? "Inactive" : "Active";
    setPendingToggle({ school, nextStatus });
  };

  const confirmToggle = () => {
    if (!pendingToggle) return;
    const { school, nextStatus } = pendingToggle;
    setStatuses((current) => ({ ...current, [school.id]: nextStatus }));
    toast.success(`${school.name} has been ${nextStatus === "Active" ? "activated" : "deactivated"}`);
    setPendingToggle(null);
  };

  const [deletedIds, setDeletedIds] = useState<Set<string>>(new Set());

  const confirmDelete = () => {
    if (!pendingDelete) return;
    setDeletedIds((current) => new Set(current).add(pendingDelete.id));
    toast.success(`${pendingDelete.name} has been deleted`);
    setPendingDelete(null);
  };

  const filteredSchools = useMemo(() => schools.filter((school) => {
    if (deletedIds.has(school.id)) return false;
    const matchesSearch = `${school.name} ${school.location}`.toLowerCase().includes(search.toLowerCase());
    const currentStatus = statuses[school.id];
    return matchesSearch && (type === "All" || school.type === type) && (status === "All" || currentStatus === status) && (payment === "All" || (payment === "Paid" ? school.paymentStatus === "Paid" : school.paymentStatus !== "Paid"));
  }), [deletedIds, payment, schools, search, status, statuses, type]);

  const clearFilters = () => { setSearch(""); setType("All"); setStatus("All"); setPayment("All"); };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border bg-card p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <SearchInput value={search} onChange={setSearch} placeholder="Search school or location..." className="flex-1 [&_input]:h-11 [&_input]:rounded-xl" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 xl:w-auto">
            <Select options={typeOptions} value={typeOptions.find((option) => option.value === type)} onChange={(option) => setType(option?.value ?? "All")} placeholder="School type" />
            <Select options={statusOptions} value={statusOptions.find((option) => option.value === status)} onChange={(option) => setStatus(option?.value ?? "All")} placeholder="Status" />
            <Select options={paymentOptions} value={paymentOptions.find((option) => option.value === payment)} onChange={(option) => setPayment(option?.value ?? "All")} placeholder="Payment" />
          </div>
          <Button type="button" variant="outline" onClick={clearFilters} className="h-11 gap-2 rounded-xl text-sm font-bold"><SlidersHorizontal className="h-4 w-4" />Reset</Button>
        </div>
      </div>

      <div className="flex items-center justify-between px-1"><p className="text-sm text-muted-foreground"><span className="font-bold text-foreground">{filteredSchools.length}</span> schools found</p><div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground"><Filter className="h-4 w-4" />Filtered view</div></div>

      <div className="hidden overflow-hidden rounded-2xl border bg-card shadow-sm md:block">
        <div className="overflow-x-auto"><table className="w-full min-w-[900px]"><thead className="border-b bg-muted/60"><tr>{["School", "Category", "Students", "School status", "Payment", "Next due", ""].map((heading) => <th key={heading} className="px-5 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{heading}</th>)}</tr></thead><tbody className="divide-y">
          {filteredSchools.map((school) => {
            const currentStatus = statuses[school.id];
            const isActive = currentStatus === "Active";
            return (
              <tr key={school.id} className="transition-colors hover:bg-muted/40">
                <td className="px-5 py-4"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-xs font-bold text-primary-700 dark:bg-primary-950/50 dark:text-primary-200">{school.shortName}</span><div><p className="text-sm font-bold text-foreground">{school.name}</p><p className="mt-1 text-xs text-muted-foreground">{school.location}</p></div></div></td>
                <td className="px-5 py-4 text-sm font-medium text-foreground">{school.type}</td>
                <td className="px-5 py-4 text-sm font-semibold text-foreground">{school.students.total.toLocaleString()}</td>
                <td className="px-5 py-4"><StatusBadge status={currentStatus} /></td>
                <td className="px-5 py-4"><StatusBadge status={school.paymentStatus} /></td>
                <td className="px-5 py-4 text-sm text-muted-foreground">{dayjs(school.nextDueDate).format("MMM D, YYYY")}</td>
                <td className="px-5 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button type="button" variant="ghost" size="sm" onClick={() => requestToggle(school)} aria-label={isActive ? `Deactivate ${school.name}` : `Activate ${school.name}`} className={`min-h-0 gap-1.5 px-2 py-1 text-xs font-bold hover:bg-transparent ${isActive ? "text-red-600 hover:text-red-700" : "text-emerald-600 hover:text-emerald-700"}`}><Power className="h-3.5 w-3.5" />{isActive ? "Deactivate" : "Activate"}</Button>
                    <Button type="button" variant="ghost" size="sm" onClick={() => setPendingDelete(school)} aria-label={`Delete ${school.name}`} className="min-h-0 gap-1.5 px-2 py-1 text-xs font-bold text-red-600 hover:bg-transparent hover:text-red-700"><Trash2 className="h-3.5 w-3.5" />Delete</Button>
                    <Link href={`/schools/${school.id}`} aria-label={`View ${school.name}`} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-muted-foreground hover:border-primary-500 hover:text-primary-600"><ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody></table></div>
      </div>

      <div className="grid gap-4 md:hidden">
        {filteredSchools.map((school) => {
          const currentStatus = statuses[school.id];
          const isActive = currentStatus === "Active";
          return (
            <div key={school.id} className="rounded-2xl border bg-card p-5 shadow-sm">
              <Link href={`/schools/${school.id}`}><div className="flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-sm font-bold text-primary-700 dark:bg-primary-950/50 dark:text-primary-200">{school.shortName}</span><div className="min-w-0 flex-1"><p className="truncate font-bold text-foreground">{school.name}</p><p className="mt-1 text-xs text-muted-foreground">{school.location}</p></div><ArrowRight className="h-4 w-4 text-muted-foreground" /></div></Link>
              <div className="mt-4 grid grid-cols-2 gap-3 border-t pt-4">
                <div><p className="text-xs text-muted-foreground">School status</p><div className="mt-2"><StatusBadge status={currentStatus} /></div></div>
                <div><p className="text-xs text-muted-foreground">Payment</p><div className="mt-2"><StatusBadge status={school.paymentStatus} /></div></div>
              </div>
              <div className="mt-3 border-t pt-3 flex items-center gap-4">
                <Button type="button" variant="ghost" size="sm" onClick={() => requestToggle(school)} className={`min-h-0 gap-1.5 px-0 py-1 text-xs font-bold hover:bg-transparent ${isActive ? "text-red-600 hover:text-red-700" : "text-emerald-600 hover:text-emerald-700"}`}><Power className="h-3.5 w-3.5" />{isActive ? "Deactivate school" : "Activate school"}</Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => setPendingDelete(school)} className="min-h-0 gap-1.5 px-0 py-1 text-xs font-bold text-red-600 hover:bg-transparent hover:text-red-700"><Trash2 className="h-3.5 w-3.5" />Delete school</Button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredSchools.length === 0 && <div className="rounded-2xl border bg-card px-5 py-16 text-center"><Building2 className="mx-auto h-10 w-10 text-muted-foreground" /><h3 className="mt-4 font-bold text-foreground">No schools found</h3><p className="mt-1 text-sm text-muted-foreground">Try changing or resetting your filters.</p></div>}

      <ConfirmModal
        isOpen={Boolean(pendingToggle)}
        onClose={() => setPendingToggle(null)}
        onConfirm={confirmToggle}
        title={pendingToggle?.nextStatus === "Active" ? "Activate school" : "Deactivate school"}
        description={pendingToggle?.nextStatus === "Active" ? `This will reactivate ${pendingToggle?.school.name} and restore access for all associated users.` : `This will deactivate ${pendingToggle?.school.name}. All associated users will lose access until the school is reactivated.`}
        confirmText={pendingToggle?.nextStatus === "Active" ? "Activate" : "Deactivate"}
        variant={pendingToggle?.nextStatus === "Active" ? "success" : "danger"}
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
