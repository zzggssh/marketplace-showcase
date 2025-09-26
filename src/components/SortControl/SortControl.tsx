import type { SortOption } from '../../types/sort';

import clsx from 'clsx';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import styles from './SortControl.module.css';

type SortControlProps = {
  value: SortOption;
  onChange: (value: SortOption) => void;
};

const OPTION_LABELS: Record<SortOption, string> = {
  none: 'Без сортировки',
  'price-asc': 'Цена: по возрастанию',
  'price-desc': 'Цена: по убыванию',
  rating: 'Рейтинг',
  sales: 'По продажам',
};

export const SortControl = ({ value, onChange }: SortControlProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [menuPos, setMenuPos] = useState<{ top: number; left: number; width: number }>({ top: 0, left: 0, width: 0 });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useLayoutEffect(() => {
    const updatePosition = () => {
      if (!isOpen || !triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      const top = rect.bottom + 8; // 8px offset
      const left = Math.max(8, Math.min(rect.right - 220, window.innerWidth - 8 - 220));
      setMenuPos({ top, left, width: rect.width });
    };

    updatePosition();

    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);
    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [isOpen]);

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <button
        type="button"
        className={styles.trigger}
        ref={triggerRef}
        onClick={() => {
          setIsOpen((prev) => !prev);
        }}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls="sort-menu"
      >
        <span>{OPTION_LABELS[value]}</span>
        <span aria-hidden>▾</span>
      </button>

      {isOpen ? (
        <div
          id="sort-menu"
          ref={menuRef}
          className={styles.menu}
          role="menu"
          style={{ top: menuPos.top, left: menuPos.left }}
        >
          {(Object.keys(OPTION_LABELS) as SortOption[]).map((option) => (
            <button
              key={option}
              type="button"
              className={clsx(styles.menuButton, {
                [styles.menuButtonActive]: value === option,
              })}
              role="menuitemradio"
              aria-checked={value === option}
              tabIndex={0}
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
            >
              {OPTION_LABELS[option]}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
};

