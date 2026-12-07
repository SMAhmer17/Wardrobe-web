import { NotFoundException } from '@nestjs/common';
import { BannersService } from './banners.service.js';
import type { DatabaseService } from '../database/database.service.js';

describe('BannersService', () => {
  const bannerRow = {
    id: 'b1',
    badge: 'New Season',
    heading: 'Modern clothing,',
    highlight: 'delivered.',
    body: null,
    cta: 'Shop New Arrivals',
    href: '/category/new-arrivals',
    order_index: 2,
    image: null,
  };

  it('findAll() orders by order_index asc', async () => {
    const query = vi.fn().mockResolvedValue({ rows: [bannerRow] });
    const db = { query } as unknown as DatabaseService;
    const service = new BannersService(db);

    const result = await service.findAll();

    expect(query).toHaveBeenCalledWith(
      'SELECT * FROM banners ORDER BY order_index ASC',
    );
    expect(result[0].order).toBe(2);
  });

  it('create() assigns order_index from the current count', async () => {
    const query = vi
      .fn()
      .mockResolvedValueOnce({ rows: [{ count: '3' }] })
      .mockResolvedValueOnce({ rows: [bannerRow] });
    const db = { query } as unknown as DatabaseService;
    const service = new BannersService(db);

    await service.create({
      cta: 'Shop New Arrivals',
      href: '/category/new-arrivals',
    } as never);

    const [, insertParams] = query.mock.calls[1];
    expect(insertParams[insertParams.length - 1]).toBe(3);
  });

  it('update() remaps `order` to order_index', async () => {
    const query = vi.fn().mockResolvedValue({ rows: [bannerRow] });
    const db = { query } as unknown as DatabaseService;
    const service = new BannersService(db);

    await service.update('b1', { order: 5 });

    const [sql, params] = query.mock.calls[0];
    expect(sql).toBe(
      'UPDATE banners SET order_index = $1 WHERE id = $2 RETURNING *',
    );
    expect(params).toEqual([5, 'b1']);
  });

  it('update() throws NotFoundException on zero rows', async () => {
    const query = vi.fn().mockResolvedValue({ rows: [] });
    const db = { query } as unknown as DatabaseService;
    const service = new BannersService(db);

    await expect(service.update('missing', { order: 1 })).rejects.toThrow(
      NotFoundException,
    );
  });

  it('remove() deletes by id', async () => {
    const query = vi.fn().mockResolvedValue({ rows: [] });
    const db = { query } as unknown as DatabaseService;
    const service = new BannersService(db);

    const result = await service.remove('b1');

    expect(query).toHaveBeenCalledWith('DELETE FROM banners WHERE id = $1', [
      'b1',
    ]);
    expect(result).toEqual({ ok: true });
  });
});
