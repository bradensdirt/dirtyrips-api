import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateSealedDetailsDto {
  @ApiProperty({
    example: 'POKEMON',
    enum: ['POKEMON', 'MAGIC', 'YUGIOH', 'ONE_PIECE', 'OTHER_TCG'],
  })
  @IsString()
  @IsIn(['POKEMON', 'MAGIC', 'YUGIOH', 'ONE_PIECE', 'OTHER_TCG'])
  game: string;

  @ApiPropertyOptional({
    example: 'BOOSTER_BOX',
    enum: ['BOOSTER_BOX', 'BOOSTER_PACK', 'ETB', 'TIN', 'OTHER'],
  })
  @IsOptional()
  @IsString()
  @IsIn(['BOOSTER_BOX', 'BOOSTER_PACK', 'ETB', 'TIN', 'OTHER'])
  product_format?: string;

  @ApiPropertyOptional({
    example: 2023,
  })
  @IsOptional()
  @IsInt()
  @Min(1900)
  release_year?: number;
}
