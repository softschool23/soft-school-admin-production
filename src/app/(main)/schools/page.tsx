import SchoolsList from "@/src/components/admin/SchoolsList";
import { schools } from "@/src/lib/data/admin";

const SchoolsPage = () => (
  <div className="space-y-7">
    <div><p className="text-sm font-semibold text-primary-600">CLIENT MANAGEMENT</p><h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Schools</h1><p className="mt-2 text-sm text-muted-foreground sm:text-base">Manage every K-12 school and college on the Soft School platform.</p></div>
    <SchoolsList schools={schools} />
  </div>
);

export default SchoolsPage;
