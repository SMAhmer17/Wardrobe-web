import { NotFoundException } from '@nestjs/common';
import { ReviewsService } from './reviews.service.js';
import type { DatabaseService } from '../database/database.service.js';

function makeDb(queryImpl: (text: string, params?: unknown[]) => unknown) {
  return { query: vi.fn(queryImpl) } as unknown as DatabaseService;
}

describe('ReviewsService', () => {
  it('findByProduct() filters by product_id', async () => {
    const db = makeDb(() => ({ rows: [] }));
    const service = new ReviewsService(db);

    await service.findByProduct('product-1');

    expect(db.query).toHaveBeenCalledWith(
      'SELECT * FROM reviews WHERE product_id = $1 ORDER BY created_at DESC',
      ['product-1'],
    );
  });

  it('findFeatured() joins products and reshapes productName', async () => {
    const db = makeDb(() => ({
      rows: [
        {
          id: 'r1',
          product_id: 'p1',
          author_name: 'Jane',
          rating: 5,
          body: 'Great!',
          created_at: '2026-01-01T00:00:00.000Z',
          featured: true,
          product_name: 'Floral Wrap Dress',
        },
      ],
    }));
    const service = new ReviewsService(db);

    const result = await service.findFeatured();

    const [sql] = (db.query as ReturnType<typeof vi.fn>).mock.calls[0];
    expect(sql).toContain('JOIN products ON reviews.product_id = products.id');
    expect(sql).toContain('LIMIT 9');
    expect(result).toEqual([
      {
        id: 'r1',
        productId: 'p1',
        authorName: 'Jane',
        rating: 5,
        body: 'Great!',
        createdAt: '2026-01-01T00:00:00.000Z',
        featured: true,
        productName: 'Floral Wrap Dress',
      },
    ]);
  });

  it('setFeatured() throws NotFoundException on zero rows', async () => {
    const db = makeDb(() => ({ rows: [] }));
    const service = new ReviewsService(db);

    await expect(service.setFeatured('missing', true)).rejects.toThrow(
      NotFoundException,
    );
  });

  it('remove() deletes by id', async () => {
    const db = makeDb(() => ({ rows: [] }));
    const service = new ReviewsService(db);

    const result = await service.remove('r1');

    expect(db.query).toHaveBeenCalledWith(
      'DELETE FROM reviews WHERE id = $1',
      ['r1'],
    );
    expect(result).toEqual({ ok: true });
  });
});
