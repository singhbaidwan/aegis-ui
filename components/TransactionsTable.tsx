"use client";

interface Transaction {
  id: string;
  cardId: string;
  merchant: string;
  mcc: string;
  amount: number;
  currency: string;
  ts: string; // ISO date
  status?: string;
}
import { Button } from "@/components/ui/button";

export default function TransactionsTable({
  data,
  onTriage,
}: {
  data: Transaction[];
  onTriage: (txnId: string) => void;
}) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Transactions</h2>
      <div className="overflow-x-auto rounded-md border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="px-4 py-2">Date</th>
              <th className="px-4 py-2">Merchant</th>
              <th className="px-4 py-2">Amount</th>
              <th className="px-4 py-2">Card</th>
              <th className="px-4 py-2">MCC</th>
              <th className="px-4 py-2">Status</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-2 text-center text-gray-500">
                  No transactions found
                </td>
              </tr>
            ) : (
              data.map((txn) => (
                <tr key={txn.id} className="border-t">
                  <td className="px-4 py-2">
                    {new Date(txn.ts).toLocaleString()}
                  </td>
                  <td className="px-4 py-2">{txn.merchant}</td>
                  <td className="px-4 py-2 font-mono">
                    {txn.amount < 0 ? (
                      <span className="text-red-600">
                        -₹{Math.abs(txn.amount)}
                      </span>
                    ) : (
                      <span className="text-green-600">₹{txn.amount}</span>
                    )}
                  </td>
                  <td className="px-4 py-2">{txn.cardId}</td>
                  <td className="px-4 py-2">{txn.mcc}</td>
                  <td className="px-4 py-2">{txn.status ?? "—"}</td>
                  <td className="p-2">
                    <Button size="sm" onClick={() => onTriage(txn.id)}>
                      Triage
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
