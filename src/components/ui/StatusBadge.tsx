import { cn } from "@/src/lib/utils";

interface StatusBadgeProps { status: string; }

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const success = ["Active", "Paid", "Accepted"].includes(status);
  const danger = ["Inactive", "Overdue"].includes(status);
  const warning = ["Unpaid", "Due soon", "Pending"].includes(status);
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold", success && "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300", danger && "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300", warning && "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300")}><span className="h-1.5 w-1.5 rounded-full bg-current" />{status}</span>;
};

export default StatusBadge;
