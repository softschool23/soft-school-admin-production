import SchoolDetail from "@/src/components/admin/SchoolDetail";

interface SchoolDetailPageProps {
  params: Promise<{ schoolId: string }>;
}

const SchoolDetailPage = async ({ params }: SchoolDetailPageProps) => {
  const { schoolId } = await params;
  return <SchoolDetail schoolId={schoolId} />;
};

export default SchoolDetailPage;
