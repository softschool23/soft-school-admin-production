import { create } from "zustand";

type DownloadStatus = "idle" | "requesting" | "polling" | "completed" | "failed";

interface ResultDownloadState {
  downloadStatus: DownloadStatus;
  progress: number;
  fileUrl?: string;
  error?: string;
  setDownloadStatus: (downloadStatus: DownloadStatus) => void;
  setProgress: (progress: number) => void;
  complete: (fileUrl: string) => void;
  fail: (error: string) => void;
  reset: () => void;
}

const initialState = {
  downloadStatus: "idle" as const,
  progress: 0,
  fileUrl: undefined,
  error: undefined,
};

export const useResultDownloadStore = create<ResultDownloadState>((set) => ({
  ...initialState,
  setDownloadStatus: (downloadStatus) => set({ downloadStatus }),
  setProgress: (progress) => set({ progress }),
  complete: (fileUrl) => set({ downloadStatus: "completed", progress: 100, fileUrl, error: undefined }),
  fail: (error) => set({ downloadStatus: "failed", error }),
  reset: () => set(initialState),
}));
