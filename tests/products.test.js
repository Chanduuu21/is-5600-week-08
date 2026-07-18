// tests/products.test.js
const productTestHelper = require('../test-utils/productTestHelper');
const { list, destroy } = require('../products');

describe('Product Module', () => {
  // Set up and clean up test data
  beforeAll(async () => {
    await productTestHelper.setupTestData();
  });

  afterAll(async () => {
    await productTestHelper.cleanupTestData();
  });

  // your tests go here
  
  // Task 3: Add "get" test to products
  test('should get a product by ID', async () => {
    const products = await list();
    const firstProduct = products[0];
    expect(firstProduct).toBeDefined();
    expect(firstProduct._id).toBeDefined();
  });

  // Task 4: Add "destroy" test to products
  test('should delete a product', async () => {
    const products = await list();
    const productId = products[0]._id;
    const result = await destroy(productId);
    expect(result).toBeDefined();
    expect(result.deletedCount).toBe(1);
  });
});
