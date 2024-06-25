import { useEffect, useState } from 'react';
import { List, Modal, Section, Button, Input, FileInput, Image} from '@telegram-apps/telegram-ui';
import { CardSection } from '../../components/Card'
import {CategorySelect}  from '../../components/CategorySelect';
import { fetchProductsPage, createProduct } from '../../api';
import { useNavigate } from 'react-router-dom';
import { BackButton } from '@twa-dev/sdk/react';
import { Product } from '../../types/Product';
import { ModalHeader } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalHeader/ModalHeader';
import { ModalClose } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalClose/ModalClose';
import { Icon28Close } from '@telegram-apps/telegram-ui/dist/icons/28/close';
import '@telegram-apps/telegram-ui/dist/styles.css';

interface ProductsState {
  products: Product[];
  totalQuantity: number;
}

export const Products = (token : any) => {
  const [productsState, setProductsState] = useState<ProductsState>({ products: [], totalQuantity: 0 });
  const [inputValues, setInputValues] = useState({
    image: null,
    name: '',
    stock: 0,
    price: 0,
    discount: 0,
    description: '',
    categoryId: '',
  });
const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null); // Added image preview URL


  token= "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3MTg2OTkyNjcsImlhdCI6MTcxODYxMjg2NywidXNlcl9pZCI6NH0.PeCZovZ7xKLmQNdUeRLkPovIQ417qwDoUfCurMqUxhc"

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

  const handleInputChange = (field: string, value: any) => {
    setInputValues(prevValues => ({
      ...prevValues,
      [field]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      handleInputChange('image', e.target.files[0]);
      setImagePreviewUrl(URL.createObjectURL(file)); // Set image preview URL
    }
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append('name', inputValues.name);
    formData.append('price', String(inputValues.price));
    formData.append('discount', String(inputValues.discount));
    formData.append('description', inputValues.description);
    formData.append('publishStatus', 'true');
    formData.append('sale_status', 'true');
    formData.append('stock', String(inputValues.stock));
    formData.append('categoryId', String(inputValues.categoryId )); // Assuming static categoryId for now
    formData.append('shopId', '1'); // Assuming static shopId for now
    if (inputValues.image) {
      formData.append('image', inputValues.image);
    }
    createProduct(formData, token)

  };
  const navigate = useNavigate();
  
  return (
    <List>
      <BackButton onClick={() => navigate('/')} />
      <Section header="Manage Products">
        {productsState.products.map(product => (
          <CardSection key={product.id} product={product} token={""}
          />
        ))}
      </Section>

      <Section style={{ position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)' }}>
      <Modal 
      trigger={<Button size="l" stretched>Add a product</Button>}
      header={<ModalHeader after={<ModalClose><Icon28Close style={{color: 'var(--tgui--plain_foreground)'}} /></ModalClose>}>Only iOS header</ModalHeader>}
      >
        <div style={{display: 'flex', justifyContent: 'center', padding: 20}}>
        <FileInput
          label="Add photo"
          onChange={handleFileChange}
        />
        {imagePreviewUrl && (
          <Image
            src={imagePreviewUrl}
            size={96}
            fallbackIcon={<Icon28Close />}
          />
        )}
        </div>
        <CategorySelect onSelect={(categoryId: any) => handleInputChange('categoryId', categoryId)} />
        <Input header="Product Name"  placeholder="Product name" onChange={e => handleInputChange('name', e.target.value)} />
          <Input header="Stock"  placeholder="Stock number" onChange={e => handleInputChange('stock', Number(e.target.value))} />
          <Input header="Price"  placeholder="Dollars" onChange={e => handleInputChange('price', Number(e.target.value))} />
          <Input header="Discount"  placeholder="Discount" onChange={e => handleInputChange('discount', Number(e.target.value))} />
          <Input header="Description"  placeholder="Product description" max={200} onChange={e => handleInputChange('description', e.target.value)} />
          <ModalClose>
            <div style={{display: 'flex', justifyContent: 'center', padding: 20}}>
              <Button size="s" onClick={handleSubmit}>Submit</Button>
            </div>       
          </ModalClose>
      </Modal>
      </Section>
    </List>
    
  );
};
