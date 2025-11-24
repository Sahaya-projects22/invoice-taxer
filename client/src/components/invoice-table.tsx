import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, Eye, MoreHorizontal, Pencil, Trash2, FileSpreadsheet } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { InvoicePDF } from "./invoice-pdf";
import { exportInvoiceToExcel } from "@/lib/excel-export";
import { Link } from "wouter";

export interface Invoice {
  id: string;
  number: string;
  client: string;
  clientCompany?: string;
  clientEmail?: string;
  date: string;
  dueDate: string;
  amount: number;
  status: "draft" | "sent" | "paid" | "overdue";
  lineItems?: Array<{
    description: string;
    quantity: number;
    price: number;
  }>;
  taxRate?: number;
  notes?: string;
}

interface InvoiceTableProps {
  invoices: Invoice[];
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const statusColors = {
  draft: "secondary",
  sent: "default",
  paid: "default",
  overdue: "destructive",
} as const;

export function InvoiceTable({ invoices, onView, onEdit, onDelete }: InvoiceTableProps) {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getInvoiceData = (invoice: Invoice) => {
    return {
      invoiceNumber: invoice.number,
      date: invoice.date,
      dueDate: invoice.dueDate,
      clientName: invoice.client,
      clientCompany: invoice.clientCompany || invoice.client,
      clientEmail: invoice.clientEmail || `contact@${invoice.client.toLowerCase().replace(/\s+/g, '')}.com`,
      lineItems: invoice.lineItems || [
        { description: "Services rendered", quantity: 1, price: invoice.amount },
      ],
      taxRate: invoice.taxRate || 0,
      notes: invoice.notes,
    };
  };

  const handleExcelDownload = (invoice: Invoice) => {
    exportInvoiceToExcel(getInvoiceData(invoice));
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[120px]">Invoice #</TableHead>
            <TableHead>Client</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-[80px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                No invoices found.
              </TableCell>
            </TableRow>
          ) : (
            invoices.map((invoice) => (
              <TableRow
                key={invoice.id}
                onMouseEnter={() => setHoveredRow(invoice.id)}
                onMouseLeave={() => setHoveredRow(null)}
                data-testid={`row-invoice-${invoice.id}`}
              >
                <TableCell className="font-medium" data-testid={`text-number-${invoice.id}`}>
                  {invoice.number}
                </TableCell>
                <TableCell data-testid={`text-client-${invoice.id}`}>{invoice.client}</TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(invoice.date)}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(invoice.dueDate)}
                </TableCell>
                <TableCell className="text-right font-semibold tabular-nums" data-testid={`text-amount-${invoice.id}`}>
                  {formatCurrency(invoice.amount)}
                </TableCell>
                <TableCell>
                  <Badge variant={statusColors[invoice.status]} data-testid={`badge-status-${invoice.id}`}>
                    {invoice.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        data-testid={`button-actions-${invoice.id}`}
                      >
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Actions</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/invoices/${invoice.id}`} className="flex items-center cursor-pointer" data-testid={`button-view-${invoice.id}`}>
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onEdit?.(invoice.id)}
                        data-testid={`button-edit-${invoice.id}`}
                      >
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <PDFDownloadLink
                          document={<InvoicePDF data={getInvoiceData(invoice)} />}
                          fileName={`${invoice.number}.pdf`}
                          className="flex items-center w-full cursor-pointer"
                          data-testid={`button-download-pdf-${invoice.id}`}
                        >
                          {({ loading }) => (
                            <>
                              <Download className="mr-2 h-4 w-4" />
                              {loading ? "Generating..." : "Download PDF"}
                            </>
                          )}
                        </PDFDownloadLink>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleExcelDownload(invoice)}
                        data-testid={`button-download-excel-${invoice.id}`}
                      >
                        <FileSpreadsheet className="mr-2 h-4 w-4" />
                        Download Excel
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => onDelete?.(invoice.id)}
                        className="text-destructive"
                        data-testid={`button-delete-${invoice.id}`}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
