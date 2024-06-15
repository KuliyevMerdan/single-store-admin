import { useEffect, useState } from 'react';
import { List, Section} from '@telegram-apps/telegram-ui';
import { CardSection } from '../../components/Card'
import { fetchProductsPage } from '../../api';
import { Product } from '../../types/Product';
import '@telegram-apps/telegram-ui/dist/styles.css';


interface ProductsState {
  products: Product[];
  totalQuantity: number;
}

export const Products = () => {
  const [productsState, setProductsState] = useState<ProductsState>({ products: [], totalQuantity: 0 });
  

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const { products, totalQuantity } = await fetchProductsPage();
        setProductsState({ products, totalQuantity });
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
    };

    loadProducts();
  }, []);

  return (
    <List>
      <Section header="Manage Products">
        {productsState.products.map(product => (
          <CardSection key={product.id} product={product} token={""}
          />
        ))}
        
      </Section>
    </List>
  );
};
