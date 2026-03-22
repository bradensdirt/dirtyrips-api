import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UploadedFiles,
  UseInterceptors,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CreateCardDetailsDto } from './dto/create-card-details.dto';
import { UpdateCardDetailsDto } from './dto/update-card-details.dto';
import { CreateGradingDetailsDto } from './dto/create-grading-details.dto';
import { UpdateGradingDetailsDto } from './dto/update-grading-details.dto';
import { ReorderProductImagesDto } from './dto/reorder-product-images.dto';
import { PublicProductsQueryDto } from './dto/public-products-query.dto';
import { CreateSportsDetailsDto } from './dto/create-sports-details.dto';
import { UpdateSportsDetailsDto } from './dto/update-sports-details.dto';
import { CreateTcgDetailsDto } from './dto/create-tcg-details.dto';
import { UpdateTcgDetailsDto } from './dto/update-tcg-details.dto';
import { CreateSealedDetailsDto } from './dto/create-sealed-details.dto';
import { UpdateSealedDetailsDto } from './dto/update-sealed-details.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';

const storage = diskStorage({
  destination: './uploads/products',
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
  },
});

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all products' })
  findAll() {
    return this.productsService.findAll();
  }

  @Get('public')
  @ApiOperation({ summary: 'Get publicly visible products' })
  findPublic(@Query() query: PublicProductsQueryDto) {
    return this.productsService.findPublic(query);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get a single product by slug' })
  @ApiParam({ name: 'slug', example: 'gunnar-henderson-psa10-test' })
  findOneBySlug(@Param('slug') slug: string) {
    return this.productsService.findOneBySlug(slug);
  }

  @Post()
  @ApiOperation({ summary: 'Create a product' })
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a product by id' })
  @ApiParam({
    name: 'id',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(id, updateProductDto);
  }

  @Post(':productId/card-details')
  @ApiOperation({ summary: 'Create card details for a product' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  createCardDetails(
    @Param('productId') productId: string,
    @Body() createCardDetailsDto: CreateCardDetailsDto,
  ) {
    return this.productsService.createCardDetails(
      productId,
      createCardDetailsDto,
    );
  }

  @Patch(':productId/card-details')
  @ApiOperation({ summary: 'Update card details for a product' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  updateCardDetails(
    @Param('productId') productId: string,
    @Body() updateCardDetailsDto: UpdateCardDetailsDto,
  ) {
    return this.productsService.updateCardDetails(
      productId,
      updateCardDetailsDto,
    );
  }
  @Post(':productId/grading-details')
  @ApiOperation({ summary: 'Create grading details for a product' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  createGradingDetails(
    @Param('productId') productId: string,
    @Body() createGradingDetailsDto: CreateGradingDetailsDto,
  ) {
    return this.productsService.createGradingDetails(
      productId,
      createGradingDetailsDto,
    );
  }
  @Patch(':productId/grading-details')
  @ApiOperation({ summary: 'Update grading details for a product' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  updateGradingDetails(
    @Param('productId') productId: string,
    @Body() updateGradingDetailsDto: UpdateGradingDetailsDto,
  ) {
    return this.productsService.updateGradingDetails(
      productId,
      updateGradingDetailsDto,
    );
  }
  @Post(':productId/images')
  @ApiOperation({ summary: 'Upload images for a product' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        files: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
        },
      },
    },
  })
  @UseInterceptors(FilesInterceptor('files', 10, { storage }))
  async uploadImages(
    @Param('productId') productId: string,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    const uploaded: Awaited<ReturnType<ProductsService['addProductImage']>>[] =
      [];

    const existingImages =
      await this.productsService.getImagesForProduct(productId);

    let nextDisplayOrder = existingImages.length;
    const hasPrimary = existingImages.some((img) => img.is_primary);

    for (const file of files) {
      const image = await this.productsService.addProductImage(
        productId,
        `/uploads/products/${file.filename}`,
        nextDisplayOrder,
        file.originalname,
        !hasPrimary && nextDisplayOrder === 0, // 👈 key fix
      );

      uploaded.push(image);
      nextDisplayOrder++;
    }

    return uploaded;
  }
  @Delete('images/:imageId')
  @ApiOperation({ summary: 'Delete a product image by image id' })
  @ApiParam({
    name: 'imageId',
    example: '8f8d2c2e-1111-4444-9999-123456789abc',
  })
  deleteImage(@Param('imageId') imageId: string) {
    return this.productsService.deleteProductImage(imageId);
  }

  @Patch(':productId/images/reorder')
  @ApiOperation({ summary: 'Reorder images for a product' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  reorderImages(
    @Param('productId') productId: string,
    @Body() reorderDto: ReorderProductImagesDto,
  ) {
    return this.productsService.reorderProductImages(productId, reorderDto);
  }

  @Patch('images/:imageId/primary')
  @ApiOperation({ summary: 'Set a product image as primary' })
  @ApiParam({
    name: 'imageId',
    example: '749fa402-9a5f-4b02-95d2-d44871bd0030',
  })
  setPrimaryImage(@Param('imageId') imageId: string) {
    return this.productsService.setPrimaryImage(imageId);
  }

  @Post(':productId/sports-details')
  @ApiOperation({ summary: 'Create sports details for a product' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  createSportsDetails(
    @Param('productId') productId: string,
    @Body() createSportsDetailsDto: CreateSportsDetailsDto,
  ) {
    return this.productsService.createSportsDetails(
      productId,
      createSportsDetailsDto,
    );
  }

  @Patch(':productId/sports-details')
  @ApiOperation({ summary: 'Update sports details for a product' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  updateSportsDetails(
    @Param('productId') productId: string,
    @Body() updateSportsDetailsDto: UpdateSportsDetailsDto,
  ) {
    return this.productsService.updateSportsDetails(
      productId,
      updateSportsDetailsDto,
    );
  }

  @Post(':productId/tcg-details')
  @ApiOperation({ summary: 'Create TCG details for a product' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  createTcgDetails(
    @Param('productId') productId: string,
    @Body() createTcgDetailsDto: CreateTcgDetailsDto,
  ) {
    return this.productsService.createTcgDetails(
      productId,
      createTcgDetailsDto,
    );
  }

  @Patch(':productId/tcg-details')
  @ApiOperation({ summary: 'Update TCG details for a product' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  updateTcgDetails(
    @Param('productId') productId: string,
    @Body() updateTcgDetailsDto: UpdateTcgDetailsDto,
  ) {
    return this.productsService.updateTcgDetails(
      productId,
      updateTcgDetailsDto,
    );
  }

  @Post(':productId/sealed-details')
  @ApiOperation({ summary: 'Create sealed product details' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  createSealedDetails(
    @Param('productId') productId: string,
    @Body() createSealedDetailsDto: CreateSealedDetailsDto,
  ) {
    return this.productsService.createSealedDetails(
      productId,
      createSealedDetailsDto,
    );
  }

  @Patch(':productId/sealed-details')
  @ApiOperation({ summary: 'Update sealed product details' })
  @ApiParam({
    name: 'productId',
    example: '6b4dcb2a-0cf4-43b2-802d-9c334734cfe2',
  })
  updateSealedDetails(
    @Param('productId') productId: string,
    @Body() updateSealedDetailsDto: UpdateSealedDetailsDto,
  ) {
    return this.productsService.updateSealedDetails(
      productId,
      updateSealedDetailsDto,
    );
  }
}
