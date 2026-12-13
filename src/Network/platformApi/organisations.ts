import platformApi from "./apiSlice";
import { tags } from "@/src/Network/tags";
import type {
  OrgItem,
  OrgListParams,
  OverviewResponse,
  PaginatedResponse,
} from "@/src/lib/api/types";

const organisations = platformApi.injectEndpoints({
  endpoints: (builder) => ({
    getOrganisations: builder.query<PaginatedResponse<OrgItem>, OrgListParams>({
      query: (params = {}) => ({
        url: "/organisations",
        params: { view: "portal", ...params },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ _id }) => ({ type: tags.ORGANISATION, id: _id })),
              { type: tags.ORGANISATION, id: "LIST" },
            ]
          : [{ type: tags.ORGANISATION, id: "LIST" }],
    }),

    getOrganisationsOverview: builder.query<OverviewResponse, void>({
      query: () => "/organisations/overview",
      providesTags: [{ type: tags.ORGANISATION_OVERVIEW, id: "OVERVIEW" }],
    }),

    getOrganisation: builder.query<OrgItem, string>({
      query: (id) => `/organisations/${id}`,
      providesTags: (result, error, id) => [{ type: tags.ORGANISATION, id }],
    }),

    patchOrganisation: builder.mutation<
      OrgItem,
      { id: string; body: Partial<Pick<OrgItem, "isActive" | "name" | "shortName" | "email" | "phone">> }
    >({
      query: ({ id, body }) => ({
        url: `/organisations/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: tags.ORGANISATION, id },
        { type: tags.ORGANISATION, id: "LIST" },
        { type: tags.ORGANISATION_OVERVIEW, id: "OVERVIEW" },
      ],
    }),

    deleteOrganisation: builder.mutation<void, string>({
      query: (id) => ({
        url: `/organisations/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: tags.ORGANISATION, id },
        { type: tags.ORGANISATION, id: "LIST" },
        { type: tags.ORGANISATION_OVERVIEW, id: "OVERVIEW" },
      ],
    }),
  }),
});

export const {
  useGetOrganisationsQuery,
  useGetOrganisationsOverviewQuery,
  useGetOrganisationQuery,
  usePatchOrganisationMutation,
  useDeleteOrganisationMutation,
} = organisations;
