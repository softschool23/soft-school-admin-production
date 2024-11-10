import api from "./apiSlice";
import { tags } from "utils/constants";

const schools = api.injectEndpoints({
  endpoints: (builder) => ({
    getSchools: builder.query({
      query: ({ page, search }) => {
        const url = "/schools";

        const params = {};

        if (page !== undefined) {
          params.page = page;
        }

        if (search !== undefined && search !== "") {
          params.search = search;
        }

        return { url, params };
      },

      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({
                type: tags.SCHOOLS,
                id,
              })),
              { type: tags.SCHOOLS, id: "LIST" },
            ]
          : [{ type: tags.SCHOOLS, id: "LIST" }],
    }),
  }),
});

export const { useGetSchoolsQuery } = schools;
