import { PartialType } from '@nestjs/swagger';
import { CreateCardDetailsDto } from './create-card-details.dto';

export class UpdateCardDetailsDto extends PartialType(CreateCardDetailsDto) {}
