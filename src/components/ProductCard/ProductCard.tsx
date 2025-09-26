import type { KeyboardEvent } from 'react';

import type { Product } from '../../types/product';

import styles from './ProductCard.module.css';

type ProductCardProps = {
  product: Product;
  onSelect: (product: Product) => void;
};

export const ProductCard = ({ product, onSelect }: ProductCardProps) => {
  const handleClick = () => {
    onSelect(product);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(product);
    }
  };

  return (
    <article
      className={styles.card}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.imageWrapper}>
        <img src={product.image} alt={product.title} className={styles.image} loading="lazy" />
      </div>
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.category}>{product.category}</p>
      <p className={styles.rating}>
        Рейтинг: {product.rating.rate.toFixed(1)} ({product.rating.count})
      </p>
      <p className={styles.price}>{product.price.toLocaleString('ru-RU', { style: 'currency', currency: 'USD' })}</p>
    </article>
  );
};

