import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsIn, IsOptional, IsString } from 'class-validator';

export class CreateSportsDetailsDto {
  @ApiPropertyOptional({
    example: 'Gunnar Henderson',
  })
  @IsOptional()
  @IsString()
  player_name?: string;

  @ApiPropertyOptional({
    example: 'Orioles',
  })
  @IsOptional()
  @IsString()
  team?: string;

  @ApiPropertyOptional({
    example: 'MLB',
    enum: ['MLB', 'NFL', 'NBA', 'NHL', 'MLS', 'NCAA', 'OTHER'],
  })
  @IsOptional()
  @IsString()
  @IsIn(['MLB', 'NFL', 'NBA', 'NHL', 'MLS', 'NCAA', 'OTHER'])
  league?: string;

  @ApiPropertyOptional({
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  rookie?: boolean;
}
