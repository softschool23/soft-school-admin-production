import { cn } from "@/src/lib/utils";

interface StatusBadgeProps { status: string; }

/** Map API snake_case values to display labels */
const LABEL: Record<string, string> = {
  not_configured: "Not configured",
  due_soon: "Due soon",
  paid: "Paid",
  unpaid: "Unpaid",
  overdue: "Overdue",
  active: "Active",
  inactive: "Inactive",
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const display = LABEL[status] ?? status;

  const success = ["Active", "Paid", "Accepted", "active", "paid"].includes(status);
  const danger = ["Inactive", "Overdue", "inactive", "overdue"].includes(status);
  const warning = ["Unpaid", "Due soon", "Pending", "unpaid", "due_soon"].includes(status);
  const muted = ["not_configured", "Not configured"].includes(status);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold",
        success && "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
        danger && "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300",
        warning && "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
        muted && "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {display}
    </span>
  );
};

export default StatusBadge;
