import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { ProductsService } from './products.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { AdminGuard } from '../common/admin.guard.js';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @ApiOperation({ summary: 'List all products (public)' })
  @Get()
  findAll() {
    return this.products.findAll();
  }

  @ApiOperation({ summary: 'Get one product by slug (public)' })
  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.products.findBySlug(slug);
  }

  @ApiCookieAuth()
  @ApiOperation({ summary: 'Create a product (admin only)' })
  @UseGuards(AdminGuard)
  @Post()
  create(@Body() dto: CreateProductDto, @Req() req: Request) {
    return this.products.create(req.supabase!, dto);
  }

  @ApiCookieAuth()
  @ApiOperation({ summary: 'Update a product (admin only)' })
  @UseGuards(AdminGuard)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() patch: Partial<CreateProductDto>,
    @Req() req: Request,
  ) {
    return this.products.update(req.supabase!, id, patch);
  }

  @ApiCookieAuth()
  @ApiOperation({ summary: 'Delete a product (admin only)' })
  @UseGuards(AdminGuard)
  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: Request) {
    return this.products.remove(req.supabase!, id);
  }
}
