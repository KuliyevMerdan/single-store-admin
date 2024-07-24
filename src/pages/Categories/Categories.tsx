import { useEffect } from 'react';
import {  ButtonCell, Cell, List, Section } from '@telegram-apps/telegram-ui';
import { IconCirclePlus } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import { BackButton } from '@twa-dev/sdk/react';
import { useCategoriesStore } from '../../store/categoriesStore';
import '@telegram-apps/telegram-ui/dist/styles.css';
import { useShopStore } from '../../store/shopInfoStore';

export const Categories = () => {
  const { categories, loadCategories } = useCategoriesStore();
  const navigate = useNavigate();

  const shopId = useShopStore((state) => state.shopId);

  //let addValue = categoryValue;

  useEffect(() => {
    loadCategories(shopId);
  }, [loadCategories, shopId]);

  return (
    <List className='p-3'>
      <BackButton onClick={() => navigate('/dashboard')} />
      <Section>
      <ButtonCell 
      before={<IconCirclePlus />}
      onClick={() => navigate('/addcategory')}
      >
          Create Ad
      </ButtonCell>

     {categories.map((category) => (
          <Cell
            className="cell"
            key={category.id}
            onClick={() => navigate(`/editcategory/${category.id}`)}
          >
            {category.name}
          </Cell>
        ))}       
      </Section>
      
    </List>
  );
};
