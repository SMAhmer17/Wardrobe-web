import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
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
  if (dto.compareAtPrice !== undefined)
    row.compare_at_price = dto.compareAtPrice;
  if (dto.category !== undefined) row.category = dto.category;
  if (dto.accessoryType !== undefined)
    row.accessory_type = dto.accessoryType;
  if (dto.tags !== undefined) row.tags = dto.tags;
  if (dto.styles !== undefined) row.styles = dto.styles;
  if (dto.description !== undefined) row.description = dto.description;
  if (dto.sizes !== undefined) row.sizes = dto.sizes;
  if (dto.colors !== undefined) row.colors = JSON.stringify(dto.colors);
  if (dto.images !== undefined) row.images = dto.images;
  if (dto.stock !== undefined) row.stock = JSON.stringify(dto.stock);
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
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const { rows } = await this.db.query<ProductRow>(
      'SELECT * FROM products ORDER BY created_at DESC',
    );
    return rows.map(toProduct);
  }

  async findBySlug(slug: string) {
    const { rows } = await this.db.query<ProductRow>(
      'SELECT * FROM products WHERE slug = $1',
      [slug],
    );
    if (rows.length === 0) throw new NotFoundException('Product not found.');
    return toProduct(rows[0]);
  }

  async create(dto: CreateProductDto) {
    const row = toRow(dto);
    const keys = Object.keys(row);
    const columns = keys.join(', ');
    const placeholders = keys.map((_, i) => `$${i + 1}`).join(', ');
    const { rows } = await this.db.query<ProductRow>(
      `INSERT INTO products (${columns}) VALUES (${placeholders}) RETURNING *`,
      Object.values(row),
    );
    return toProduct(rows[0]);
  }

  async update(id: string, patch: Partial<CreateProductDto>) {
    const row = toRow(patch);
    const keys = Object.keys(row);
    const setClause = keys.map((key, i) => `${key} = $${i + 1}`).join(', ');
    const { rows } = await this.db.query<ProductRow>(
      `UPDATE products SET ${setClause} WHERE id = $${keys.length + 1} RETURNING *`,
      [...Object.values(row), id],
    );
    if (rows.length === 0) throw new NotFoundException('Product not found.');
    return toProduct(rows[0]);
  }

  async remove(id: string) {
    await this.db.query('DELETE FROM products WHERE id = $1', [id]);
    return { ok: true };
  }
}
