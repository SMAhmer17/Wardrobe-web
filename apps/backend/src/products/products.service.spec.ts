import { NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import type { DatabaseService } from '../database/database.service.js';

function makeDb(queryImpl: (text: string, params?: unknown[]) => unknown) {
  return { query: vi.fn(queryImpl) } as unknown as DatabaseService;
}

describe('ProductsService', () => {
  const product = {
    id: 'p1',
    slug: 'floral-wrap-dress',
    name: 'Floral Wrap Dress',
    price: 5499,
    compare_at_price: null,
    category: 'women',
    accessory_type: null,
    tags: ['new-arrivals'],
    styles: ['casual'],
    description: 'A dress.',
    sizes: ['S', 'M'],
    colors: [{ name: 'Blush', hex: '#e8b4bc' }],
    images: [],
    stock: { S: 5, M: 3 },
  };

  it('findAll() queries all products ordered by created_at desc', async () => {
    const db = makeDb(() => ({ rows: [product] }));
    const service = new ProductsService(db);

    const result = await service.findAll();

    expect(db.query).toHaveBeenCalledWith(
      'SELECT * FROM products ORDER BY created_at DESC',
    );
    expect(result).toEqual([
      {
        id: 'p1',
        slug: 'floral-wrap-dress',
        name: 'Floral Wrap Dress',
        price: 5499,
        compareAtPrice: undefined,
        category: 'women',
        accessoryType: undefined,
        tags: ['new-arrivals'],
        styles: ['casual'],
        description: 'A dress.',
        sizes: ['S', 'M'],
        colors: [{ name: 'Blush', hex: '#e8b4bc' }],
        images: [],
        stock: { S: 5, M: 3 },
      },
    ]);
  });

  it('findBySlug() returns the mapped product when found', async () => {
    const db = makeDb(() => ({ rows: [product] }));
    const service = new ProductsService(db);

    const result = await service.findBySlug('floral-wrap-dress');

    expect(db.query).toHaveBeenCalledWith(
      'SELECT * FROM products WHERE slug = $1',
      ['floral-wrap-dress'],
    );
    expect(result.slug).toBe('floral-wrap-dress');
  });

  it('findBySlug() throws NotFoundException when no row matches', async () => {
    const db = makeDb(() => ({ rows: [] }));
    const service = new ProductsService(db);

    await expect(service.findBySlug('missing')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('create() inserts only the provided columns and returns the row', async () => {
    const db = makeDb(() => ({ rows: [product] }));
    const service = new ProductsService(db);

    await service.create({
      slug: 'floral-wrap-dress',
      name: 'Floral Wrap Dress',
      price: 5499,
      category: 'women',
      tags: ['new-arrivals'],
      styles: ['casual'],
      description: 'A dress.',
      sizes: ['S', 'M'],
      images: [],
      stock: { S: 5, M: 3 },
    } as never);

    const [sql, params] = (db.query as ReturnType<typeof vi.fn>).mock
      .calls[0];
    expect(sql).toContain('INSERT INTO products');
    expect(sql).toContain('RETURNING *');
    expect(params).toContain('floral-wrap-dress');
  });

  it('update() builds a dynamic SET clause and throws 404 on no match', async () => {
    const db = makeDb(() => ({ rows: [] }));
    const service = new ProductsService(db);

    await expect(
      service.update('missing-id', { name: 'New Name' }),
    ).rejects.toThrow(NotFoundException);

    const [sql, params] = (db.query as ReturnType<typeof vi.fn>).mock
      .calls[0];
    expect(sql).toBe('UPDATE products SET name = $1 WHERE id = $2 RETURNING *');
    expect(params).toEqual(['New Name', 'missing-id']);
  });

  it('remove() deletes by id', async () => {
    const db = makeDb(() => ({ rows: [] }));
    const service = new ProductsService(db);

    const result = await service.remove('p1');

    expect(db.query).toHaveBeenCalledWith(
      'DELETE FROM products WHERE id = $1',
      ['p1'],
    );
    expect(result).toEqual({ ok: true });
  });
});
