import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

import type { Product } from '../../types/product';

import styles from './ProductModal.module.css';

type ProductModalProps = {
  product: Product;
  onClose: () => void;
};

export const ProductModal = ({ product, onClose }: ProductModalProps) => {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
      if (event.key === 'Tab') {
        // Focus trap
        const modalEl = modalRef.current;
        if (!modalEl) return;
        const focusable = modalEl.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (event.shiftKey) {
          if (active === first || !modalEl.contains(active)) {
            last.focus();
            event.preventDefault();
          }
        } else {
          if (active === last) {
            first.focus();
            event.preventDefault();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  // Блокируем скролл фона на время открытия модалки и компенсируем ширину скроллбара
  useEffect(() => {
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    const scrollY = window.scrollY;
    const originalDocOverflow = document.documentElement.style.overflow;
    const originalBodyOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const originalPosition = document.body.style.position;
    const originalTop = document.body.style.top;
    const originalWidth = document.body.style.width;
    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    if (scrollBarWidth > 0) {
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    }

    // Set initial focus to close button
    setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    return () => {
      document.documentElement.style.overflow = originalDocOverflow;
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.position = originalPosition;
      document.body.style.top = originalTop;
      document.body.style.width = originalWidth;
      document.body.style.paddingRight = originalPaddingRight;
      window.scrollTo(0, scrollY);
      previouslyFocusedRef.current?.focus?.();
    };
  }, []);

  const modalContent = (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={() => {
        onClose();
      }}
    >
      <div
        ref={modalRef}
        className={styles.modal}
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        <button
          type="button"
          className={styles.closeButton}
          aria-label="Закрыть"
          ref={closeButtonRef}
          onClick={onClose}
        >
          ×
        </button>
        <div className={styles.content}>
          <div className={styles.imageWrapper}>
            <img src={product.image} alt={product.title} className={styles.image} />
          </div>
          <div className={styles.details}>
            <h2 id="product-modal-title" className={styles.title}>{product.title}</h2>
            <p className={styles.category}>{product.category}</p>
            <p className={styles.description}>{product.description}</p>
            <p className={styles.rating}>
              Рейтинг: {product.rating.rate.toFixed(1)} ({product.rating.count})
            </p>
            <p className={styles.price}>{product.price.toLocaleString('ru-RU', { style: 'currency', currency: 'USD' })}</p>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

