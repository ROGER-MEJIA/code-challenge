import { Order } from '../types/Order';
import { OrderSummary } from '../types/OrderSummary';
import { UserResponse } from '../types/UserResponse';

export async function getOrderSummary(userId: string): Promise<OrderSummary> {
  const userResponse: UserResponse = await fetch(`/api/users/${userId}`);

  if (!userResponse.ok) {
    throw new Error(`Failed to fetch user: ${userResponse.status}`);
  }

  const user = await userResponse.json();

  const summary: OrderSummary = {
    userId: user.id,
    fullName: user.firstName + ' ' + user.lastName,
    email: user.email,
    isActive: user.active,
    orders: [],
    totalSpent: 0,
    orderCount: 0,
  };

  if (!user.active) {
    return summary;
  }

  if (!userId) {
    return summary;
  }

  const ordersResponse = await fetch(`/api/users/${userId}/orders`);

  if (!ordersResponse) {
    return summary;
  }

  if (!ordersResponse.ok) {
    throw new Error(`Failed to fetch orders: ${ordersResponse.status}`);
  }

  const orders: Order[] = await ordersResponse.json();

  if (!(orders && orders.length > 0)) {
    return summary;
  }

  for (let i = 0; i < orders.length; i++) {
    const orderTotal = orders[i].quantity * orders[i].unitPrice;
    summary.orders.push({
      ...orders[i],
      total: orderTotal,
    });
    summary.totalSpent = summary.totalSpent + orderTotal;
  }
  summary.orderCount = orders.length;

  return summary;
}
