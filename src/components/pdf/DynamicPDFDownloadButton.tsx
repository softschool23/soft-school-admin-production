"use client";

import dynamic from "next/dynamic";

// @react-pdf/renderer cannot run on the server — disable SSR entirely
const DynamicPDFDownloadButton = dynamic(
  () => import("@/src/components/pdf/PDFDownloadButton"),
  {
    ssr: false,
    loading: () => (
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
        Loading...
      </span>
    ),
  },
);

export default DynamicPDFDownloadButton;
