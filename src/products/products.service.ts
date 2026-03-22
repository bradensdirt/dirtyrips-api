import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CreateCardDetailsDto } from './dto/create-card-details.dto';
import { UpdateCardDetailsDto } from './dto/update-card-details.dto';
import { CreateGradingDetailsDto } from './dto/create-grading-details.dto';
import { UpdateGradingDetailsDto } from './dto/update-grading-details.dto';
import { PublicProductsQueryDto } from './dto/public-products-query.dto';
import { CreateSportsDetailsDto } from './dto/create-sports-details.dto';
import { UpdateSportsDetailsDto } from './dto/update-sports-details.dto';
import { CreateTcgDetailsDto } from './dto/create-tcg-details.dto';
import { UpdateTcgDetailsDto } from './dto/update-tcg-details.dto';
import { CreateSealedDetailsDto } from './dto/create-sealed-details.dto';
import { UpdateSealedDetailsDto } from './dto/update-sealed-details.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.products.findMany({
      include: {
        product_images: {
          orderBy: {
            display_order: 'asc',
          },
        },
        card_details: true,
        grading_details: true,
        sports_card_details: true,
        tcg_card_details: true,
        sealed_product_details: true,

        product_storage_assignments: {
          where: {
            is_current: true,
          },
          include: {
            storage_locations: true,
          },
        },
      },
    });
  }

  async findOneBySlug(slug: string) {
    const product = await this.prisma.products.findUnique({
      where: {
        slug,
      },
      include: {
        product_images: {
          orderBy: {
            display_order: 'asc',
          },
        },
        card_details: true,
        grading_details: true,
        sports_card_details: true,
        tcg_card_details: true,
        sealed_product_details: true,

        product_storage_assignments: {
          where: {
            is_current: true,
          },
          include: {
            storage_locations: true,
          },
        },
      },
    });

    if (!product) {
      throw new NotFoundException(`Product with slug "${slug}" not found`);
    }

    return product;
  }

  async findPublic(query: PublicProductsQueryDto) {
    const where: any = {
      status: 'ACTIVE',
      quantity: {
        gt: 0,
      },
    };

    // Filters
    if (query.category) {
      where.category = query.category;
    }

    if (query.product_type) {
      where.product_type = query.product_type;
    }

    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
      where.price = {};

      if (query.minPrice !== undefined) {
        where.price.gte = query.minPrice;
      }

      if (query.maxPrice !== undefined) {
        where.price.lte = query.maxPrice;
      }
    }

    if (query.search) {
      where.OR = [
        {
          title: {
            contains: query.search,
            mode: 'insensitive',
          },
        },
        {
          description: {
            contains: query.search,
            mode: 'insensitive',
          },
        },
      ];
    }

    // Pagination defaults
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    const skip = (page - 1) * limit;

    // Sorting
    let orderBy: any = { created_at: 'desc' };

    if (query.sort === 'price_asc') {
      orderBy = { price: 'asc' };
    } else if (query.sort === 'price_desc') {
      orderBy = { price: 'desc' };
    }

    const [products, total] = await Promise.all([
      this.prisma.products.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          product_images: {
            orderBy: {
              display_order: 'asc',
            },
          },
          card_details: true,
          grading_details: true,
          sports_card_details: true,
          tcg_card_details: true,
          sealed_product_details: true,
          product_storage_assignments: {
            where: {
              is_current: true,
            },
            include: {
              storage_locations: true,
            },
          },
        },
      }),
      this.prisma.products.count({ where }),
    ]);

    return {
      data: products,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async create(createProductDto: CreateProductDto) {
    return this.prisma.products.create({
      data: {
        title: createProductDto.title,
        slug: createProductDto.slug,
        description: createProductDto.description ?? null,
        price: createProductDto.price,
        quantity: createProductDto.quantity,
        product_type: createProductDto.product_type,
        category: createProductDto.category,
        status: createProductDto.status,
      },
    });
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    return this.prisma.products.update({
      where: { id },
      data: {
        ...updateProductDto,
        description:
          updateProductDto.description !== undefined
            ? updateProductDto.description
            : undefined,
      },
    });
  }

  async createCardDetails(
    productId: string,
    createCardDetailsDto: CreateCardDetailsDto,
  ) {
    return this.prisma.card_details.create({
      data: {
        product_id: productId,
        ...createCardDetailsDto,
      },
    });
  }

  async updateCardDetails(
    productId: string,
    updateCardDetailsDto: UpdateCardDetailsDto,
  ) {
    return this.prisma.card_details.update({
      where: {
        product_id: productId,
      },
      data: {
        ...updateCardDetailsDto,
      },
    });
  }
  async createGradingDetails(
    productId: string,
    createGradingDetailsDto: CreateGradingDetailsDto,
  ) {
    return this.prisma.grading_details.create({
      data: {
        product_id: productId,
        ...createGradingDetailsDto,
      },
    });
  }
  async updateGradingDetails(
    productId: string,
    updateGradingDetailsDto: UpdateGradingDetailsDto,
  ) {
    return this.prisma.grading_details.update({
      where: {
        product_id: productId,
      },
      data: {
        ...updateGradingDetailsDto,
      },
    });
  }

  async addProductImage(
    productId: string,
    imageUrl: string,
    displayOrder = 0,
    altText?: string,
    isPrimary = false,
  ) {
    return this.prisma.product_images.create({
      data: {
        product_id: productId,
        image_url: imageUrl,
        display_order: displayOrder,
        alt_text: altText ?? null,
        is_primary: isPrimary,
      },
    });
  }

  async getNextImageDisplayOrder(productId: string) {
    const existingImages = await this.prisma.product_images.findMany({
      where: { product_id: productId },
      orderBy: { display_order: 'desc' },
      take: 1,
    });

    if (existingImages.length === 0) {
      return 0;
    }

    return existingImages[0].display_order + 1;
  }

  async getImagesForProduct(productId: string) {
    return this.prisma.product_images.findMany({
      where: { product_id: productId },
      orderBy: { display_order: 'asc' },
    });
  }
  async deleteProductImage(imageId: string) {
    const image = await this.prisma.product_images.findUnique({
      where: { id: imageId },
    });

    if (!image) {
      throw new NotFoundException(`Image with id "${imageId}" not found`);
    }

    const wasPrimary = image.is_primary;
    const productId = image.product_id;

    await this.prisma.product_images.delete({
      where: { id: imageId },
    });

    if (wasPrimary) {
      const nextImage = await this.prisma.product_images.findFirst({
        where: { product_id: productId },
        orderBy: { display_order: 'asc' },
      });

      if (nextImage) {
        await this.prisma.product_images.update({
          where: { id: nextImage.id },
          data: { is_primary: true },
        });
      }
    }

    return { message: 'Image deleted successfully' };
  }

  async reorderProductImages(
    productId: string,
    reorderDto: { images: { imageId: string; displayOrder: number }[] },
  ) {
    const existingImages = await this.prisma.product_images.findMany({
      where: { product_id: productId },
      select: { id: true },
    });

    const existingImageIds = new Set(existingImages.map((img) => img.id));

    for (const image of reorderDto.images) {
      if (!existingImageIds.has(image.imageId)) {
        throw new NotFoundException(
          `Image "${image.imageId}" does not belong to product "${productId}"`,
        );
      }
    }

    await this.prisma.$transaction(
      reorderDto.images.map((image) =>
        this.prisma.product_images.update({
          where: { id: image.imageId },
          data: { display_order: image.displayOrder },
        }),
      ),
    );

    return this.prisma.product_images.findMany({
      where: { product_id: productId },
      orderBy: { display_order: 'asc' },
    });
  }

  async setPrimaryImage(imageId: string) {
    const image = await this.prisma.product_images.findUnique({
      where: { id: imageId },
    });

    if (!image) {
      throw new NotFoundException(`Image with id "${imageId}" not found`);
    }

    await this.prisma.$transaction([
      this.prisma.product_images.updateMany({
        where: {
          product_id: image.product_id,
        },
        data: {
          is_primary: false,
        },
      }),
      this.prisma.product_images.update({
        where: { id: imageId },
        data: {
          is_primary: true,
        },
      }),
    ]);

    return this.prisma.product_images.findMany({
      where: {
        product_id: image.product_id,
      },
      orderBy: {
        display_order: 'asc',
      },
    });
  }

  async createSportsDetails(
    productId: string,
    createSportsDetailsDto: CreateSportsDetailsDto,
  ) {
    return this.prisma.sports_card_details.create({
      data: {
        product_id: productId,
        ...createSportsDetailsDto,
      },
    });
  }

  async updateSportsDetails(
    productId: string,
    updateSportsDetailsDto: UpdateSportsDetailsDto,
  ) {
    return this.prisma.sports_card_details.update({
      where: {
        product_id: productId,
      },
      data: {
        ...updateSportsDetailsDto,
      },
    });
  }

  async createTcgDetails(
    productId: string,
    createTcgDetailsDto: CreateTcgDetailsDto,
  ) {
    return this.prisma.tcg_card_details.create({
      data: {
        product_id: productId,
        ...createTcgDetailsDto,
      },
    });
  }

  async updateTcgDetails(
    productId: string,
    updateTcgDetailsDto: UpdateTcgDetailsDto,
  ) {
    return this.prisma.tcg_card_details.update({
      where: {
        product_id: productId,
      },
      data: {
        ...updateTcgDetailsDto,
      },
    });
  }

  async createSealedDetails(
    productId: string,
    createSealedDetailsDto: CreateSealedDetailsDto,
  ) {
    return this.prisma.sealed_product_details.create({
      data: {
        product_id: productId,
        ...createSealedDetailsDto,
      },
    });
  }

  async updateSealedDetails(
    productId: string,
    updateSealedDetailsDto: UpdateSealedDetailsDto,
  ) {
    return this.prisma.sealed_product_details.update({
      where: {
        product_id: productId,
      },
      data: {
        ...updateSealedDetailsDto,
      },
    });
  }
}
