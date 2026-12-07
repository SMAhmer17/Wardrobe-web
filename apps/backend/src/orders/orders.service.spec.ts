import { NotFoundException } from '@nestjs/common';
import { OrdersService } from './orders.service.js';
import type { DatabaseService } from '../database/database.service.js';

function makeDb(queryImpl: (text: string, params?: unknown[]) => unknown) {
  return { query: vi.fn(queryImpl) } as unknown as DatabaseService;
}

const orderRow = {
  id: 'WD-12345',
  created_at: '2026-01-01T00:00:00.000Z',
  status: 'processing',
  customer_name: 'Jane Doe',
  customer_email: 'jane@example.com',
  customer_phone: '0300-1234567',
  customer_address: '123 Street',
  customer_city: 'Lahore',
  payment_method: 'cod',
  items: [{ lineId: '1', slug: 'floral-wrap-dress', qty: 1 }],
  subtotal: 5499,
};

describe('OrdersService', () => {
  it('create() calls place_order() with JSON-stringified items', async () => {
    const db = makeDb(() => ({ rows: [orderRow] }));
    const service = new OrdersService(db);

    const result = await service.create({
      customer: {
        name: 'Jane Doe',
        email: 'jane@example.com',
        phone: '0300-1234567',
        address: '123 Street',
        city: 'Lahore',
      },
      paymentMethod: 'cod',
      items: [
        { lineId: '1', slug: 'floral-wrap-dress', name: 'x', price: 1, qty: 1 },
      ],
      subtotal: 5499,
    } as never);

    const [sql, params] = (db.query as ReturnType<typeof vi.fn>).mock
      .calls[0];
    expect(sql).toBe('SELECT * FROM place_order($1,$2,$3,$4,$5,$6,$7,$8)');
    expect(params[6]).toBe(
      JSON.stringify([
        { lineId: '1', slug: 'floral-wrap-dress', name: 'x', price: 1, qty: 1 },
      ]),
    );
    expect(result.id).toBe('WD-12345');
    expect(result.customer.email).toBe('jane@example.com');
  });

  it('findAll() orders by created_at desc', async () => {
    const db = makeDb(() => ({ rows: [orderRow] }));
    const service = new OrdersService(db);

    await service.findAll();

    expect(db.query).toHaveBeenCalledWith(
      'SELECT * FROM orders ORDER BY created_at DESC',
    );
  });

  it('track() returns the order when id+email match', async () => {
    const db = makeDb(() => ({ rows: [orderRow] }));
    const service = new OrdersService(db);

    const result = await service.track('WD-12345', 'jane@example.com');

    expect(db.query).toHaveBeenCalledWith(
      'SELECT * FROM orders WHERE id = $1 AND lower(customer_email) = lower($2)',
      ['WD-12345', 'jane@example.com'],
    );
    expect(result.id).toBe('WD-12345');
  });

  it('track() throws NotFoundException on zero rows', async () => {
    const db = makeDb(() => ({ rows: [] }));
    const service = new OrdersService(db);

    await expect(
      service.track('WD-99999', 'nobody@example.com'),
    ).rejects.toThrow(NotFoundException);
  });

  it('updateStatus() throws NotFoundException on zero rows', async () => {
    const db = makeDb(() => ({ rows: [] }));
    const service = new OrdersService(db);

    await expect(
      service.updateStatus('missing', 'shipped'),
    ).rejects.toThrow(NotFoundException);
  });
});
