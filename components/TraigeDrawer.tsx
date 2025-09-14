"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  
  DrawerTitle,
} from "@/components/ui/drawer";

interface Alert {
  id: string;
  customerId: string;
  txnId: string;
  riskScore: string;
  reasons: string[];
  status: string;
}

export function TriageDrawer({ alert }: { alert: Alert }) {
  const [open, setOpen] = useState(false);
  const [trace, setTrace] = useState<any[]>([]);
  const [decision, setDecision] = useState<string | null>(null);

  const handleStart = () => {
    const url = `http://localhost:8080/api/triage`;
    const evtSource = new EventSource(url + `?customerId=${alert.customerId}&suspectTxnId=${alert.txnId}`);

    evtSource.onmessage = (e) => {
      const data = JSON.parse(e.data);
      setTrace((prev) => [...prev, data]);

      if (data.event === "decision_finalized") {
        setDecision(data.decision);
        evtSource.close();
      }
    };

    evtSource.onerror = () => {
      evtSource.close();
    };
  };

  const handleFreeze = async () => {
    await fetch("http://localhost:8080/api/action/freeze-card", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cardId: alert.txnId }), // adjust mapping txn → card
    });
  };

  const handleDispute = async () => {
    await fetch("http://localhost:8080/api/action/open-dispute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        txnId: alert.txnId,
        reasonCode: "10.4",
        confirm: true,
      }),
    });
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Triage</Button>
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent className="p-4 space-y-4">
          <DrawerHeader>
            <DrawerTitle>Triage — {alert.txnId}</DrawerTitle>
            <p className="text-sm text-gray-500">Customer: {alert.customerId}</p>
          </DrawerHeader>

          <div className="space-y-2 max-h-64 overflow-y-auto border rounded p-2 bg-gray-50">
            {trace.map((step, idx) => (
              <div key={idx} className="text-sm font-mono">
                <span className="text-gray-500">{step.event}</span> → {step.status}
              </div>
            ))}
          </div>

          {decision && (
            <div className="p-2 border rounded bg-green-50">
              <strong>Decision:</strong> {decision}
            </div>
          )}

          <div className="flex gap-2">
            <Button onClick={handleStart}>Start Orchestration</Button>
            <Button variant="destructive" onClick={handleFreeze}>
              Freeze Card
            </Button>
            <Button variant="secondary" onClick={handleDispute}>
              Open Dispute
            </Button>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}
