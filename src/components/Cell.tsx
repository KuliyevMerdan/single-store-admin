import { ReactNode } from 'react';
import { Cell, IconContainer, List } from '@telegram-apps/telegram-ui';
import { useNavigate } from 'react-router-dom';
import {  IconBrandSuperhuman, IconCategoryPlus,  IconPackageExport, IconShoppingBag } from '@tabler/icons-react';


type CellProps = {
  id: number;
  icon: ReactNode;
  text: string;
  subtitle?: string;
  link: string;
  }
  
  const cells: CellProps[] = [
    {
      id: 1,
      icon: < IconShoppingBag/>,
      text: 'Shop Management',
      subtitle: 'Manage your shop settings',
      link: '/shop'
      },
      {
        id: 2,
        icon: <IconCategoryPlus/>,
        text: 'Categories',
        subtitle: 'Manage product categories',
        link: '/categories'
        },
        {
          id: 3,
          icon: <IconBrandSuperhuman />,
          text: 'Products',
          subtitle: 'Manage your products',
          link: '/products'
          },
          {
            id: 4,
            icon: <IconPackageExport/>,
            text: 'Orders',
            subtitle: 'Manage customer orders',
            link: '/orders'
            }
            ];
            
            export const CellSection = () => {
              const navigate = useNavigate();
              
              return (
                <List
                style={{
                  background: 'var(--tgui--secondary_bg_color)',
                  padding: 10
                  }}
                  >
          {cells.map((cell) => (
        <Cell
          key={cell.id}
          before={<IconContainer>{cell.icon}</IconContainer>}
          subtitle={cell.subtitle}
          onClick={()=>{navigate(cell.link)}}
        >
          {cell.text}
        </Cell>
      ))}
  </List>
  )
};
