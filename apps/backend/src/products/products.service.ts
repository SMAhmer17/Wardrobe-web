import { Injectable, NotFoundException } from '@nestjs/common';
import type { SupabaseClient } from '@supabase/supabase-js';
import { SupabaseService } from '../supabase/supabase.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';

type ProductRow = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compare_at_price: number | null;
  category: string;
  accessory_type: string | null;
  tags: string[];
  styles: string[];
  description: string;
  sizes: string[];
  colors: { name: string; hex: string }[] | null;
  images: string[];
  stock: Record<string, number>;
};

function toRow(dto: Partial<CreateProductDto>) {
  const row: Record<string, unknown> = {};
  if (dto.slug !== undefined) row.slug = dto.slug;
  if (dto.name !== undefined) row.name = dto.name;
  if (dto.price !== undefined) row.price = dto.price;
  if (dto.compareAtPrice !== undefined) row.compare_at_price = dto.compareAtPrice;
  if (dto.category !== undefined) row.category = dto.category;
  if (dto.accessoryType !== undefined) row.accessory_type = dto.accessoryType;
  if (dto.tags !== undefined) row.tags = dto.tags;
  if (dto.styles !== undefined) row.styles = dto.styles;
  if (dto.description !== undefined) row.description = dto.description;
  if (dto.sizes !== undefined) row.sizes = dto.sizes;
  if (dto.colors !== undefined) row.colors = dto.colors;
  if (dto.images !== undefined) row.images = dto.images;
  if (dto.stock !== undefined) row.stock = dto.stock;
  return row;
}

function toProduct(row: ProductRow) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    price: Number(row.price),
    compareAtPrice:
      row.compare_at_price != null ? Number(row.compare_at_price) : undefined,
    category: row.category,
    accessoryType: row.accessory_type ?? undefined,
    tags: row.tags ?? [],
    styles: row.styles ?? [],
    description: row.description ?? '',
    sizes: row.sizes ?? [],
    colors: row.colors ?? undefined,
    images: row.images ?? [],
    stock: row.stock ?? {},
  };
}

@Injectable()
export class ProductsService {
  constructor(private readonly supabase: SupabaseService) {}

  async findAll() {
    const { data, error } = await this.supabase
      .getClient()
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data as ProductRow[]).map(toProduct);
  }

  async findBySlug(slug: string) {
    const { data, error } = await this.supabase
      .getClient()
      .from('products')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();
    if (error) throw error;
    if (!data) throw new NotFoundException('Product not found.');
    return toProduct(data as ProductRow);
  }

  async create(client: SupabaseClient, dto: CreateProductDto) {
    const { data, error } = await client
      .from('products')
      .insert(toRow(dto))
      .select()
      .single();
    if (error) throw error;
    return toProduct(data as ProductRow);
  }

  async update(
    client: SupabaseClient,
    id: string,
    patch: Partial<CreateProductDto>,
  ) {
    const { data, error } = await client
      .from('products')
      .update(toRow(patch))
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return toProduct(data as ProductRow);
  }

  async remove(client: SupabaseClient, id: string) {
    const { error } = await client.from('products').delete().eq('id', id);
    if (error) throw error;
    return { ok: true };
  }
}
