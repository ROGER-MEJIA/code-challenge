export async function getOrderSummary(
  userId: string
): Promise<{
  userId: string;
  fullName: string;
  email: string;
  isActive: boolean;
  orders: {
    id: string;
    product: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
  totalSpent: number;
  orderCount: number;
}> {
  const userResponse: any = await fetch(`/api/users/${userId}`);

  if (!userResponse.ok) {
    throw new Error(`Failed to fetch user: ${userResponse.status}`);
  }

  const user = await userResponse.json();

  const summary: {
    userId: string;
    fullName: string;
    email: string;
    isActive: boolean;
    orders: {
      id: string;
      product: string;
      quantity: number;
      unitPrice: number;
      total: number;
    }[];
    totalSpent: number;
    orderCount: number;
  } = {
    userId: user.id,
    fullName: user.firstName + " " + user.lastName,
    email: user.email,
    isActive: user.active,
    orders: [],
    totalSpent: 0,
    orderCount: 0,
  };

  const addOrdersToSummary = ((orders: any) => {
    if (orders && orders.length > 0) {
      for (let i = 0; i < orders.length; i++) {
        const orderTotal = orders[i].quantity * orders[i].unitPrice;
        summary.orders.push({
          ...orders[i],
          total: orderTotal,
        });
        summary.totalSpent = summary.totalSpent + orderTotal;
      }
      summary.orderCount = orders.length;
    }
  })

  if (user.active && userId) {
    const ordersResponse = await fetch(`/api/users/${userId}/orders`);
    const hasValidResponse = ordersResponse && ordersResponse.ok;
    if (hasValidResponse) {
      const orders: any = await ordersResponse.json();
      addOrdersToSummary(orders);
    } else {
      throw new Error(
        `Failed to fetch orders: ${ordersResponse.status}`
      );
    }
  }

  return summary;
}
