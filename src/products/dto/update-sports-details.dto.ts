import { PartialType } from '@nestjs/swagger';
import { CreateSportsDetailsDto } from './create-sports-details.dto';

export class UpdateSportsDetailsDto extends PartialType(
  CreateSportsDetailsDto,
) {}
