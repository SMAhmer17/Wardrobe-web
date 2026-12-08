import {
  Body,
  Controller,
  Get,
  Ip,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { IsIn } from 'class-validator';
import { Throttle } from '@nestjs/throttler';
import { OrdersService } from './orders.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { AdminGuard } from '../common/admin.guard.js';
import { TurnstileService } from '../common/turnstile.service.js';

class UpdateOrderStatusDto {
  @IsIn(['processing', 'shipped', 'delivered'])
  status!: 'processing' | 'shipped' | 'delivered';
}

@Controller('orders')
export class OrdersController {
  constructor(
    private readonly orders: OrdersService,
    private readonly turnstile: TurnstileService,
  ) {}

  // Public, unauthenticated write — a fake order decrements real stock, so
  // Turnstile plus a tight per-IP limit guard against bot-driven spam orders.
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post()
  async create(@Body() dto: CreateOrderDto, @Ip() ip: string) {
    await this.turnstile.verify(dto.turnstileToken, ip);
    return this.orders.create(dto);
  }

  @UseGuards(AdminGuard)
  @Get()
  findAll() {
    return this.orders.findAll();
  }

  // Public guest lookup — requires knowing both the order id and the email
  // used at checkout, never exposes the full order list. Order ids are
  // guessable "WD-XXXXX" strings, so this is a brute-force target — throttle
  // tighter than the global default.
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  @Get('track')
  track(@Query('orderId') orderId: string, @Query('email') email: string) {
    return this.orders.track(orderId, email);
  }

  @UseGuards(AdminGuard)
  @Patch(':id')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto) {
    return this.orders.updateStatus(id, dto.status);
  }
}
