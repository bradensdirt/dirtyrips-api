import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsString,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class ReorderProductImageItemDto {
  @ApiProperty({
    example: '8f8d2c2e-1111-4444-9999-123456789abc',
  })
  @IsUUID()
  imageId: string;

  @ApiProperty({
    example: 0,
  })
  @IsInt()
  @Min(0)
  displayOrder: number;
}

export class ReorderProductImagesDto {
  @ApiProperty({
    type: [ReorderProductImageItemDto],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ReorderProductImageItemDto)
  images: ReorderProductImageItemDto[];
}
