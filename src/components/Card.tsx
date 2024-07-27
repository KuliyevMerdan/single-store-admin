import { Cell, Image, IconButton } from '@telegram-apps/telegram-ui';
import { Product } from '../types/Product';
import { imageUrl } from '../api/api'; // Ensure the import path is correct
import '@telegram-apps/telegram-ui/dist/styles.css';
import { useNavigate } from 'react-router-dom';
import { Icon24ChevronRight } from '@telegram-apps/telegram-ui/dist/icons/24/chevron_right'

export const CardSection = ({ product }: { product: Product }) => {
  const navigate = useNavigate();

  return (
    <Cell
      className='cell'
      before={
        <Image 
          size={96} 
          src={imageUrl + product.imageUrl} 
          alt={product.name} // Add alt text for accessibility
        />
      }
      description={product.description}
      style={{ padding: 25 }}
      after={
        <IconButton 
          size="m" 
          mode='outline'
          style={{ marginLeft: 10 }} // Adjust button size and margin for better alignment
          onClick={() => navigate(`/editproduct/${product.id}`)} // Use navigate function to go to the edit page
        >
          <Icon24ChevronRight/>
        </IconButton >
      }
    >
      {product.name}
    </Cell>
  );
};

export default CardSection;
