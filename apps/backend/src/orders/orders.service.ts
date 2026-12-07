import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';

type OrderRow = {
  id: string;
  created_at: string;
  status: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_address: string;
  customer_city: string;
  payment_method: string;
  items: unknown;
  subtotal: number;
};

function toOrder(row: OrderRow) {
  return {
    id: row.id,
    createdAt: row.created_at,
    status: row.status,
    customer: {
      name: row.customer_name,
      email: row.customer_email,
      phone: row.customer_phone,
      address: row.customer_address,
      city: row.customer_city,
    },
    paymentMethod: row.payment_method,
    items: row.items,
    subtotal: Number(row.subtotal),
  };
}

@Injectable()
export class OrdersService {
  constructor(private readonly db: DatabaseService) {}

  async create(dto: CreateOrderDto) {
    // place_order() generates the unique "WD-XXXXX" id and decrements
    // per-size stock atomically in one round trip (see supabase/migrations).
    const { rows } = await this.db.query<OrderRow>(
      `SELECT * FROM place_order($1,$2,$3,$4,$5,$6,$7,$8)`,
      [
        dto.customer.name,
        dto.customer.email,
        dto.customer.phone,
        dto.customer.address,
        dto.customer.city,
        dto.paymentMethod,
        JSON.stringify(dto.items),
        dto.subtotal,
      ],
    );
    return toOrder(rows[0]);
  }

  async findAll() {
    const { rows } = await this.db.query<OrderRow>(
      'SELECT * FROM orders ORDER BY created_at DESC',
    );
    return rows.map(toOrder);
  }

  async track(orderId: string, email: string) {
    const { rows } = await this.db.query<OrderRow>(
      'SELECT * FROM orders WHERE id = $1 AND lower(customer_email) = lower($2)',
      [orderId, email],
    );
    if (rows.length === 0)
      throw new NotFoundException('No matching order found.');
    return toOrder(rows[0]);
  }

  async updateStatus(id: string, status: string) {
    const { rows } = await this.db.query<OrderRow>(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, id],
    );
    if (rows.length === 0) throw new NotFoundException('Order not found.');
    return toOrder(rows[0]);
  }
}
