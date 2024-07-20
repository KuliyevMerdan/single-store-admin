import { ReactNode } from 'react';
import { Cell, Divider, IconContainer, List } from '@telegram-apps/telegram-ui';
import { useNavigate } from 'react-router-dom';
import '@telegram-apps/telegram-ui/dist/styles.css';
import Shop from '../assets/shop.svg'
import CategoriesSvg from '../assets/categories.svg';
import ProductSvg from '../assets/product.svg';
import OrderSvg from '../assets/order.svg';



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
      icon:  <Shop />,
      text: 'Shop Management',
      link: '/shop'
      },
      {
        id: 2,
        icon: <CategoriesSvg/>,
        text: 'Categories',
       link: '/categories'
      },
      {
         id: 3,
        icon: <ProductSvg />,
        text: 'Products',
        link: '/products'
      },
      {
        id: 4,
        icon: <OrderSvg/>,
        text: 'Orders',
        link: '/orders'
      }
  ];
            
  export const CellSection = () => {
      const navigate = useNavigate();        
    return (
      <List>
          {cells.map((cell) => (   
            <div>
              <Cell style={{height: '48px'}}
              className='cell'
              key={cell.id}
              before={<IconContainer>{cell.icon}</IconContainer>}
              onClick={()=>{navigate(cell.link)}}
            >
              {cell.text}
            </Cell>
            <Divider />
            </div>    
      ))}
    </List>
  )
};
