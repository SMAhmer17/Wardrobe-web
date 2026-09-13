import { ApiPropertyOptional, ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateBannerDto {
  @ApiPropertyOptional({ example: 'New Season' })
  @IsOptional() @IsString() badge?: string;

  @ApiPropertyOptional({ example: 'Modern clothing,' })
  @IsOptional() @IsString() heading?: string;

  @ApiPropertyOptional({ example: 'delivered.' })
  @IsOptional() @IsString() highlight?: string;

  @ApiPropertyOptional()
  @IsOptional() @IsString() body?: string;

  @ApiProperty({ example: 'Shop New Arrivals' })
  @IsString() cta!: string;

  @ApiProperty({ example: '/category/new-arrivals' })
  @IsString() href!: string;

  @ApiPropertyOptional({ description: 'Data URL or public image URL' })
  @IsOptional() @IsString() image?: string;
}
