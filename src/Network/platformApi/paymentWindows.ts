import platformApi from "./apiSlice";
import { tags } from "@/src/Network/tags";
import type {
  CreatePaymentWindowPayload,
  PaymentWindow,
  PaymentWindowListResponse,
} from "@/src/lib/api/types";

const paymentWindows = platformApi.injectEndpoints({
  endpoints: (builder) => ({
    getPaymentWindows: builder.query<
      PaymentWindowListResponse,
      { orgId: string; page?: number; limit?: number }
    >({
      query: ({ orgId, page = 1, limit = 20 }) => ({
        url: `/organisations/${orgId}/payment-windows`,
        params: { page, limit },
      }),
      providesTags: (result, error, { orgId }) => [
        { type: tags.PAYMENT_WINDOW, id: orgId },
      ],
    }),

    createPaymentWindow: builder.mutation<
      PaymentWindow,
      { orgId: string; body: CreatePaymentWindowPayload }
    >({
      query: ({ orgId, body }) => ({
        url: `/organisations/${orgId}/payment-windows`,
        method: "POST",
        body,
      }),
      invalidatesTags: (result, error, { orgId }) => [
        { type: tags.PAYMENT_WINDOW, id: orgId },
        { type: tags.ORGANISATION, id: orgId },
        { type: tags.ORGANISATION, id: "LIST" },
        { type: tags.ORGANISATION_OVERVIEW, id: "OVERVIEW" },
      ],
    }),

    patchPaymentWindowStatus: builder.mutation<
      PaymentWindow,
      { orgId: string; windowId: string; status: "paid" | "unpaid" }
    >({
      query: ({ orgId, windowId, status }) => ({
        url: `/organisations/${orgId}/payment-windows/${windowId}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: (result, error, { orgId }) => [
        { type: tags.PAYMENT_WINDOW, id: orgId },
        { type: tags.ORGANISATION, id: orgId },
        { type: tags.ORGANISATION, id: "LIST" },
        { type: tags.ORGANISATION_OVERVIEW, id: "OVERVIEW" },
      ],
    }),

    patchPaymentWindow: builder.mutation<
      PaymentWindow,
      { orgId: string; windowId: string; body: Partial<CreatePaymentWindowPayload> }
    >({
      query: ({ orgId, windowId, body }) => ({
        url: `/organisations/${orgId}/payment-windows/${windowId}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (result, error, { orgId }) => [
        { type: tags.PAYMENT_WINDOW, id: orgId },
        { type: tags.ORGANISATION, id: orgId },
        { type: tags.ORGANISATION, id: "LIST" },
        { type: tags.ORGANISATION_OVERVIEW, id: "OVERVIEW" },
      ],
    }),
  }),
});

export const {
  useGetPaymentWindowsQuery,
  useCreatePaymentWindowMutation,
  usePatchPaymentWindowStatusMutation,
  usePatchPaymentWindowMutation,
} = paymentWindows;
