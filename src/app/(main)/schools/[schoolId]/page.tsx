import { notFound } from "next/navigation";
import SchoolDetail from "@/src/components/admin/SchoolDetail";
import { schools } from "@/src/lib/data/admin";

interface SchoolDetailPageProps { params: Promise<{ schoolId: string }>; }

const SchoolDetailPage = async ({ params }: SchoolDetailPageProps) => {
  const { schoolId } = await params;
  const school = schools.find((item) => item.id === schoolId);
  if (!school) notFound();
  return <SchoolDetail school={school} />;
};

export default SchoolDetailPage;
