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
import type { Request } from 'express';
import { BannersService } from './banners.service.js';
import { CreateBannerDto } from './dto/create-banner.dto.js';
import { AdminGuard } from '../common/admin.guard.js';

@Controller('banners')
export class BannersController {
  constructor(private readonly banners: BannersService) {}

  @Get()
  findAll() {
    return this.banners.findAll();
  }

  @UseGuards(AdminGuard)
  @Post()
  create(@Body() dto: CreateBannerDto, @Req() req: Request) {
    return this.banners.create(req.supabase!, dto);
  }

  @UseGuards(AdminGuard)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() patch: Partial<CreateBannerDto> & { order?: number },
    @Req() req: Request,
  ) {
    return this.banners.update(req.supabase!, id, patch);
  }

  @UseGuards(AdminGuard)
  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: Request) {
    return this.banners.remove(req.supabase!, id);
  }
}
