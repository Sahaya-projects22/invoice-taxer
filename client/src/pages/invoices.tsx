import { useState } from "react";
import { InvoiceTable } from "@/components/invoice-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, FileSpreadsheet } from "lucide-react";
import { Link } from "wouter";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { exportInvoicesListToExcel } from "@/lib/excel-export";

export default function Invoices() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const mockInvoices = [
    {
      id: "1",
      number: "INV-001",
      client: "Acme Corporation",
      date: "2024-11-20",
      dueDate: "2024-12-20",
      amount: 5420.00,
      status: "paid" as const,
    },
    {
      id: "2",
      number: "INV-002",
      client: "TechStart Inc",
      date: "2024-11-22",
      dueDate: "2024-12-22",
      amount: 3250.50,
      status: "sent" as const,
    },
    {
      id: "3",
      number: "INV-003",
      client: "Global Solutions",
      date: "2024-11-15",
      dueDate: "2024-11-30",
      amount: 7890.00,
      status: "overdue" as const,
    },
    {
      id: "4",
      number: "INV-004",
      client: "Design Studio",
      date: "2024-11-24",
      dueDate: "2024-12-24",
      amount: 1200.00,
      status: "draft" as const,
    },
    {
      id: "5",
      number: "INV-005",
      client: "Marketing Agency",
      date: "2024-11-18",
      dueDate: "2024-12-18",
      amount: 4500.00,
      status: "paid" as const,
    },
  ];

  const filteredInvoices = mockInvoices.filter((invoice) => {
    const matchesSearch =
      invoice.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.client.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleExportToExcel = () => {
    exportInvoicesListToExcel({
      invoices: filteredInvoices.map(invoice => ({
        number: invoice.number,
        client: invoice.client,
        date: invoice.date,
        dueDate: invoice.dueDate,
        amount: invoice.amount,
        status: invoice.status,
      })),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Invoices</h1>
          <p className="text-muted-foreground mt-1">
            Manage and track all your invoices
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleExportToExcel}
            data-testid="button-export-excel"
          >
            <FileSpreadsheet className="h-4 w-4 mr-2" />
            Export to Excel
          </Button>
          <Link href="/invoices/new">
            <Button data-testid="button-create-invoice">
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search invoices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[180px]" data-testid="select-status-filter">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="sent">Sent</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="overdue">Overdue</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <InvoiceTable
        invoices={filteredInvoices}
        onView={(id) => console.log('View invoice:', id)}
        onEdit={(id) => console.log('Edit invoice:', id)}
        onDelete={(id) => console.log('Delete invoice:', id)}
      />
    </div>
  );
}
