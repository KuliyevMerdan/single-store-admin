import React, { useEffect, useState } from 'react';
import { fetchCategories } from '../api/api';
import { Cell, Section } from '@telegram-apps/telegram-ui';
import '@telegram-apps/telegram-ui/dist/styles.css';
import { useShopStore } from '../store/shopInfoStore';

interface Category {
  id: string;
  name: string;
}

interface CategoryFilterProps {
  selectedCategory: string;
  onSelect: (categoryId: number) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onSelect }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const shopId = useShopStore((state) => state.shopId);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories(shopId);
        console.log('Fetched categories:', data);
        setCategories(data.categories);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };

    loadCategories();
  }, [shopId]);

  return (
    <Section header="Filter by Category">
        {categories.map((category) => (
          <Cell
            key={category.id}
            onClick={() => onSelect(Number(category.id))}
            selected={selectedCategory === category.id}
          >
            {category.name}
          </Cell>
        ))}
    </Section>
  );
};
