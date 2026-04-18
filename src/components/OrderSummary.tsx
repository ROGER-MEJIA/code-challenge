import { useState, useEffect } from "react";
import { getOrderSummary } from "../helpers/getOrderSummary";

export function OrderSummary({ userId }: { userId: string }) {
  const [summary, setSummary] = useState<Awaited<
    ReturnType<typeof getOrderSummary>
  > | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    setLoading(true);
    setError(null);
    setSummary(null);

    getOrderSummary(userId)
      .then((data) => {
        if (isMounted) {
          setSummary(data);
        }
      })
      .catch((e: Error) => {
        if (isMounted) {
          setError(e.message);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [userId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!summary) return null;

  return (
    <div>
      <h1>{summary.fullName}</h1>
      <p>{summary.email}</p>
      <p>Status: {summary.isActive ? "Active" : "Inactive"}</p>
      <h2>Orders ({summary.orderCount})</h2>
      <ul>
        {summary.orders.map((order) => (
          <li key={order.id}>
            {order.product} — {order.quantity} x ${order.unitPrice} = ${order.total}
          </li>
        ))}
      </ul>
      <p>
        <strong>Total: ${summary.totalSpent}</strong>
      </p>
    </div>
  );
}
