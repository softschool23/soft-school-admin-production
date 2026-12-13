"use client";

import { Provider } from "react-redux";
import { store } from "@/src/store/store";

interface ApiProviderProps {
  children: React.ReactNode;
}

const AppApiProvider = ({ children }: ApiProviderProps) => (
  <Provider store={store}>{children}</Provider>
);

export default AppApiProvider;
