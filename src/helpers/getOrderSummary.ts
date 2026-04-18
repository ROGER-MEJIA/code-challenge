type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  active: boolean;
};

type Order = {
  id: string;
  product: string;
  quantity: number;
  unitPrice: number;
};

type OrderSummary = {
  userId: string;
  fullName: string;
  email: string;
  isActive: boolean;
  orders: Array<Order & { total: number }>;
  totalSpent: number;
  orderCount: number;
};

export async function getOrderSummary(userId: string): Promise<OrderSummary> {
  const userResponse = await fetch(`/api/users/${userId}`);

  if (!userResponse.ok) {
    throw new Error(`Failed to fetch user: ${userResponse.status}`);
  }

  const user: User = await userResponse.json();

  const summary: OrderSummary = {
    userId: user.id,
    fullName: `${user.firstName} ${user.lastName}`,
    email: user.email,
    isActive: user.active,
    orders: [],
    totalSpent: 0,
    orderCount: 0,
  };

  if (!user.active) {
    return summary;
  }

  const ordersResponse = await fetch(`/api/users/${userId}/orders`);

  if (!ordersResponse.ok) {
    throw new Error(`Failed to fetch orders: ${ordersResponse.status}`);
  }

  const orders: Order[] = await ordersResponse.json();

  summary.orders = orders.map((order) => ({
    ...order,
    total: order.quantity * order.unitPrice,
  }));

  summary.totalSpent = summary.orders.reduce(
    (sum, order) => sum + order.total,
    0
  );
  summary.orderCount = summary.orders.length;

  return summary;
}
