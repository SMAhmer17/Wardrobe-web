import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { IsIn } from 'class-validator';
import { OrdersService } from './orders.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { AdminGuard } from '../common/admin.guard.js';

class UpdateOrderStatusDto {
  @IsIn(['processing', 'shipped', 'delivered'])
  status!: 'processing' | 'shipped' | 'delivered';
}

@Controller('orders')
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Post()
  create(@Body() dto: CreateOrderDto) {
    return this.orders.create(dto);
  }

  @UseGuards(AdminGuard)
  @Get()
  findAll(@Req() req: Request) {
    return this.orders.findAll(req.supabase!);
  }

  // Public guest lookup — requires knowing both the order id and the email
  // used at checkout, never exposes the full order list.
  @Get('track')
  track(@Query('orderId') orderId: string, @Query('email') email: string) {
    return this.orders.track(orderId, email);
  }

  @UseGuards(AdminGuard)
  @Patch(':id')
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateOrderStatusDto,
    @Req() req: Request,
  ) {
    return this.orders.updateStatus(req.supabase!, id, dto.status);
  }
}
