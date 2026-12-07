import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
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
  constructor(private readonly db: DatabaseService) {}

  async findAll() {
    const { rows } = await this.db.query<BannerRow>(
      'SELECT * FROM banners ORDER BY order_index ASC',
    );
    return rows.map(toBanner);
  }

  async create(dto: CreateBannerDto) {
    // Pre-existing race: two near-simultaneous creates can read the same
    // count before either insert lands, landing on the same order_index.
    // Not fixed here — out of scope for this migration.
    const { rows: countRows } = await this.db.query<{ count: string }>(
      'SELECT COUNT(*) FROM banners',
    );
    const orderIndex = Number(countRows[0].count);

    const { rows } = await this.db.query<BannerRow>(
      `INSERT INTO banners (badge, heading, highlight, body, cta, href, image, order_index)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [
        dto.badge ?? null,
        dto.heading ?? null,
        dto.highlight ?? null,
        dto.body ?? null,
        dto.cta,
        dto.href,
        dto.image ?? null,
        orderIndex,
      ],
    );
    return toBanner(rows[0]);
  }

  async update(
    id: string,
    patch: Partial<CreateBannerDto> & { order?: number },
  ) {
    const { order, ...rest } = patch;
    const row: Record<string, unknown> = { ...rest };
    if (order !== undefined) row.order_index = order;

    const keys = Object.keys(row);
    const setClause = keys.map((key, i) => `${key} = $${i + 1}`).join(', ');
    const { rows } = await this.db.query<BannerRow>(
      `UPDATE banners SET ${setClause} WHERE id = $${keys.length + 1} RETURNING *`,
      [...Object.values(row), id],
    );
    if (rows.length === 0) throw new NotFoundException('Banner not found.');
    return toBanner(rows[0]);
  }

  async remove(id: string) {
    await this.db.query('DELETE FROM banners WHERE id = $1', [id]);
    return { ok: true };
  }
}
