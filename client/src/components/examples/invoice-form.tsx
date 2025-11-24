import { InvoiceForm } from "../invoice-form";

const mockClients = [
  { id: "1", name: "Acme Corporation" },
  { id: "2", name: "TechStart Inc" },
  { id: "3", name: "Global Solutions" },
];

export default function InvoiceFormExample() {
  return (
    <div className="p-6">
      <InvoiceForm
        clients={mockClients}
        onSubmit={(data) => console.log('Invoice submitted:', data)}
      />
    </div>
  );
}
