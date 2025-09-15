"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

interface InsightsData {
  topMerchants: { merchant: string; total: number }[];
  categories: { category: string; mcc: string; total: number }[];
  monthlyTrend: { month: string; total: number }[];
}

export default function InsightsCard({ data }: { data: InsightsData }) {
  // Map API response into chart-friendly shape
  const merchants = data.topMerchants.map((m) => ({
    merchant: m.merchant,
    spend: m.total,
  }));

  const categories = data.categories.map((c) => ({
    category: c.category,
    spend: c.total,
  }));

  const monthly = data.monthlyTrend.map((t) => ({
    month: t.month,
    spend: t.total,
  }));

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Insights & Reports</h2>

      {/* Top Merchants */}
      <div>
        <h3 className="text-sm font-medium mb-2">Top Merchants</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={merchants}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="merchant" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="spend" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-sm font-medium mb-2">Categories</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={categories}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="spend" fill="#16a34a" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Monthly Trend */}
      <div>
        <h3 className="text-sm font-medium mb-2">Monthly Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={monthly}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="spend" stroke="#dc2626" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
