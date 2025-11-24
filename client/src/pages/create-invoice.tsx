import { InvoiceForm } from "@/components/invoice-form";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function CreateInvoice() {
  const mockClients = [
    { id: "1", name: "Acme Corporation" },
    { id: "2", name: "TechStart Inc" },
    { id: "3", name: "Global Solutions" },
    { id: "4", name: "Design Studio" },
    { id: "5", name: "Marketing Agency" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <Link href="/invoices">
          <Button variant="ghost" size="sm" className="mb-4" data-testid="button-back">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Invoices
          </Button>
        </Link>
        <h1 className="text-3xl font-semibold">Create New Invoice</h1>
        <p className="text-muted-foreground mt-1">
          Fill in the details to generate a new invoice
        </p>
      </div>

      <InvoiceForm
        clients={mockClients}
        onSubmit={(data) => {
          console.log('Invoice submitted:', data);
        }}
      />
    </div>
  );
}
