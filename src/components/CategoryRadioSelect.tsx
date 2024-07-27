import React from "react";

import { useNavigate } from "react-router-dom";
import { useCategoriesStore } from "../store/categoriesStore";

interface CategorySelectProps {
  currentCategoryId: number;
  onSelect: (categoryId: number) => void;
}

const CategoryRadioSelect: React.FC<CategorySelectProps> = ({
  currentCategoryId,
  onSelect,
}) => {
  const { categories } = useCategoriesStore();
  const navigate = useNavigate();

  const handleCategoryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedCategoryId = parseInt(event.target.value, 10);
    onSelect(selectedCategoryId);
    navigate("/product/edit", { state: { selectedCategoryId } });
  };

  return (
    <div>
      {categories.map((category) => (
        <label key={category.id}>
          <input
            type="radio"
            value={category.id}
            checked={category.id === currentCategoryId}
            onChange={handleCategoryChange}
          />
          {category.name}
        </label>
      ))}
    </div>
  );
};

export default CategoryRadioSelect;
