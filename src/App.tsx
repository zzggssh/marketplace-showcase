import { useMemo, useState } from 'react';

import { CategoryFilter } from './components/CategoryFilter/CategoryFilter';
import { Footer } from './components/Footer/Footer';
import { HeaderVisualizer } from './components/HeaderVisualizer/HeaderVisualizer';
import { ProductList } from './components/ProductList/ProductList';
import { ProductModal } from './components/ProductModal/ProductModal';
import { SortControl } from './components/SortControl/SortControl';
import { Spinner } from './components/Spinner/Spinner';
import { useProducts } from './hooks/useProducts';
import type { Product } from './types/product';
import type { SortOption } from './types/sort';
import { sortProducts } from './utils/sortProducts';

import styles from './App.module.css';

const App = () => {
  const { products, isLoading, error, refetch } = useProducts();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [sortOption, setSortOption] = useState<SortOption>('none');

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((product) => product.category)));
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (!activeCategory) {
      return products;
    }

    return products.filter((product) => product.category === activeCategory);
  }, [products, activeCategory]);

  const sortedProducts = useMemo(() => {
    return sortProducts(filteredProducts, sortOption);
  }, [filteredProducts, sortOption]);

  return (
    <div>
      <HeaderVisualizer />
      <main className={styles.container}>
        <div className={styles.controls}>
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
          <div className={styles.sortRight}>
            <SortControl value={sortOption} onChange={setSortOption} />
          </div>
        </div>

        {isLoading ? (
          <div className={styles.status}>
            <Spinner label="Загрузка товаров…" />
          </div>
        ) : null}

        {!isLoading && error ? (
          <div className={styles.error}>
            <p>{error}</p>
            <button type="button" className={styles.retryButton} onClick={refetch}>
              Попробовать снова
            </button>
          </div>
        ) : null}

        {!isLoading && !error ? (
          <ProductList
            products={sortedProducts}
            onSelectProduct={(product) => {
              setSelectedProduct(product);
            }}
          />
        ) : null}
      </main>

      {selectedProduct ? (
        <ProductModal product={selectedProduct} onClose={() => {
          setSelectedProduct(null);
        }} />
      ) : null}

      <Footer />
    </div>
  );
};

export default App;
