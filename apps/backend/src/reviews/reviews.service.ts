import { Injectable } from '@nestjs/common';
import type { SupabaseClient } from '@supabase/supabase-js';
import { SupabaseService } from '../supabase/supabase.service.js';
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
  constructor(private readonly supabase: SupabaseService) {}

  async findByProduct(productId: string) {
    const { data, error } = await this.supabase
      .getClient()
      .from('reviews')
      .select('*')
      .eq('product_id', productId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data as ReviewRow[]).map(toReview);
  }

  async findFeatured() {
    const { data, error } = await this.supabase
      .getClient()
      .from('reviews')
      .select('*, products(name)')
      .eq('featured', true)
      .order('created_at', { ascending: false })
      .limit(9);
    if (error) throw error;
    return (data as unknown as FeaturedReviewRow[]).map(toFeaturedReview);
  }

  async create(dto: CreateReviewDto) {
    const { data, error } = await this.supabase
      .getClient()
      .from('reviews')
      .insert({
        product_id: dto.productId,
        author_name: dto.authorName,
        rating: dto.rating,
        body: dto.body,
      })
      .select()
      .single();
    if (error) throw error;
    return toReview(data as ReviewRow);
  }

  async setFeatured(client: SupabaseClient, id: string, featured: boolean) {
    const { data, error } = await client
      .from('reviews')
      .update({ featured })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return toReview(data as ReviewRow);
  }

  async remove(client: SupabaseClient, id: string) {
    const { error } = await client.from('reviews').delete().eq('id', id);
    if (error) throw error;
    return { ok: true };
  }
}
