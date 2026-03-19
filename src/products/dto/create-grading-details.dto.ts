import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateGradingDetailsDto {
  @ApiProperty({
    example: 'PSA',
    enum: ['PSA', 'BGS', 'SGC', 'CGC', 'OTHER'],
  })
  @IsString()
  @IsIn(['PSA', 'BGS', 'SGC', 'CGC', 'OTHER'])
  grading_company: string;

  @ApiProperty({
    example: 10,
  })
  @IsNumber()
  @Min(1)
  @Max(10)
  grade: number;

  @ApiPropertyOptional({
    example: '83948291',
  })
  @IsOptional()
  @IsString()
  cert_number?: string;
}
