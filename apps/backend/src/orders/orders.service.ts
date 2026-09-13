import { Injectable, NotFoundException } from '@nestjs/common';
import type { SupabaseClient } from '@supabase/supabase-js';
import { SupabaseService } from '../supabase/supabase.service.js';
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
  constructor(private readonly supabase: SupabaseService) {}

  async create(dto: CreateOrderDto) {
    const { data, error } = await this.supabase.getClient().rpc('place_order', {
      p_customer_name: dto.customer.name,
      p_customer_email: dto.customer.email,
      p_customer_phone: dto.customer.phone,
      p_customer_address: dto.customer.address,
      p_customer_city: dto.customer.city,
      p_payment_method: dto.paymentMethod,
      p_items: dto.items,
      p_subtotal: dto.subtotal,
    });
    if (error) throw error;
    return toOrder(data as OrderRow);
  }

  async findAll(client: SupabaseClient) {
    const { data, error } = await client
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data as OrderRow[]).map(toOrder);
  }

  async track(orderId: string, email: string) {
    const { data, error } = await this.supabase
      .getClient()
      .rpc('track_order', { p_order_id: orderId, p_email: email });
    if (error) throw error;
    if (!data?.id) throw new NotFoundException('No matching order found.');
    return toOrder(data as OrderRow);
  }

  async updateStatus(client: SupabaseClient, id: string, status: string) {
    const { data, error } = await client
      .from('orders')
      .update({ status })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return toOrder(data as OrderRow);
  }
}
