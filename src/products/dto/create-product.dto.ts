import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDecimal,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({
    example: '2023 Topps Chrome Gunnar Henderson PSA 10',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'gunnar-henderson-psa10-test',
  })
  @IsString()
  @IsNotEmpty()
  slug: string;

  @ApiPropertyOptional({
    example: 'Test product description',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: '120.00',
  })
  @IsDecimal()
  price: string;

  @ApiProperty({
    example: 1,
  })
  @IsInt()
  @Min(0)
  quantity: number;

  @ApiProperty({
    example: 'CARD',
    enum: ['CARD', 'SEALED', 'LOT', 'SUPPLIES'],
  })
  @IsString()
  @IsIn(['CARD', 'SEALED', 'LOT', 'SUPPLIES'])
  product_type: string;

  @ApiProperty({
    example: 'BASEBALL',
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
  category: string;

  @ApiProperty({
    example: 'DRAFT',
    enum: ['DRAFT', 'ACTIVE', 'SOLD', 'HIDDEN', 'ARCHIVED'],
  })
  @IsString()
  @IsIn(['DRAFT', 'ACTIVE', 'SOLD', 'HIDDEN', 'ARCHIVED'])
  status: string;
}
