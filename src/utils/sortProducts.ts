import type { Product } from '../types/product';
import type { SortOption } from '../types/sort';

export const sortProducts = (products: Product[], sortOption: SortOption): Product[] => {
  switch (sortOption) {
    case 'price-asc':
      return [...products].sort((a, b) => a.price - b.price);
    case 'price-desc':
      return [...products].sort((a, b) => b.price - a.price);
    case 'rating':
      return [...products].sort((a, b) => b.rating.rate - a.rating.rate);
    case 'sales':
      return [...products].sort((a, b) => b.rating.count - a.rating.count);
    case 'none':
    default:
      return products;
  }
};

