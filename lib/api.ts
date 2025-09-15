export async function fetchCustomerTransactions(customerId: string) {
  const res = await fetch(`http://localhost:8080/api/customer/${customerId}/transactions`);
  return res.json();
}

export async function fetchInsights(customerId: string) {
  const res = await fetch(`http://localhost:8080/api/insights/${customerId}/summary`);
  return res.json();
}

export async function freezeCard(cardId: string) {
  const res = await fetch("http://localhost:8080/api/action/freeze-card", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cardId }),
  });
  return res.json();
}

export function startTriageStream(
  customerId: string,
  suspectTxnId: string,
  onEvent: (event: any) => void,
  onComplete: () => void
) {
  const url = "http://localhost:8080/api/triage";
  const eventSource = new EventSource(url, {
    withCredentials: false,
  });

  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customerId, suspectTxnId }),
  }).then(async (res) => {
    if (!res.body) return;
    const reader = res.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value, { stream: true });

      chunk.split("\n\n").forEach((part) => {
        if (part.startsWith("data:")) {
          try {
            const json = JSON.parse(part.replace("data:", "").trim());
            onEvent(json);
          } catch (e) {
            console.error("Failed to parse SSE chunk", e, part);
          }
        }
      });
    }
    onComplete();
  });

  return () => {
    eventSource.close();
  };
}

