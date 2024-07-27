import { useEffect, useState } from "react";
import { fetchCategories } from "../api/api";
import { Select } from "@telegram-apps/telegram-ui";
import { useShopStore } from "../store/shopInfoStore";
import '@telegram-apps/telegram-ui/dist/styles.css';
import './component.css';

interface CategorySelectProps {
  onSelect: (categoryId: number) => void;
  isForCreate?: boolean;
  productData: any
}

export const CategorySelect = ({ onSelect, isForCreate = false, productData }: CategorySelectProps) => {
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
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

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedCategoryId = e.target.value;
    console.log('Selected Category ID:', selectedCategoryId);
    onSelect(Number(selectedCategoryId));
  };

  return (
      <Select header="Select Category" onChange={handleChange}>
        {isForCreate && <option value="">Select a category</option>}
        {!isForCreate && (
          <option key={productData.categoryId} value={productData.categoryId}>
            {categories.find((category) => category.id === productData.categoryId)?.name}
          </option>
        )}
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </Select>
  );
};
