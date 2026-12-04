import type { Metadata } from "next";
import { Toaster } from "sonner";
import AppApiProvider from "@/src/components/providers/ApiProvider";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Soft School Admin",
    template: "%s | Soft School",
  },
  description: "Soft School super administration portal",
};

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppApiProvider>
          <Toaster />
          {children}
        </AppApiProvider>
      </body>
    </html>
  );
};

export default RootLayout;
