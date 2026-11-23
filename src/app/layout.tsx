import type { Metadata } from "next";
import { Toaster } from "sonner";
import ReduxProvider from "@/src/components/providers/ReduxProvider";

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
        <ReduxProvider>
          <Toaster />
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
};

export default RootLayout;
