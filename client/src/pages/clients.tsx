import { useState } from "react";
import { ClientTable } from "@/components/client-table";
import { ClientForm } from "@/components/client-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, FileSpreadsheet } from "lucide-react";
import { exportClientsToExcel } from "@/lib/excel-export";

export default function Clients() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);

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
    {
      id: "4",
      name: "Emily Davis",
      email: "emily@designstudio.com",
      company: "Design Studio",
      phone: "+1 (555) 456-7890",
      totalInvoices: 5,
      totalAmount: 12400.00,
    },
  ];

  const filteredClients = mockClients.filter((client) => {
    return (
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleExportToExcel = () => {
    exportClientsToExcel({
      clients: filteredClients,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Clients</h1>
          <p className="text-muted-foreground mt-1">
            Manage your client information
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
          <Button onClick={() => setIsFormOpen(true)} data-testid="button-add-client">
            <Plus className="h-4 w-4 mr-2" />
            Add Client
          </Button>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search clients..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
          data-testid="input-search"
        />
      </div>

      <ClientTable
        clients={filteredClients}
        onEdit={(id) => console.log('Edit client:', id)}
        onDelete={(id) => console.log('Delete client:', id)}
        onEmail={(id) => console.log('Email client:', id)}
      />

      <ClientForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={(data) => console.log('Client submitted:', data)}
      />
    </div>
  );
}
