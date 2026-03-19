import { PartialType } from '@nestjs/swagger';
import { CreateStorageAssignmentDto } from './create-storage-assignment.dto';

export class UpdateStorageAssignmentDto extends PartialType(
  CreateStorageAssignmentDto,
) {}
