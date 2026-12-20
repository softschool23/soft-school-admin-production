"use client";

import { Download } from "lucide-react";
import { PDFDownloadLink, type DocumentProps } from "@react-pdf/renderer";
import type { ReactElement } from "react";

interface PDFDownloadButtonProps {
  document: ReactElement<DocumentProps>;
  fileName: string;
  label: string;
  className?: string;
}

const PDFDownloadButton = ({ document, fileName, label, className }: PDFDownloadButtonProps) => (
  <PDFDownloadLink
    document={document}
    fileName={fileName}
    className={className}
  >
    {({ loading }) => (
      <span className="inline-flex items-center gap-1.5">
        <Download className="h-3.5 w-3.5" />
        {loading ? "Preparing..." : label}
      </span>
    )}
  </PDFDownloadLink>
);

export default PDFDownloadButton;
