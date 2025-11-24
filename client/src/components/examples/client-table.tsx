import { ClientTable } from "../client-table";

const mockClients = [
  {
    id: "1",
    name: "John Smith",
    email: "john@acme.com",
    company: "Acme Corporation",
    phone: "+1 (555) 123-4567",
    totalInvoices: 12,
    totalAmount: 45230.00,
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@techstart.io",
    company: "TechStart Inc",
    phone: "+1 (555) 234-5678",
    totalInvoices: 8,
    totalAmount: 28450.50,
  },
  {
    id: "3",
    name: "Michael Chen",
    email: "m.chen@global.com",
    company: "Global Solutions",
    phone: "+1 (555) 345-6789",
    totalInvoices: 15,
    totalAmount: 67890.00,
  },
];

export default function ClientTableExample() {
  return (
    <div className="p-6">
      <ClientTable
        clients={mockClients}
        onEdit={(id) => console.log('Edit client:', id)}
        onDelete={(id) => console.log('Delete client:', id)}
        onEmail={(id) => console.log('Email client:', id)}
      />
    </div>
  );
}
