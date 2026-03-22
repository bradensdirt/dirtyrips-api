import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString } from 'class-validator';

export class CreateTcgDetailsDto {
  @ApiProperty({
    example: 'POKEMON',
    enum: ['POKEMON', 'MAGIC', 'YUGIOH', 'ONE_PIECE', 'OTHER_TCG'],
  })
  @IsString()
  @IsIn(['POKEMON', 'MAGIC', 'YUGIOH', 'ONE_PIECE', 'OTHER_TCG'])
  game: string;

  @ApiPropertyOptional({
    example: 'Ultra Rare',
  })
  @IsOptional()
  @IsString()
  rarity?: string;

  @ApiPropertyOptional({
    example: 'ENGLISH',
  })
  @IsOptional()
  @IsString()
  language?: string;
}
