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
