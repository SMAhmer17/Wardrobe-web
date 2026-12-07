import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';

type ReviewRow = {
  id: string;
  product_id: string;
  author_name: string;
  rating: number;
  body: string;
  created_at: string;
  featured: boolean;
};

type FeaturedReviewRow = ReviewRow & { products: { name: string } | null };

function toReview(row: ReviewRow) {
  return {
    id: row.id,
    productId: row.product_id,
    authorName: row.author_name,
    rating: row.rating,
    body: row.body,
    createdAt: row.created_at,
    featured: row.featured,
  };
}

function toFeaturedReview(row: FeaturedReviewRow) {
  return { ...toReview(row), productName: row.products?.name ?? '' };
}

@Injectable()
export class ReviewsService {
  constructor(private readonly db: DatabaseService) {}

  async findByProduct(productId: string) {
    const { rows } = await this.db.query<ReviewRow>(
      'SELECT * FROM reviews WHERE product_id = $1 ORDER BY created_at DESC',
      [productId],
    );
    return rows.map(toReview);
  }

  async findFeatured() {
    const { rows } = await this.db.query<ReviewRow & { product_name: string }>(
      `SELECT reviews.*, products.name AS product_name
       FROM reviews
       JOIN products ON reviews.product_id = products.id
       WHERE reviews.featured = true
       ORDER BY reviews.created_at DESC
       LIMIT 9`,
    );
    return rows.map((row) =>
      toFeaturedReview({ ...row, products: { name: row.product_name } }),
    );
  }

  async create(dto: CreateReviewDto) {
    const { rows } = await this.db.query<ReviewRow>(
      `INSERT INTO reviews (product_id, author_name, rating, body)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [dto.productId, dto.authorName, dto.rating, dto.body],
    );
    return toReview(rows[0]);
  }

  async setFeatured(id: string, featured: boolean) {
    const { rows } = await this.db.query<ReviewRow>(
      'UPDATE reviews SET featured = $1 WHERE id = $2 RETURNING *',
      [featured, id],
    );
    if (rows.length === 0) throw new NotFoundException('Review not found.');
    return toReview(rows[0]);
  }

  async remove(id: string) {
    await this.db.query('DELETE FROM reviews WHERE id = $1', [id]);
    return { ok: true };
  }
}
