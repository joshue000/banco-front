import { ProductMapper } from './product.mapper';
import { Product } from '../models/product.model';
import { ProductDto } from '../dto/product.dto';

describe('ProductMapper', () => {
  const mockDto: ProductDto = {
    id: 'test-1',
    name: 'Test',
    description: 'Desc',
    logo: 'logo.png',
    date_release: '2024-01-01',
    date_revision: '2025-01-01'
  };

  const mockProduct: Product = {
    id: 'test-1',
    name: 'Test',
    description: 'Desc',
    logo: 'logo.png',
    releaseDate: '2024-01-01',
    revisionDate: '2025-01-01'
  };

  it('should map from DTO to Product', () => {
    const result = ProductMapper.fromDto(mockDto);
    expect(result).toEqual(mockProduct);
  });

  it('should map from Product to DTO', () => {
    const result = ProductMapper.toDto(mockProduct);
    expect(result).toEqual(mockDto);
  });

  it('should map from DTO list to Product list', () => {
    const result = ProductMapper.fromDtoList([mockDto, mockDto]);
    expect(result.length).toBe(2);
    expect(result[0]).toEqual(mockProduct);
  });
});
