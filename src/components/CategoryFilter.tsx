import React, { useEffect, useState } from 'react';
import { fetchCategories } from '../api/api';
import { Select, List } from '@telegram-apps/telegram-ui';
import '@telegram-apps/telegram-ui/dist/styles.css';
import { useUserStore } from '../store/userStore';

export const CategoryFilter = ({ selectedCategory, onSelect }: { selectedCategory: string; onSelect: (categoryId: number) => void }) => {
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const shopId = useUserStore((state) => state.shopId);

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

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedCategoryId = e.target.value;
    console.log('Selected Category ID:', selectedCategoryId);
    onSelect(Number(selectedCategoryId));
  };

  return (
    <List>
      <Select header="Filter by Category" value={selectedCategory} onChange={handleChange}>
        <option value="">All Categories</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </Select>
    </List>
  );
};
