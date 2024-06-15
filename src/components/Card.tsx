import { useState } from 'react';
import { Cell, Image, Button, Modal, Input } from '@telegram-apps/telegram-ui';
import { ModalClose } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalClose/ModalClose';
import { ModalHeader } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalHeader/ModalHeader';
import '@telegram-apps/telegram-ui/dist/styles.css';
import { Icon28Close } from '@telegram-apps/telegram-ui/dist/icons/28/close';
import { Product } from '../types/Product';
import { updateProduct } from '../api'; // Adjust the import path as needed

export const CardSection = ({ product, token }: { product: Product, token: string }) => {
  const [productData, setProductData] = useState(product);

  const handleInputChange = (key: keyof Product, value: string | number) => {
    setProductData(prevData => ({
      ...prevData,
      [key]: value
    }));
  };
  token="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3MTg1MzYwOTUsImlhdCI6MTcxODQ0OTY5NSwidXNlcl9pZCI6M30.hCTATySXPrwKCawDCVxXHmXCL7l5JGp2gW-gkSHXtfc"

  const handleSave = async () => {
    const formData = new FormData();
    formData.append('name', productData.name);
    formData.append('stock', productData.stock.toString());
    formData.append('price', productData.price.toString());
    formData.append('discount', productData.discount.toString());
    formData.append('description', productData.description);

    try {
      await updateProduct(productData.id, formData, token);
      console.log('Product updated successfully');
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  return (
    <Cell
      before={<Image size={96} src={productData.imageUrl} />}
      description={productData.description}
      style={{ padding: 25 }}
      after={
        <Modal 
          trigger={<Button size="s" >Edit</Button>} 
          header={<ModalHeader after={<ModalClose><Icon28Close style={{color: 'var(--tgui--plain_foreground)'}} /></ModalClose>}>Only iOS header</ModalHeader>}
        >
          <Input header="Product Name" value={productData.name} placeholder="Product name" onChange={e => handleInputChange('name', e.target.value)} />
          <Input header="Stock" value={productData.stock} placeholder="Stock number" onChange={e => handleInputChange('stock', Number(e.target.value))} />
          <Input header="Price" value={productData.price} placeholder="Dollars" onChange={e => handleInputChange('price', Number(e.target.value))} />
          <Input header="Discount" value={productData.discount} placeholder="Discount" onChange={e => handleInputChange('discount', Number(e.target.value))} />
          <Input header="Description" value={productData.description} placeholder="Product description" max={200} onChange={e => handleInputChange('description', e.target.value)} />
          <ModalClose><Button size="s" onClick={handleSave}>Save</Button></ModalClose>
        </Modal>
      }
    >
      {productData.name}
    </Cell>
  );
};
