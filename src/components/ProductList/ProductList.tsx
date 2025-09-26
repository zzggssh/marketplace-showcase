import type { Product } from '../../types/product';
import { ProductCard } from '../ProductCard/ProductCard';

import styles from './ProductList.module.css';

type ProductListProps = {
  products: Product[];
  onSelectProduct: (product: Product) => void;
};

export const ProductList = ({ products, onSelectProduct }: ProductListProps) => {
  if (products.length === 0) {
    return <div className={styles.message}>Нет товаров</div>;
  }

  return (
    <div className={styles.list}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onSelect={onSelectProduct} />
      ))}
    </div>
  );
};

