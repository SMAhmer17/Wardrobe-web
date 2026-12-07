import { randomUUID } from 'node:crypto';
import { OrdersService } from '../src/orders/orders.service.js';
import { createTestDb } from './test-db.js';

describe('OrdersService (integration)', () => {
  const db = createTestDb();
  const orders = new OrdersService(db);

  afterAll(async () => {
    await db.onModuleDestroy();
  });

  it('place_order() decrements per-size stock atomically and returns the order', async () => {
    const slug = `test-product-${randomUUID()}`;
    await db.query(
      `INSERT INTO products (slug, name, price, category, stock)
       VALUES ($1, 'Test Product', 1000, 'women', $2)`,
      [slug, JSON.stringify({ M: 5 })],
    );

    const order = await orders.create({
      customer: {
        name: 'Jane Doe',
        email: 'jane@example.com',
        phone: '0300-1234567',
        address: '123 Street',
        city: 'Lahore',
      },
      paymentMethod: 'cod',
      items: [
        {
          lineId: '1',
          slug,
          name: 'Test Product',
          price: 1000,
          size: 'M',
          qty: 2,
        },
      ],
      subtotal: 2000,
    } as never);

    expect(order.id).toMatch(/^WD-\d+$/);
    expect(order.customer.email).toBe('jane@example.com');
    expect(order.items).toEqual([
      {
        lineId: '1',
        slug,
        name: 'Test Product',
        price: 1000,
        size: 'M',
        qty: 2,
      },
    ]);

    const { rows } = await db.query<{ stock: { M: number } }>(
      'SELECT stock FROM products WHERE slug = $1',
      [slug],
    );
    expect(rows[0].stock.M).toBe(3);
  });

  it('track() finds an order by id+email and 404s on a mismatch', async () => {
    const slug = `test-product-${randomUUID()}`;
    await db.query(
      `INSERT INTO products (slug, name, price, category, stock)
       VALUES ($1, 'Test Product 2', 500, 'accessories', '{"default":10}')`,
      [slug],
    );

    const order = await orders.create({
      customer: {
        name: 'John Smith',
        email: 'John.Smith@Example.com',
        phone: '0300-7654321',
        address: '456 Avenue',
        city: 'Karachi',
      },
      paymentMethod: 'jazzcash',
      items: [
        { lineId: '1', slug, name: 'Test Product 2', price: 500, qty: 1 },
      ],
      subtotal: 500,
    } as never);

    // Case-insensitive match against the stored email.
    const tracked = await orders.track(order.id, 'john.smith@example.com');
    expect(tracked.id).toBe(order.id);

    await expect(
      orders.track(order.id, 'wrong@example.com'),
    ).rejects.toThrow('No matching order found.');
  });
});
