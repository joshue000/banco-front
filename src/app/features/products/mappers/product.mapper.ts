import { Product } from '../models/product.model';
import { ProductDto } from '../dto/product.dto';

// [DP-MAPPER] Data Mapper Pattern - Transforms between domain models and DTOs
export class ProductMapper {

  static fromDto(dto: ProductDto): Product {
    return {
      id: dto.id,
      name: dto.name,
      description: dto.description,
      logo: dto.logo,
      releaseDate: dto.date_release,
      revisionDate: dto.date_revision
    };
  }

  static toDto(product: Product): ProductDto {
    return {
      id: product.id,
      name: product.name,
      description: product.description,
      logo: product.logo,
      date_release: product.releaseDate,
      date_revision: product.revisionDate
    };
  }

  static fromDtoList(dtos: ProductDto[]): Product[] {
    return dtos.map(dto => this.fromDto(dto));
  }
}