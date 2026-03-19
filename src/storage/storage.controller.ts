import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { StorageService } from './storage.service';
import { CreateStorageAssignmentDto } from './dto/create-storage-assignment.dto';
import { UpdateStorageAssignmentDto } from './dto/update-storage-assignment.dto';

@ApiTags('storage')
@Controller()
export class StorageController {
  constructor(private readonly storageService: StorageService) {}

  @Get('storage-locations')
  @ApiOperation({ summary: 'Get all active storage locations' })
  findAllLocations() {
    return this.storageService.findAllLocations();
  }

  @Post('products/:productId/storage-assignment')
  @ApiOperation({ summary: 'Create a storage assignment for a product' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  createStorageAssignment(
    @Param('productId') productId: string,
    @Body() createStorageAssignmentDto: CreateStorageAssignmentDto,
  ) {
    return this.storageService.createStorageAssignment(
      productId,
      createStorageAssignmentDto,
    );
  }

  @Patch('products/:productId/storage-assignment')
  @ApiOperation({ summary: 'Update a product storage assignment' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  updateStorageAssignment(
    @Param('productId') productId: string,
    @Body() updateStorageAssignmentDto: UpdateStorageAssignmentDto,
  ) {
    return this.storageService.updateStorageAssignment(
      productId,
      updateStorageAssignmentDto,
    );
  }
}
