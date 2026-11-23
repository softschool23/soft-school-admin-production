import platformApi from "./apiSlice";
import { tags } from "@/src/Network/tags";
import type { Plan } from "@/src/lib/api/types";

const plans = platformApi.injectEndpoints({
  endpoints: (builder) => ({
    getPlans: builder.query<Plan[], void>({
      query: () => "/plans",
      providesTags: [{ type: tags.PLAN, id: "LIST" }],
    }),
  }),
});

export const { useGetPlansQuery } = plans;
