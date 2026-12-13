"use client";

import Cookies from "js-cookie";
import { create } from "zustand";
import type { UserProfile } from "@/src/lib/api/types";

export const ACCESS_TOKEN_KEY = "ss_access_token";
export const REFRESH_TOKEN_KEY = "ss_refresh_token";

interface AuthState {
  user: UserProfile | null;
  accessToken: string | null;
  refreshToken: string | null;
  setAuth: (tokens: { accessToken: string; refreshToken: string }, user: UserProfile) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: Cookies.get(ACCESS_TOKEN_KEY) ?? null,
  refreshToken: Cookies.get(REFRESH_TOKEN_KEY) ?? null,

  setAuth: ({ accessToken, refreshToken }, user) => {
    Cookies.set(ACCESS_TOKEN_KEY, accessToken, { expires: 7, sameSite: "strict" });
    Cookies.set(REFRESH_TOKEN_KEY, refreshToken, { expires: 7, sameSite: "strict" });
    set({ accessToken, refreshToken, user });
  },

  clearAuth: () => {
    Cookies.remove(ACCESS_TOKEN_KEY);
    Cookies.remove(REFRESH_TOKEN_KEY);
    set({ accessToken: null, refreshToken: null, user: null });
  },
}));
