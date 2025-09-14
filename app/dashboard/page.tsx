import { KpiCard } from "@/components/KpiCard";
import { FraudTable } from "@/components/FraudTable";

export default async function DashboardPage() {
  // Fetch KPIs (global metrics API)
  const res = await fetch("http://localhost:8080/api/insights/metrics", { cache: "no-store" });
  const metrics = await res.json();

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Fraud Dashboard</h1>

      <div className="grid grid-cols-4 gap-4">
        <KpiCard title="Total Spend" value={`₹${metrics.totalSpend}`} />
        <KpiCard title="High-Risk Alerts" value={`${metrics.highRiskPct}%`} />
        <KpiCard title="Disputes Opened" value={metrics.disputes} />
        <KpiCard title="Avg Triage Time" value={`${metrics.avgTriageTime}s`} />
      </div>

      <FraudTable />
    </div>
  );
}
