"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import InsightsCard from "@/components/InsightsCard";
import TransactionsTable from "@/components/TransactionsTable";
import TriageDrawer from "@/components/TraigeDrawer";
import { Button } from "@/components/ui/button";

export default function CustomerPage() {
  const params = useParams();
  const customerId = params.id as string;
  const [selectedTxn, setSelectedTxn] = useState<string | null>(null);

  const [insights, setInsights] = useState<unknown>(null);
  const [transactions, setTransactions] = useState<unknown[]>([]);

  useEffect(() => {
    // Fetch Insights
    fetch(`http://localhost:8080/api/insights/${customerId}/summary`)
      .then((res) => res.json())
      .then(setInsights);

    // Fetch Transactions
    fetch(
      `http://localhost:8080/api/customer/${customerId}/transactions?page=0&size=20`
    )
      .then((res) => res.json())
      .then((data) => setTransactions(data.content || []));
  }, [customerId]);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Customer {customerId}</h1>

      {/* Insights */}
      <Card>
        <CardContent>
          {insights ? (
            <InsightsCard data={insights} />
          ) : (
            <p className="text-gray-500">Loading insights...</p>
          )}
        </CardContent>
      </Card>

      {/* Transactions */}
      <Card>
        <CardContent>
          <TransactionsTable
            data={transactions}
            onTriage={(txnId) => setSelectedTxn(txnId)}
          />
        </CardContent>
      </Card>

      {/* Triage actions */}
      {selectedTxn && (
        <TriageDrawer customerId={customerId} suspectTxnId={selectedTxn}>
          <Button variant="destructive">Triage Txn {selectedTxn}</Button>
        </TriageDrawer>
      )}
    </div>
  );
}
