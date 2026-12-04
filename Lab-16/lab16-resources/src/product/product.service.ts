import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  private products = [
    { id: 1, name: 'Mouse', price: 799 },
    { id: 2, name: 'Keyboard', price: 1499 },
  ];

  findAll() {
    return this.products;
  }

  findOne(id: number) {
    const product = this.products.find((p) => p.id === id);
    if (!product) return { msg: 'Product not found' };
    return product;
  }

  create(dto: CreateProductDto) {
    if (!dto || !dto.name || typeof dto.price !== 'number' || dto.price < 0) {
      return { msg: 'Please enter valid name and price' };
    }
    const newProduct = {
      id: this.products.length + 1,
      name: dto.name,
      price: dto.price,
    };
    this.products.push(newProduct);
    return newProduct;
  }

  update(id: number, dto: UpdateProductDto) {
    const product = this.products.find((p) => p.id === id);
    if (!product) return { msg: 'Product not found' };
    if (dto.name) product.name = dto.name;
    if (typeof dto.price === 'number' && dto.price >= 0) {
      product.price = dto.price;
    }
    return product;
  }

  remove(id: number) {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) return { msg: 'Product not found' };
    this.products.splice(index, 1);
    return { msg: 'Product deleted' };
  }
}
