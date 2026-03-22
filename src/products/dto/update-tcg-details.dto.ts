import { PartialType } from '@nestjs/swagger';
import { CreateTcgDetailsDto } from './create-tcg-details.dto';

export class UpdateTcgDetailsDto extends PartialType(CreateTcgDetailsDto) {}
