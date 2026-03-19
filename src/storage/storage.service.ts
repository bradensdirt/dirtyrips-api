import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStorageAssignmentDto } from './dto/create-storage-assignment.dto';
import { UpdateStorageAssignmentDto } from './dto/update-storage-assignment.dto';

@Injectable()
export class StorageService {
  constructor(private readonly prisma: PrismaService) {}

  async findAllLocations() {
    return this.prisma.storage_locations.findMany({
      where: {
        is_active: true,
      },
      orderBy: {
        location_code: 'asc',
      },
    });
  }

  async createStorageAssignment(
    productId: string,
    createStorageAssignmentDto: CreateStorageAssignmentDto,
  ) {
    const location = await this.prisma.storage_locations.findUnique({
      where: {
        location_code: createStorageAssignmentDto.location_code,
      },
    });

    if (!location) {
      throw new NotFoundException(
        `Storage location "${createStorageAssignmentDto.location_code}" not found`,
      );
    }

    const existingCurrentAssignment =
      await this.prisma.product_storage_assignments.findFirst({
        where: {
          product_id: productId,
          is_current: true,
        },
      });

    if (existingCurrentAssignment) {
      throw new ConflictException(
        `Product "${productId}" already has a current storage assignment`,
      );
    }

    return this.prisma.product_storage_assignments.create({
      data: {
        product_id: productId,
        storage_location_id: location.id,
        notes: createStorageAssignmentDto.notes ?? null,
        is_current: true,
      },
    });
  }

  async updateStorageAssignment(
    productId: string,
    updateStorageAssignmentDto: UpdateStorageAssignmentDto,
  ) {
    const location = await this.prisma.storage_locations.findUnique({
      where: {
        location_code: updateStorageAssignmentDto.location_code,
      },
    });

    if (!location) {
      throw new NotFoundException(
        `Storage location "${updateStorageAssignmentDto.location_code}" not found`,
      );
    }

    await this.prisma.product_storage_assignments.updateMany({
      where: {
        product_id: productId,
        is_current: true,
      },
      data: {
        is_current: false,
        removed_at: new Date(),
      },
    });

    return this.prisma.product_storage_assignments.create({
      data: {
        product_id: productId,
        storage_location_id: location.id,
        notes: updateStorageAssignmentDto.notes ?? null,
        is_current: true,
      },
    });
  }
}
