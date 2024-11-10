import { configureStore } from "@reduxjs/toolkit";
import api from "network/apiSlice";

export const Store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});
