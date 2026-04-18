import React from 'react';
import useOrderSummary from '../hooks/useOrderSummary';

type Props = { userId: string };

function OrderSummary({ userId }: Readonly<Props>) {
  const { error, loading, summary } = useOrderSummary(userId);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!summary) return null;

  return (
    <div>
      <h1>{summary.fullName}</h1>
      <p>{summary.email}</p>
      <p>Status: {summary.isActive ? 'Active' : 'Inactive'}</p>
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

const OrderSummaryMemo = React.memo(OrderSummary);

export default OrderSummaryMemo;
