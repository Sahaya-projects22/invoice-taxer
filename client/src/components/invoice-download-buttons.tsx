import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, FileSpreadsheet } from "lucide-react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { InvoicePDF, InvoicePDFData } from "./invoice-pdf";
import { exportInvoiceToExcel, InvoiceExcelData } from "@/lib/excel-export";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface InvoiceDownloadButtonsProps {
  invoiceData: InvoicePDFData & InvoiceExcelData;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
}

export function InvoiceDownloadButtons({
  invoiceData,
  variant = "default",
  size = "default",
}: InvoiceDownloadButtonsProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleExcelDownload = () => {
    setIsDownloading(true);
    try {
      exportInvoiceToExcel(invoiceData);
    } finally {
      setTimeout(() => setIsDownloading(false), 1000);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant}
          size={size}
          disabled={isDownloading}
          data-testid="button-download-invoice"
        >
          <Download className="h-4 w-4 mr-2" />
          Download
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem asChild>
          <PDFDownloadLink
            document={<InvoicePDF data={invoiceData} />}
            fileName={`${invoiceData.invoiceNumber}.pdf`}
            className="flex items-center w-full cursor-pointer"
            data-testid="button-download-pdf"
          >
            {({ loading }) => (
              <>
                <Download className="mr-2 h-4 w-4" />
                {loading ? "Generating PDF..." : "Download PDF"}
              </>
            )}
          </PDFDownloadLink>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={handleExcelDownload}
          data-testid="button-download-excel"
        >
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          Download Excel
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
