import academicsApi from "./apiSlice";
import { tags } from "@/src/Network/tags";
import type { PortfolioParams, PortfolioResponse } from "@/src/lib/api/types";

const portfolio = academicsApi.injectEndpoints({
  endpoints: (builder) => ({
    getPortfolio: builder.query<PortfolioResponse, PortfolioParams>({
      query: (params) => ({
        url: "/dashboard/portfolio",
        params,
      }),
      providesTags: (result, error, { organisationType, organisationIds }) => [
        { type: tags.PORTFOLIO, id: `${organisationType}-${organisationIds ?? "all"}` },
      ],
    }),
  }),
});

export const { useGetPortfolioQuery } = portfolio;
