import DashboardCount from "components/DashboardCount";
import { transformFeatures } from "utils";
import { useGetFeaturesQuery } from "network/schools";

const Card = () => {
  const { data, isLoading } = useGetFeaturesQuery({});

  const features = transformFeatures(data?.data);

  return (
    <div className="flex flex-col md:flex-row gap-6 flex-wrap">
      <DashboardCount
        loading={isLoading}
        title="Admission"
        count={features?.admission?.count}
        bgColor="bg-[blue]"
        textColor="text-blue-500"
      />

      <DashboardCount
        loading={isLoading}
        title="Academics"
        count={features?.academic?.count}
        bgColor="bg-[green]"
        textColor="text-green-500"
      />

      <DashboardCount
        loading={isLoading}
        title="Both"
        count={features?.both?.count}
        bgColor="bg-[orange]"
        textColor="text-orange-500"
      />
    </div>
  );
};

export default Card;
