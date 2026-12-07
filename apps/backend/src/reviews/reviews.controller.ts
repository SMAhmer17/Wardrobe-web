import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { IsBoolean } from 'class-validator';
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
  setFeatured(@Param('id') id: string, @Body() dto: SetFeaturedDto) {
    return this.reviews.setFeatured(id, dto.featured);
  }

  @UseGuards(AdminGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.reviews.remove(id);
  }
}
