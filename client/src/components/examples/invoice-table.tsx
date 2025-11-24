import { InvoiceTable } from "../invoice-table";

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
];

export default function InvoiceTableExample() {
  return (
    <div className="p-6">
      <InvoiceTable
        invoices={mockInvoices}
        onView={(id) => console.log('View invoice:', id)}
        onEdit={(id) => console.log('Edit invoice:', id)}
        onDelete={(id) => console.log('Delete invoice:', id)}
      />
    </div>
  );
}
