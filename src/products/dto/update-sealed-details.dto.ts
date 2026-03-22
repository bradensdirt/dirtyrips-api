import { PartialType } from '@nestjs/swagger';
import { CreateSealedDetailsDto } from './create-sealed-details.dto';

export class UpdateSealedDetailsDto extends PartialType(
  CreateSealedDetailsDto,
) {}
