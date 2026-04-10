import { getOrderSummary } from "../helpers/getOrderSummary";

/**
 * Tests for getOrderSummary(userId: string)
 *
 * All 5 tests must pass. Do NOT modify this file.
 *
 * The tests cover:
 *   - Correct data transformation and calculation
 *   - Conditional fetching based on user status
 *   - Error propagation from failed API calls
 *   - Edge cases (empty orders)
 */

const mockUser = (overrides = {}) => ({
  id: "1",
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  active: true,
  ...overrides,
});

const mockOrders = () => [
  { id: "o1", product: "Widget", quantity: 2, unitPrice: 10 },
  { id: "o2", product: "Gadget", quantity: 1, unitPrice: 25 },
];

const mockFetchResponse = (data: unknown, ok = true, status = 200) => ({
  ok,
  status,
  json: async () => data,
});

describe("getOrderSummary", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  describe("active user", () => {
    it("returns a complete summary with correctly calculated order totals", async () => {
      (global.fetch as jest.Mock)
        .mockResolvedValueOnce(mockFetchResponse(mockUser()))
        .mockResolvedValueOnce(mockFetchResponse(mockOrders()));

      const result = await getOrderSummary("1");

      expect(result).toEqual({
        userId: "1",
        fullName: "John Doe",
        email: "john@example.com",
        isActive: true,
        orders: [
          { id: "o1", product: "Widget", quantity: 2, unitPrice: 10, total: 20 },
          { id: "o2", product: "Gadget", quantity: 1, unitPrice: 25, total: 25 },
        ],
        totalSpent: 45,
        orderCount: 2,
      });

      expect(global.fetch).toHaveBeenCalledTimes(2);
      expect(global.fetch).toHaveBeenCalledWith("/api/users/1");
      expect(global.fetch).toHaveBeenCalledWith("/api/users/1/orders");
    });

    it("returns an empty orders array when the user has no orders", async () => {
      (global.fetch as jest.Mock)
        .mockResolvedValueOnce(
          mockFetchResponse(
            mockUser({ id: "3", firstName: "Bob", lastName: "Brown", email: "bob@example.com" })
          )
        )
        .mockResolvedValueOnce(mockFetchResponse([]));

      const result = await getOrderSummary("3");

      expect(result).toEqual({
        userId: "3",
        fullName: "Bob Brown",
        email: "bob@example.com",
        isActive: true,
        orders: [],
        totalSpent: 0,
        orderCount: 0,
      });
    });
  });

  describe("inactive user", () => {
    it("returns a summary with empty orders without calling the orders endpoint", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce(
        mockFetchResponse(
          mockUser({
            id: "2",
            firstName: "Jane",
            lastName: "Smith",
            email: "jane@example.com",
            active: false,
          })
        )
      );

      const result = await getOrderSummary("2");

      expect(result).toEqual({
        userId: "2",
        fullName: "Jane Smith",
        email: "jane@example.com",
        isActive: false,
        orders: [],
        totalSpent: 0,
        orderCount: 0,
      });

      expect(global.fetch).toHaveBeenCalledTimes(1);
    });
  });

  describe("error handling", () => {
    it("throws when the user endpoint returns a non-ok response", async () => {
      (global.fetch as jest.Mock).mockResolvedValueOnce(
        mockFetchResponse(null, false, 404)
      );

      await expect(getOrderSummary("999")).rejects.toThrow(
        "Failed to fetch user: 404"
      );
    });

    it("throws when the orders endpoint returns a non-ok response", async () => {
      (global.fetch as jest.Mock)
        .mockResolvedValueOnce(mockFetchResponse(mockUser()))
        .mockResolvedValueOnce(mockFetchResponse(null, false, 500));

      await expect(getOrderSummary("1")).rejects.toThrow(
        "Failed to fetch orders: 500"
      );
    });
  });
});
