import { describe, expect, it } from 'vitest';

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  rating: { rate: number; count: number };
};

const byCategory = (products: Product[], category: string | null) =>
  category ? products.filter((p) => p.category === category) : products;

describe('product filtering', () => {
  const base: Product[] = [
    { id: 1, title: 'A', price: 10, category: "men's clothing", rating: { rate: 4, count: 10 } },
    { id: 2, title: 'B', price: 20, category: "jewelery", rating: { rate: 4, count: 10 } },
    { id: 3, title: 'C', price: 30, category: "men's clothing", rating: { rate: 4, count: 10 } },
  ];

  it('returns all when category is null', () => {
    expect(byCategory(base, null)).toHaveLength(3);
  });

  it('filters by category', () => {
    const res = byCategory(base, "men's clothing");
    expect(res).toHaveLength(2);
    expect(res.every((p) => p.category === "men's clothing")).toBe(true);
  });
});

