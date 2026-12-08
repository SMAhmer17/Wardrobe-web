import { Type } from 'class-transformer';
import {
  IsArray,
  IsEmail,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

class OrderCustomerDto {
  @IsString() name!: string;
  @IsEmail() email!: string;
  @IsString() phone!: string;
  @IsString() address!: string;
  @IsString() city!: string;
}

class OrderItemDto {
  @IsString() lineId!: string;
  @IsString() slug!: string;
  @IsString() name!: string;
  @IsNumber() price!: number;
  @IsOptional() @IsString() size?: string;
  @IsOptional() @IsString() color?: string;
  @IsNumber() qty!: number;
}

export class CreateOrderDto {
  @ValidateNested()
  @Type(() => OrderCustomerDto)
  customer!: OrderCustomerDto;

  @IsIn(['cod', 'jazzcash'])
  paymentMethod!: 'cod' | 'jazzcash';

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items!: OrderItemDto[];

  @IsNumber() subtotal!: number;

  @IsString() turnstileToken!: string;
}
