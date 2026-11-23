import { configureStore } from "@reduxjs/toolkit";
import platformApi from "@/src/Network/platformApi/apiSlice";
import academicsApi from "@/src/Network/academicsApi/apiSlice";

export const store = configureStore({
  reducer: {
    [platformApi.reducerPath]: platformApi.reducer,
    [academicsApi.reducerPath]: academicsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      platformApi.middleware,
      academicsApi.middleware,
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
