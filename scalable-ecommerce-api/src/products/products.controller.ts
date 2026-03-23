import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { AuthGuard } from '@nestjs/passport';
import { CacheInterceptor } from '@nestjs/cache-manager';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @UseInterceptors(CacheInterceptor)
  @Get()
  getAll() {
    return this.productsService.getAllProducts();
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.productsService.getProductById(+id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  createOne(@Body() body: CreateProductDto) {
    return this.productsService.createProduct(body);
  }
}
