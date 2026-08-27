import { LucideIcon, TrendingUp } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  tone?: "teal" | "blue" | "violet" | "orange";
}

const tones = {
  teal: "bg-primary-50 text-primary-700 dark:bg-primary-950/50 dark:text-primary-200",
  blue: "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300",
  violet: "bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300",
  orange: "bg-orange-50 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300",
};

const StatCard = ({ label, value, detail, icon: Icon, tone = "teal" }: StatCardProps) => (
  <div className="rounded-2xl border bg-card p-5 shadow-sm">
    <div className="flex items-start justify-between gap-4">
      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tones[tone]}`}><Icon className="h-5 w-5" /></div>
      <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"><TrendingUp className="h-3 w-3" />This month</span>
    </div>
    <p className="mt-5 text-sm font-medium text-muted-foreground">{label}</p>
    <p className="mt-1 text-3xl font-bold tracking-tight text-foreground">{value}</p>
    <p className="mt-2 text-xs text-muted-foreground">{detail}</p>
  </div>
);

export default StatCard;
