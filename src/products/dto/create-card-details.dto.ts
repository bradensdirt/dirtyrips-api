import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateCardDetailsDto {
  @ApiPropertyOptional({ example: 2023 })
  @IsOptional()
  @IsInt()
  @Min(1800)
  year?: number;

  @ApiPropertyOptional({ example: 'Topps' })
  @IsOptional()
  @IsString()
  brand?: string;

  @ApiPropertyOptional({ example: 'Topps Chrome' })
  @IsOptional()
  @IsString()
  set_name?: string;

  @ApiPropertyOptional({ example: 'RA-GH' })
  @IsOptional()
  @IsString()
  card_number?: string;

  @ApiPropertyOptional({ example: 'Gunnar Henderson' })
  @IsOptional()
  @IsString()
  subject_name?: string;

  @ApiPropertyOptional({ example: 'Refractor' })
  @IsOptional()
  @IsString()
  parallel?: string;

  @ApiPropertyOptional({ example: 'Image Variation' })
  @IsOptional()
  @IsString()
  variation?: string;

  @ApiPropertyOptional({ example: 'NM', enum: ['NM', 'LP', 'MP', 'HP', 'DMG'] })
  @IsOptional()
  @IsString()
  @IsIn(['NM', 'LP', 'MP', 'HP', 'DMG'])
  condition?: string;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  is_autograph?: boolean;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  is_relic?: boolean;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  is_numbered?: boolean;

  @ApiPropertyOptional({ example: 99 })
  @IsOptional()
  @IsInt()
  @Min(1)
  print_run?: number;

  @ApiPropertyOptional({ example: '15/99' })
  @IsOptional()
  @IsString()
  serial_number?: string;
}
