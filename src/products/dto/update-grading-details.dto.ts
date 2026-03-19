import { PartialType } from '@nestjs/swagger';
import { CreateGradingDetailsDto } from './create-grading-details.dto';

export class UpdateGradingDetailsDto extends PartialType(
  CreateGradingDetailsDto,
) {}
