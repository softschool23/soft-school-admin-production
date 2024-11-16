import MainLayout from "components/layout/MainLayout";
import Table from "./view/Table";
import Card from "./view/Card";

const Controls = () => {
  return (
    <MainLayout>
      <div className="flex flex-col gap-14">
        <Card />

        <Table />
      </div>
    </MainLayout>
  );
};

export default Controls;
