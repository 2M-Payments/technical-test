import { logger } from '@rsbuild/core';
import { injectable } from 'tsyringe';
import 'reflect-metadata';

import { DatabaseService } from '~/database/database.service';
import { Product } from '~/database/entities/product.entity';

export type CreateProductInput = {
  name: string;
  price: number;
} & Partial<{
  description: string;
  enabled: boolean;
}>;

export type UpdateProductInput = Partial<CreateProductInput>;

@injectable()
export class ProductService {
  constructor(private readonly database: DatabaseService) {}

  private get repository() {
    return this.database.dataSource.getRepository(Product);
  }

  async findAll(): Promise<Product[]> {
    logger.info('Listing products');

    try {
      const products = await this.repository.find({
        order: { createdAt: 'DESC' },
      });

      logger.info('Listed products', { count: products.length });

      return products;
    } catch (error) {
      logger.error('Failed to list products', error);
      return [];
    }
  }

  async findById(id: number): Promise<Product | null> {
    try {
      logger.info('Finding product', { id });
      const product = await this.repository.findOneBy({ id });

      logger.info(product ? 'Found product' : 'Product not found', { id });

      return product;
    } catch (error) {
      logger.error('Failed to find product', error);
      return null;
    }
  }

  async create(input: CreateProductInput): Promise<Product | null> {
    try {
      logger.info('Creating product', { name: input.name });
      const product = this.repository.create(input);
      const createdProduct = await this.repository.save(product);

      logger.info('Created product', { id: createdProduct.id });

      return createdProduct;
    } catch (error) {
      logger.error('Failed to create product', error);
      return null;
    }
  }

  async update(id: number, input: UpdateProductInput): Promise<Product | null> {
    logger.info('Updating product', { id, fields: Object.keys(input) });

    try {
      const product = await this.findById(id);

      if (!product) {
        logger.info('Product not found for update', { id });
        return null;
      }

      Object.assign(product, input);
      const updatedProduct = await this.repository.save(product);

      logger.info('Updated product', { id: updatedProduct.id });

      return updatedProduct;
    } catch (error) {
      logger.error('Failed to update product', error);
      return null;
    }
  }

  async remove(id: number): Promise<boolean> {
    logger.info('Removing product', { id });

    try {
      const product = await this.findById(id);

      if (!product) {
        logger.info('Product not found for removal', { id });
        return false;
      }

      await this.repository.remove(product);

      logger.info('Removed product', { id });

      return true;
    } catch (error) {
      logger.error('Failed to remove product', error);
      return false;
    }
  }
}
