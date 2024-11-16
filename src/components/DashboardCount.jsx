import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const DashboardCount = ({ bgColor = "", title = "", count, loading }) => {
  if (loading) {
    return (
      <div className="flex md:flex-1">
        <Skeleton
          count={1}
          height={120}
          width={600}
          containerClassName="w-[250px] sm:w-full"
        />
      </div>
    );
  }
  return (
    <div
      className={`${bgColor} h-[97px]  flex md:flex-1 hover:shadow-lg shadow-md`}
    >
      <div className="h-[95px] bg-white flex flex-col flex-1 p-3">
        <div>
          <span className="sm:text-[12px]">{title} </span>
        </div>
        <div className="mt-[14px] font-bold">
          <span>{count} </span>
        </div>
      </div>
    </div>
  );
};

export default DashboardCount;
