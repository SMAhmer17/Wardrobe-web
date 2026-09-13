import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsIn,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'floral-wrap-dress' })
  @IsString()
  slug!: string;

  @ApiProperty({ example: 'Floral Wrap Dress' })
  @IsString()
  name!: string;

  @ApiProperty({ example: 5499 })
  @IsNumber()
  @Min(0)
  price!: number;

  @ApiPropertyOptional({ example: 6999 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  compareAtPrice?: number;

  @ApiProperty({ enum: ['women', 'accessories'] })
  @IsIn(['women', 'accessories'])
  category!: 'women' | 'accessories';

  @ApiPropertyOptional({ enum: ['purses', 'watches', 'jewelry'] })
  @IsOptional()
  @IsIn(['purses', 'watches', 'jewelry'])
  accessoryType?: string;

  @ApiProperty({ example: ['new-arrivals', 'festive'], type: [String] })
  @IsArray()
  tags!: string[];

  @ApiProperty({ example: ['casual'], type: [String] })
  @IsArray()
  styles!: string[];

  @ApiProperty()
  @IsString()
  description!: string;

  @ApiProperty({ example: ['XS', 'S', 'M', 'L', 'XL'], type: [String] })
  @IsArray()
  sizes!: string[];

  @ApiPropertyOptional({
    example: [{ name: 'Blush', hex: '#e8b4bc' }],
    type: 'array',
  })
  @IsOptional()
  @IsArray()
  colors?: { name: string; hex: string }[];

  @ApiProperty({ example: [], type: [String] })
  @IsArray()
  images!: string[];

  @ApiProperty({ example: { XS: 5, S: 6, M: 6, L: 5, XL: 2 } })
  @IsObject()
  stock!: Record<string, number>;
}
