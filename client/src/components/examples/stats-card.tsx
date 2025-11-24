import { StatsCard } from "../stats-card";
import { DollarSign, FileText, Users, TrendingUp } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 p-6">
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
  );
}
