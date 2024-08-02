import { ReactNode } from 'react';
import { Cell, Divider, IconContainer, Section } from '@telegram-apps/telegram-ui';
import { useNavigate } from 'react-router-dom';
import '@telegram-apps/telegram-ui/dist/styles.css';
import Shop from '../assets/shop.svg'
import CategoriesSvg from '../assets/categories.svg';
import ProductSvg from '../assets/product.svg';
import OrderSvg from '../assets/order.svg';
import AnalyticsSvg from '../assets/analytics.svg'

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
    icon: <Shop />,
    text: 'Shop Management',
    link: '/shop'
  },
  {
    id: 2,
    icon: <CategoriesSvg />,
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
    icon: <OrderSvg />,
    text: 'Orders',
    link: '/orders'
  },
  {
    id: 5,
    icon : <AnalyticsSvg />,
    text: 'Analytics',
    link: '/analytics'
  }
];

export const CellSection = () => {
  const navigate = useNavigate();
  return (
    <Section>
      {cells.map((cell) => (
        <div key={cell.id}>  {/* Moved the key prop to this div */}
          <Cell
            style={{ height: '48px' }}
            className='cell'
            before={<IconContainer>{cell.icon}</IconContainer>}
            onClick={() => { navigate(cell.link) }}
          >
            {cell.text}
          </Cell>
          <Divider />
        </div>
      ))}
    </Section>
  )
};
