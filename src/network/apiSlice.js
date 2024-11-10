import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { tags } from "utils/constants";

const api = createApi({
  refetchOnReconnect: true,
  refetchOnFocus: true,
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_BASE_URL,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("school_token");
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: () => ({}),
  tagTypes: [tags.SESSION_CONTROL_TAG],
});

export default api;
