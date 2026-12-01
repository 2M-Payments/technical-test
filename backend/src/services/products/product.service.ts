import { injectable } from 'tsyringe';

import { DatabaseService } from '~/database/database.service';
import { Product } from '~/database/entities/product.entity';

export type CreateProductInput = {
  name: string;
  description?: string | null;
  price: number;
  status?: string;
};

export type UpdateProductInput = Partial<CreateProductInput>;

@injectable()
export class ProductService {
  constructor(private readonly database: DatabaseService) {}

  private get repository() {
    return this.database.dataSource.getRepository(Product);
  }

  findAll(): Promise<Product[]> {
    return this.repository.find({ order: { createdAt: 'DESC' } });
  }

  findById(id: number): Promise<Product | null> {
    return this.repository.findOneBy({ id });
  }

  create(input: CreateProductInput): Promise<Product> {
    return this.repository.save(this.repository.create(input));
  }

  async update(id: number, input: UpdateProductInput): Promise<Product | null> {
    const product = await this.findById(id);

    if (product) {
      Object.assign(product, input);

      return this.repository.save(product);
    }

    return null;
  }

  async remove(id: number): Promise<boolean> {
    const product = await this.findById(id);

    if (product) {
      await this.repository.remove(product);

      return true;
    }

    return false;
  }
}
