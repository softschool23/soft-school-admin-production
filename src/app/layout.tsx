import type { Metadata } from "next";
import { Toaster } from "sonner";
import QueryProvider from "@/src/components/providers/QueryProvider";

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
        <QueryProvider>
          <Toaster />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
};

export default RootLayout;
