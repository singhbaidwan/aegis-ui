"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { TriageDrawer } from "@/components/TraigeDrawer";

interface Alert {
  id: string;
  customerId: string;
  txnId: string;
  cardId: string;
  riskScore: string;
  reasons: string[];
  status: string;
}

export function FraudTable() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    // TODO: Replace with real backend API
    fetch("http://localhost:8080/api/alerts")
      .then((res) => res.json())
      .then(setAlerts)
      .catch(() =>
        setAlerts([
          {
            id: "alert_001",
            customerId: "cust_017",
            txnId: "txn_01001",
            cardId: "card_093",
            riskScore: "HIGH",
            reasons: ["Geo-velocity", "Device change"],
            status: "OPEN",
          },
        ])
      );
  }, []);

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-4">Fraud Triage Queue</h2>
      <div className="overflow-x-auto rounded-md border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="px-4 py-2">Txn ID</th>
              <th className="px-4 py-2">Customer</th>
              <th className="px-4 py-2">Risk</th>
              <th className="px-4 py-2">Reasons</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((a) => (
              <tr key={a.id} className="border-t">
                <td className="px-4 py-2 font-mono">{a.txnId}</td>
                <td className="px-4 py-2">{a.customerId}</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      a.riskScore === "HIGH"
                        ? "bg-red-100 text-red-600"
                        : a.riskScore === "MEDIUM"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {a.riskScore}
                  </span>
                </td>
                <td className="px-4 py-2">{a.reasons.join(", ")}</td>
                <td className="px-4 py-2">{a.status}</td>
                <td className="px-4 py-2">
                  <TriageDrawer alert={a} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
