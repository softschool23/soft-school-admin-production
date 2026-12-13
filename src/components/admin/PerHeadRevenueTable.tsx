import { Landmark, Percent, Wallet } from "lucide-react";
import {
  getPerHeadMetrics,
  PerHeadBilling,
  StudentFeeTransaction,
} from "@/src/lib/data/admin";
import { formatCurrency, formatPercent, cn } from "@/src/lib/utils";
import dayjs from "@/src/lib/dayjs";

interface PerHeadRevenueTableProps {
  billing: PerHeadBilling | null;
  transactions: StudentFeeTransaction[];
}

const headings = [
  "Period",
  "Active students",
  "Students paid",
  "Remaining",
  "Expected revenue",
  "SoftSchool share",
  "School share",
];

const PerHeadRevenueTable = ({ billing, transactions }: PerHeadRevenueTableProps) => {
  if (!billing) {
    return (
      <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <div className="border-b p-5 sm:p-6">
          <h2 className="text-lg font-bold text-foreground">Per-head collection</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            School-fee transactions by active students, with SoftSchool and school revenue split
          </p>
        </div>
        <div className="px-5 py-10 text-center text-sm text-muted-foreground">
          Per-head billing data is not yet available. This section will be populated once the
          academic invoice API integration is complete.
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="flex flex-col gap-4 border-b p-5 sm:p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-foreground">Per-head collection</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              School-fee transactions by active students, with SoftSchool and school revenue split
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-foreground">
              <Wallet className="h-3.5 w-3.5 text-primary-600" />
              {formatCurrency(billing.feePerStudent)} / student
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1.5 text-primary-700 dark:bg-primary-950/50 dark:text-primary-200">
              <Percent className="h-3.5 w-3.5" />
              SoftSchool {formatPercent(billing.softSchoolSharePercent)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
              <Landmark className="h-3.5 w-3.5" />
              School {formatPercent(billing.schoolSharePercent)}
            </span>
          </div>
        </div>
        <div className="flex h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="bg-primary-600"
            style={{ width: `${billing.softSchoolSharePercent}%` }}
          />
          <div
            className="bg-blue-500"
            style={{ width: `${billing.schoolSharePercent}%` }}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-270">
          <thead className="border-b bg-muted/60">
            <tr>
              {headings.map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {transactions.map((transaction) => {
              const metrics = getPerHeadMetrics(transaction, billing);

              return (
                <tr key={transaction.id}>
                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-foreground">{transaction.period}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Due {dayjs(transaction.dueDate).format("MMM D, YYYY")}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-foreground">
                      {transaction.activeStudents.toLocaleString()}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">Billing base</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-foreground">
                      {transaction.studentsPaid.toLocaleString()}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      {formatPercent(metrics.paidPercent)} paid
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-foreground">
                      {metrics.remainingStudents.toLocaleString()}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                      {formatPercent(metrics.remainingPercent)} remain
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-foreground">
                      {formatCurrency(metrics.expectedRevenue)}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatCurrency(metrics.collectedRevenue)} collected
                    </p>
                    <div className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className={cn("bg-emerald-500", metrics.paidPercent === 0 && "hidden")}
                        style={{ width: `${metrics.paidPercent}%` }}
                      />
                      <div
                        className={cn("bg-amber-400", metrics.remainingPercent === 0 && "hidden")}
                        style={{ width: `${metrics.remainingPercent}%` }}
                      />
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-foreground">
                      {formatCurrency(metrics.softSchoolExpected)}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-primary-600">
                      {formatPercent(billing.softSchoolSharePercent)} of expected
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatCurrency(metrics.softSchoolCollected)} collected
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-foreground">
                      {formatCurrency(metrics.schoolExpected)}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {formatPercent(billing.schoolSharePercent)} of expected
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatCurrency(metrics.schoolCollected)} collected
                    </p>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default PerHeadRevenueTable;
