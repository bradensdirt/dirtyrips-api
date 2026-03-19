import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsIn, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class PublicProductsQueryDto {
  @ApiPropertyOptional({
    enum: [
      'POKEMON',
      'BASEBALL',
      'FOOTBALL',
      'BASKETBALL',
      'HOCKEY',
      'SOCCER',
      'MAGIC',
      'YUGIOH',
      'ONE_PIECE',
      'OTHER_TCG',
      'OTHER',
    ],
  })
  @IsOptional()
  @IsString()
  @IsIn([
    'POKEMON',
    'BASEBALL',
    'FOOTBALL',
    'BASKETBALL',
    'HOCKEY',
    'SOCCER',
    'MAGIC',
    'YUGIOH',
    'ONE_PIECE',
    'OTHER_TCG',
    'OTHER',
  ])
  category?: string;

  @ApiPropertyOptional({
    enum: ['CARD', 'SEALED', 'LOT', 'SUPPLIES'],
  })
  @IsOptional()
  @IsString()
  @IsIn(['CARD', 'SEALED', 'LOT', 'SUPPLIES'])
  product_type?: string;

  @ApiPropertyOptional({ example: 50 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  minPrice?: number;

  @ApiPropertyOptional({ example: 200 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  maxPrice?: number;

  @ApiPropertyOptional({ example: 'gunnar' })
  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.trim())
  search?: string;

  @ApiPropertyOptional({
    enum: ['newest', 'price_asc', 'price_desc'],
  })
  @IsOptional()
  @IsIn(['newest', 'price_asc', 'price_desc'])
  sort?: 'newest' | 'price_asc' | 'price_desc';

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ example: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit?: number;
}
