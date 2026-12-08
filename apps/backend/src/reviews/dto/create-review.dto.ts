import { IsInt, IsString, IsUUID, Max, Min } from 'class-validator';

export class CreateReviewDto {
  @IsUUID() productId!: string;
  @IsString() authorName!: string;
  @IsInt() @Min(1) @Max(5) rating!: number;
  @IsString() body!: string;
  @IsString() turnstileToken!: string;
}
