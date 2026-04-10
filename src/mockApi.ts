const routes: Record<string, unknown> = {
  "/api/users/1": {
    id: "1",
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    active: true,
  },
  "/api/users/1/orders": [
    { id: "o1", product: "Widget", quantity: 2, unitPrice: 10 },
    { id: "o2", product: "Gadget", quantity: 1, unitPrice: 25 },
    { id: "o3", product: "Gizmo", quantity: 3, unitPrice: 15 },
  ],
};

const originalFetch = window.fetch;

window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
  const url = typeof input === "string" ? input : input.toString();
  const data = routes[url];

  if (data !== undefined) {
    return new Promise((resolve) =>
      setTimeout(
        () =>
          resolve(
            new Response(JSON.stringify(data), {
              status: 200,
              headers: { "Content-Type": "application/json" },
            })
          ),
        300
      )
    );
  }

  return originalFetch(input, init);
};
