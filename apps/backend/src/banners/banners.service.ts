import { Injectable } from '@nestjs/common';
import type { SupabaseClient } from '@supabase/supabase-js';
import { SupabaseService } from '../supabase/supabase.service.js';
import { CreateBannerDto } from './dto/create-banner.dto.js';

type BannerRow = {
  id: string;
  badge: string | null;
  heading: string | null;
  highlight: string | null;
  body: string | null;
  cta: string;
  href: string;
  order_index: number;
  image: string | null;
};

function toBanner(row: BannerRow) {
  return {
    id: row.id,
    badge: row.badge ?? '',
    heading: row.heading ?? '',
    highlight: row.highlight ?? '',
    body: row.body ?? '',
    cta: row.cta,
    href: row.href,
    order: row.order_index,
    image: row.image ?? undefined,
  };
}

@Injectable()
export class BannersService {
  constructor(private readonly supabase: SupabaseService) {}

  async findAll() {
    const { data, error } = await this.supabase
      .getClient()
      .from('banners')
      .select('*')
      .order('order_index', { ascending: true });
    if (error) throw error;
    return (data as BannerRow[]).map(toBanner);
  }

  async create(client: SupabaseClient, dto: CreateBannerDto) {
    const { count } = await client
      .from('banners')
      .select('id', { count: 'exact', head: true });

    const { data, error } = await client
      .from('banners')
      .insert({ ...dto, order_index: count ?? 0 })
      .select()
      .single();
    if (error) throw error;
    return toBanner(data as BannerRow);
  }

  async update(
    client: SupabaseClient,
    id: string,
    patch: Partial<CreateBannerDto> & { order?: number },
  ) {
    const { order, ...rest } = patch;
    const row: Record<string, unknown> = { ...rest };
    if (order !== undefined) row.order_index = order;

    const { data, error } = await client
      .from('banners')
      .update(row)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return toBanner(data as BannerRow);
  }

  async remove(client: SupabaseClient, id: string) {
    const { error } = await client.from('banners').delete().eq('id', id);
    if (error) throw error;
    return { ok: true };
  }
}
