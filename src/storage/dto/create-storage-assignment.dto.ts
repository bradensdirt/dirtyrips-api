import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateStorageAssignmentDto {
  @ApiProperty({
    example: 'BND-001',
  })
  @IsString()
  @IsNotEmpty()
  location_code: string;

  @ApiPropertyOptional({
    example: 'Front page of binder',
  })
  @IsOptional()
  @IsString()
  notes?: string;
}
