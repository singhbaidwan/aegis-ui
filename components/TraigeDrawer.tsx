"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

type TriageEvent = {
  event: string;
  data: any;
  id?: string;
};

export default function TriageDrawer({
  customerId,
  suspectTxnId,
}: {
  customerId: string;
  suspectTxnId: string;
}) {
  const [logs, setLogs] = useState<TriageEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(true);

  const startTriage = async () => {
    setLogs([]);
    setLoading(true);

    const res = await fetch("http://localhost:8080/api/triage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customerId, suspectTxnId }),
    });

    if (!res.body) return;

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      // Split into SSE messages
      const parts = buffer.split("\n\n");
      buffer = parts.pop() || "";

      for (const part of parts) {
        const lines = part.split("\n");
        let event = "message";
        let data: any = null;
        let id: string | undefined;

        for (const line of lines) {
          if (line.startsWith("event:")) {
            event = line.replace("event:", "").trim();
          } else if (line.startsWith("data:")) {
            try {
              data = JSON.parse(line.replace("data:", "").trim());
            } catch {
              data = line.replace("data:", "").trim();
            }
          } else if (line.startsWith("id:")) {
            id = line.replace("id:", "").trim();
          }
        }

        if (data) {
          setLogs((prev) => [...prev, { event, data, id }]);
        }
      }
    }

    setLoading(false);
  };

  if (!open) return null;

  return (
    <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-lg p-4 overflow-y-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold">Fraud Triage (Txn {suspectTxnId})</h2>
        <Button variant="ghost" onClick={() => setOpen(false)}>
          Close
        </Button>
      </div>

      <Button onClick={startTriage} disabled={loading} className="mb-4 w-full">
        {loading ? "Running..." : "Start Triage"}
      </Button>

      <div className="space-y-2 text-sm font-mono bg-gray-50 p-2 rounded max-h-[400px] overflow-y-auto">
        {logs.map((log, idx) => (
          <div key={idx} className="border-b pb-2">
            <p className="text-xs text-gray-500">event: {log.event}</p>
            <pre>{JSON.stringify(log.data, null, 2)}</pre>
          </div>
        ))}
      </div>
    </div>
  );
}
