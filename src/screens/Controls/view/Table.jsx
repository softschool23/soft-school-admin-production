import { useState } from "react";

import CustomSearch from "components/CustomSearch";
import { useGetSchoolsQuery } from "network/schools";

import {
  TableWrapper,
  THead,
  TRow,
  TableLoader,
  TableNoData,
} from "components/table";

import Switch from "components/Switch";

const Table = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const handleSearch = (text) => {
    if (text.length >= 3 || text === "") {
      setSearch(text);
    }
  };

  const schoolState = useGetSchoolsQuery({ page: 1, search });

  return (
    <div>
      <div className="flex justify-between sm:flex-col mb-[20px] bg-white p-3">
        <CustomSearch
          className="w-[40%] sm:w-[100%] text-[14px]  "
          placeholderText="Search by schools name"
          handleChange={(e) => handleSearch(e.target.value)}
        />
      </div>
      <TableWrapper>
        <table className="w-full">
          <THead className="w-full">
            <td className="flex justify-center py-5 min-w-[2%]">S/N</td>
            <td className="w-[50%] px-2">School Name</td>
            <td className="w-[34%] px-2">Admission</td>
            <td className="w-[14%] px-2">Academics</td>
          </THead>
          {!schoolState.isFetching ? (
            <tbody>
              {schoolState.data?.data?.length !== 0 ? (
                schoolState.data?.data?.map((school, index) => (
                  <TRow key={index}>
                    <td className="px-6 py-5">{index + 1}</td>
                    <td className="px-2">{school?.schoolName}</td>
                    <td className="px-2">
                      <Switch.Root
                        checked={school?.admission}
                        className="data-[state=checked]:bg-[#004586]"
                      >
                        <Switch.Thumb />
                      </Switch.Root>
                    </td>
                    <td className="px-2">
                      <Switch.Root
                        checked={school?.academics}
                        className="data-[state=checked]:bg-[#004586]"
                      >
                        <Switch.Thumb />
                      </Switch.Root>
                    </td>
                  </TRow>
                ))
              ) : (
                <TableNoData colSpan={4} />
              )}
            </tbody>
          ) : (
            <TableLoader colSpan={4} />
          )}
        </table>
      </TableWrapper>
    </div>
  );
};

export default Table;
