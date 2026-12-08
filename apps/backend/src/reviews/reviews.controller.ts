import {
  Body,
  Controller,
  Delete,
  Get,
  Ip,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { IsBoolean } from 'class-validator';
import { ReviewsService } from './reviews.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { AdminGuard } from '../common/admin.guard.js';
import { TurnstileService } from '../common/turnstile.service.js';

class SetFeaturedDto {
  @IsBoolean()
  featured!: boolean;
}

@Controller('reviews')
export class ReviewsController {
  constructor(
    private readonly reviews: ReviewsService,
    private readonly turnstile: TurnstileService,
  ) {}

  @Get()
  findByProduct(@Query('productId') productId: string) {
    return this.reviews.findByProduct(productId);
  }

  // Public — powers the homepage "customer reviews" marketing section.
  @Get('featured')
  findFeatured() {
    return this.reviews.findFeatured();
  }

  // Public, unauthenticated write — rely on Turnstile for bot defense and a
  // tight per-IP limit on top of it, since reviews show up publicly.
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post()
  async create(@Body() dto: CreateReviewDto, @Ip() ip: string) {
    await this.turnstile.verify(dto.turnstileToken, ip);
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
