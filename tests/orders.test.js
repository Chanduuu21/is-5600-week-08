// tests/orders.test.js
const { create, get, list, edit } = require('../orders');
const orderData = require('../data/order1.json');
const productTestHelper = require('../test-utils/productTestHelper');

describe('Orders Module', () => {
  let createdProduct;
  let createdOrder;

  // Populate the database with dummy data
  beforeAll(async () => {
    await productTestHelper.setupTestData();
    const result = await productTestHelper.createTestOrders(5);
    if (result && result.length > 0) {
      createdOrder = result[0];
    }
  });

  afterAll(async () => {
    await productTestHelper.cleanupTestData();
  });

  describe('list', () => {
    it('should list orders', async () => {
      const orders = await list();
      expect(orders).toBeDefined();
      expect(orders.length).toBeGreaterThan(0);
    });
  });

  // Task 1: Add "get" test to orders
  describe('get', () => {
    it('should get an order by ID', async () => {
      const orders = await list();
      expect(orders).toBeDefined();
      expect(orders.length).toBeGreaterThan(0);
      const testOrder = orders[0];
      const order = await get(testOrder._id);
      expect(order).toBeDefined();
      expect(order._id).toBeDefined();
    });
  });

  // Task 2: Add "edit" test to orders
  describe('edit', () => {
    it('should edit an order', async () => {
      const orders = await list();
      expect(orders).toBeDefined();
      expect(orders.length).toBeGreaterThan(0);
      const testOrder = orders[0];
      const change = {
        status: 'COMPLETED'
      };
      const editedOrder = await edit(testOrder._id, change);
      expect(editedOrder).toBeDefined();
      expect(editedOrder.status).toBe('COMPLETED');
    });
  });
});
