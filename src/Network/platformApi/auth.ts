import platformApi from "./apiSlice";
import { tags } from "@/src/Network/tags";
import type { AuthTokens, LoginPayload, UserProfile } from "@/src/lib/api/types";

const auth = platformApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthTokens & { user: UserProfile }, LoginPayload>({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
      }),
      invalidatesTags: [tags.ME, tags.ORGANISATION, tags.ORGANISATION_OVERVIEW],
    }),

    refreshToken: builder.mutation<AuthTokens, { refreshToken: string }>({
      query: (body) => ({
        url: "/auth/refresh-token",
        method: "POST",
        body,
      }),
    }),

    getMe: builder.query<UserProfile, void>({
      query: () => "/users/me",
      providesTags: [tags.ME],
    }),

    logout: builder.mutation<void, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: [tags.ME],
    }),
  }),
});

export const {
  useLoginMutation,
  useRefreshTokenMutation,
  useGetMeQuery,
  useLogoutMutation,
} = auth;
