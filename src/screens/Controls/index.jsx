import MainLayout from "components/layout/MainLayout";
import Table from "./view/Table";
import Card from "./view/Card";

const Controls = () => {
  const data = [
    { name: "Mas academy", admission: true, academics: true },
    { name: "Nobel academy", admission: true, academics: true },
    { name: "Flying colors academy", admission: true, academics: true },
    { name: "Nobel academy", admission: true, academics: true },
    { name: "Nobel academy", admission: true, academics: true },
    { name: "Nobel academy", admission: true, academics: true },
    { name: "Nobel academy", admission: true, academics: true },
    { name: "Nobel academy", admission: true, academics: true },
    { name: "Nobel academy", admission: true, academics: true },
    { name: "Nobel academy", admission: true, academics: false },
  ];

  return (
    <MainLayout>
      <div className="flex flex-col gap-14">
        <Card />

        <Table data={data} />
      </div>
    </MainLayout>
  );
};

export default Controls;
