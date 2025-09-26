import clsx from 'clsx';

import styles from './CategoryFilter.module.css';

type CategoryFilterProps = {
  categories: string[];
  activeCategory: string | null;
  onSelectCategory: (category: string | null) => void;
};

export const CategoryFilter = ({
  categories,
  activeCategory,
  onSelectCategory,
}: CategoryFilterProps) => {
  return (
    <div className={clsx(styles.container, styles.scrollable)}>
      <button
        type="button"
        className={clsx(styles.button, {
          [styles.buttonActive]: activeCategory === null,
        })}
        onClick={() => {
          onSelectCategory(null);
        }}
      >
        Показать все
      </button>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={clsx(styles.button, {
            [styles.buttonActive]: activeCategory === category,
          })}
          onClick={() => {
            onSelectCategory(category);
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

