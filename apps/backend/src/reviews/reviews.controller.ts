import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { IsBoolean } from 'class-validator';
import type { Request } from 'express';
import { ReviewsService } from './reviews.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { AdminGuard } from '../common/admin.guard.js';

class SetFeaturedDto {
  @IsBoolean()
  featured!: boolean;
}

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviews: ReviewsService) {}

  @Get()
  findByProduct(@Query('productId') productId: string) {
    return this.reviews.findByProduct(productId);
  }

  // Public — powers the homepage "customer reviews" marketing section.
  @Get('featured')
  findFeatured() {
    return this.reviews.findFeatured();
  }

  @Post()
  create(@Body() dto: CreateReviewDto) {
    return this.reviews.create(dto);
  }

  @UseGuards(AdminGuard)
  @Patch(':id')
  setFeatured(
    @Param('id') id: string,
    @Body() dto: SetFeaturedDto,
    @Req() req: Request,
  ) {
    return this.reviews.setFeatured(req.supabase!, id, dto.featured);
  }

  @UseGuards(AdminGuard)
  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: Request) {
    return this.reviews.remove(req.supabase!, id);
  }
}
