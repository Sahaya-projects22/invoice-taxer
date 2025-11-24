import { StatsCard } from "@/components/stats-card";
import { InvoiceTable } from "@/components/invoice-table";
import { Button } from "@/components/ui/button";
import { DollarSign, FileText, Users, TrendingUp, Plus } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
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
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Overview of your financial activities
          </p>
        </div>
        <Link href="/invoices/new">
          <Button data-testid="button-create-invoice">
            <Plus className="h-4 w-4 mr-2" />
            Create Invoice
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Revenue"
          value="$45,231"
          description="Last 30 days"
          icon={DollarSign}
          trend={{ value: "12.5%", isPositive: true }}
        />
        <StatsCard
          title="Invoices"
          value="124"
          description="32 pending"
          icon={FileText}
        />
        <StatsCard
          title="Clients"
          value="48"
          description="Active clients"
          icon={Users}
          trend={{ value: "8", isPositive: true }}
        />
        <StatsCard
          title="Growth"
          value="+18.2%"
          description="vs last month"
          icon={TrendingUp}
          trend={{ value: "3.1%", isPositive: true }}
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent Invoices</h2>
          <Link href="/invoices">
            <Button variant="outline" size="sm" data-testid="button-view-all">
              View All
            </Button>
          </Link>
        </div>
        <InvoiceTable
          invoices={mockInvoices}
          onView={(id) => console.log('View invoice:', id)}
          onEdit={(id) => console.log('Edit invoice:', id)}
          onDelete={(id) => console.log('Delete invoice:', id)}
        />
      </div>
    </div>
  );
}
