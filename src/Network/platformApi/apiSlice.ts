import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";
import { tags } from "@/src/Network/tags";

const ACCESS_TOKEN_KEY = "ss_access_token";
const REFRESH_TOKEN_KEY = "ss_refresh_token";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_PLATFORM_API_URL,
  prepareHeaders: (headers) => {
    const token = Cookies.get(ACCESS_TOKEN_KEY);
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

/**
 * Mirrors school-web-app's baseQueryWithReauth pattern.
 * On 403: attempt token refresh, store new tokens, retry the original request once.
 * On 401 or failed refresh: clear cookies and redirect to login.
 */
const baseQueryWithReauth: typeof baseQuery = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result?.error?.status === 403) {
    const refreshToken = Cookies.get(REFRESH_TOKEN_KEY);

    const refreshResult = await baseQuery(
      {
        url: "/auth/refresh-token",
        method: "POST",
        body: { refreshToken },
      },
      api,
      extraOptions,
    );

    if (refreshResult?.data) {
      const { accessToken, refreshToken: newRefresh } = refreshResult.data as {
        accessToken: string;
        refreshToken: string;
      };
      Cookies.set(ACCESS_TOKEN_KEY, accessToken, { expires: 7, sameSite: "strict" });
      Cookies.set(REFRESH_TOKEN_KEY, newRefresh, { expires: 7, sameSite: "strict" });

      // Retry original request with the new token in place
      result = await baseQuery(args, api, extraOptions);
    } else {
      Cookies.remove(ACCESS_TOKEN_KEY);
      Cookies.remove(REFRESH_TOKEN_KEY);
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }
  }

  if (result?.error?.status === 401) {
    Cookies.remove(ACCESS_TOKEN_KEY);
    Cookies.remove(REFRESH_TOKEN_KEY);
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  }

  return result;
};

const platformApi = createApi({
  reducerPath: "platformApi",
  baseQuery: baseQueryWithReauth,
  refetchOnReconnect: true,
  refetchOnFocus: false,
  tagTypes: Object.values(tags),
  endpoints: () => ({}),
});

export default platformApi;
export { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY };
