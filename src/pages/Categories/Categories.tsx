// Categories.tsx

import { useEffect } from 'react';
import { ButtonCell, Cell, List, Section } from '@telegram-apps/telegram-ui';
import { IconCirclePlus } from '@tabler/icons-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BackButton } from '@twa-dev/sdk/react';
import { useCategoriesStore } from '../../store/categoriesStore';
import '@telegram-apps/telegram-ui/dist/styles.css';
import { useShopStore } from '../../store/shopInfoStore';

export const Categories = () => {
  const { categories, loadCategories } = useCategoriesStore();
  const navigate = useNavigate();
  const location = useLocation();

  const shopId = useShopStore((state) => state.shopId);

  useEffect(() => {
    loadCategories(shopId);
  }, [loadCategories, shopId]);

  // Check if the current route is for category selection
  const isForSelection = location.pathname.includes('/select-category');

  const handleCategorySelect = (categoryId: number) => {
    if (isForSelection) {
      // Navigate back to the product edit page with the selected category
      navigate('/editproduct', { state: { selectedCategoryId: categoryId } });
    } else {
      // Navigate to the edit category page
      navigate(`/editcategory/${categoryId}`);
    }
  };

  return (
    <List className="p-3">
      <BackButton onClick={() => navigate('/dashboard')} />
      <Section>
        {!isForSelection && (
          <ButtonCell
            before={<IconCirclePlus />}
            onClick={() => navigate('/addcategory')}
          >
            Create Ad
          </ButtonCell>
        )}

        {categories.map((category) => (
          <Cell
            className="cell"
            key={category.id}
            onClick={() => handleCategorySelect(category.id)}
          >
            {category.name}
          </Cell>
        ))}
      </Section>
    </List>
  );
};

export default Categories;
