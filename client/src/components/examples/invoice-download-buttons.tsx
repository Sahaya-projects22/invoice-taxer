import { InvoiceDownloadButtons } from "../invoice-download-buttons";

const mockInvoiceData = {
  invoiceNumber: "INV-001",
  date: "2024-11-20",
  dueDate: "2024-12-20",
  clientName: "John Smith",
  clientCompany: "Acme Corporation",
  clientEmail: "john@acme.com",
  clientAddress: "123 Business St, Suite 100, New York, NY 10001",
  lineItems: [
    { description: "Web Development Services", quantity: 40, price: 125 },
    { description: "UI/UX Design", quantity: 20, price: 150 },
    { description: "Consulting", quantity: 5, price: 200 },
  ],
  taxRate: 10,
  notes: "Payment is due within 30 days. Late payments may incur additional fees.",
  companyName: "FinanceFlow",
  companyEmail: "hello@financeflow.com",
  companyPhone: "+1 (555) 000-0000",
  companyAddress: "456 Business Ave, Suite 200, San Francisco, CA 94105",
};

export default function InvoiceDownloadButtonsExample() {
  return (
    <div className="p-6 space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Default</h3>
        <InvoiceDownloadButtons invoiceData={mockInvoiceData} />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2">Outline Variant</h3>
        <InvoiceDownloadButtons invoiceData={mockInvoiceData} variant="outline" />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2">Small Size</h3>
        <InvoiceDownloadButtons invoiceData={mockInvoiceData} size="sm" />
      </div>
    </div>
  );
}
