import DashboardCount from "components/DashboardCount";

const Card = () => {
  return (
    <div className="flex flex-col md:flex-row gap-6 flex-wrap ">
      <DashboardCount
        title="Admission"
        count={0}
        bgColor="bg-[blue]"
        textColor="text-blue-500"
      />

      <DashboardCount
        title="Academics"
        count={0}
        bgColor="bg-[green]"
        textColor="text-green-500"
      />

      <DashboardCount
        title="Both"
        count={0}
        bgColor="bg-[orange]"
        textColor="text-orange-500"
      />
    </div>
  );
};

export default Card;
