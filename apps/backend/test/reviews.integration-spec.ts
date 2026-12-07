import { randomUUID } from 'node:crypto';
import { ReviewsService } from '../src/reviews/reviews.service.js';
import { createTestDb } from './test-db.js';

describe('ReviewsService (integration)', () => {
  const db = createTestDb();
  const reviews = new ReviewsService(db);

  afterAll(async () => {
    await db.onModuleDestroy();
  });

  it('findFeatured() joins the product name onto each review', async () => {
    const slug = `test-product-${randomUUID()}`;
    const { rows: productRows } = await db.query<{ id: string }>(
      `INSERT INTO products (slug, name, price, category, stock)
       VALUES ($1, 'Reviewed Product', 1500, 'women', '{}') RETURNING id`,
      [slug],
    );
    const productId = productRows[0].id;

    const review = await reviews.create({
      productId,
      authorName: 'Alex',
      rating: 5,
      body: 'Loved it.',
    } as never);
    await reviews.setFeatured(review.id, true);

    const featured = await reviews.findFeatured();
    const match = featured.find((r) => r.id === review.id);

    expect(match).toBeDefined();
    expect(match?.productName).toBe('Reviewed Product');
    expect(match?.featured).toBe(true);
  });
});
