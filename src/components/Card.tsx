import { useEffect, useState } from 'react';
import { CategorySelect } from './CategorySelect';
import { Cell, Image, Button, Modal, Input, FileInput } from '@telegram-apps/telegram-ui';
import { ModalClose } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalClose/ModalClose';
import { ModalHeader } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalHeader/ModalHeader';
import { Icon28Close } from '@telegram-apps/telegram-ui/dist/icons/28/close';
import { Product } from '../types/Product';
import { updateProduct, deleteProduct, imageUrl } from '../api/api'; // Adjust the import path as needed
import WebApp from '@twa-dev/sdk';
import { useProductsStore } from '../store/productStore';
import '@telegram-apps/telegram-ui/dist/styles.css';

export const CardSection = ({ product, token }: { product: Product, token: string }) => {
  const [productData, setProductData] = useState(product);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [isSaveDisabled, setIsSaveDisabled] = useState(true);

  const { setReload } = useProductsStore();

  const handleInputChange = (key: keyof Product, value: string | number | File) => {
    if (typeof value === 'number') {
      if (value < 0) {
        value = 0;
      }
      if (key === 'discount' && value > productData.price) {
        value = productData.price;
      }
    }
    setProductData(prevData => ({
      ...prevData,
      [key]: value
    }));
  };

  useEffect(() => {
    const { name, stock, price, discount, description, categoryId } = productData;
    setIsSaveDisabled(!name || stock === undefined || price === undefined || discount === undefined || !description || !categoryId);
  }, [productData]);

  const handleSave = async () => {
    if (isSaveDisabled) {
      return;
    }
    const formData = new FormData();
    formData.append('name', productData.name);
    formData.append('stock', productData.stock.toString());
    formData.append('price', productData.price.toString());
    formData.append('discount', productData.discount.toString());
    formData.append('description', productData.description);
    if (productData.image instanceof File) {
      formData.append('image', productData.image);
    }
    await updateProduct(productData.id, formData, token);
    setReload(true);
    console.log('Product updated successfully');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      handleInputChange('image', file);
      setImagePreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleDelete = () => {
    WebApp.showPopup({
      title: "Confirm Deletion",
      message: "Are you sure you want to delete this item?",
      buttons: [
        { id: 'ok', type: 'ok' },
        { id: 'cancel', type: 'cancel' },
      ],
    }, async (buttonId) => {
      if (buttonId === 'ok') {
        await deleteProduct(productData.id, token);
        console.log('Product deleted successfully');
        setReload(true); // Trigger reload in Products component
      }
    });
  };

  return (
    <Cell
      className='cell'
      before={<Image size={96} src={imageUrl + productData.imageUrl} />}
      description={productData.description}
      style={{ padding: 25 }}
      after={
        <Modal
          trigger={<Button size="s">Edit</Button>}
          header={<ModalHeader after={<ModalClose><Icon28Close style={{color: 'var(--tgui--plain_foreground)'}} /></ModalClose>}>Only iOS header</ModalHeader>}
        >
        <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
          <FileInput
            label="Add photo"
            onChange={handleFileChange}
          />
          {imagePreviewUrl && (
            <Image
              style={{padding: 20}}
              src={imagePreviewUrl}
              size={96}
              fallbackIcon={<Icon28Close />}
            />
          )}
        </div>
          <CategorySelect isForCreate={false} productdata={productData} onSelect={(categoryId: any) => handleInputChange('categoryId', categoryId)} />
          <Input header="Product Name" value={productData.name} placeholder="Product name" onChange={e => handleInputChange('name', e.target.value)} />
          <Input type="number" min="0" header="Stock" value={productData.stock} placeholder="Stock number" onChange={e => handleInputChange('stock', Number(e.target.value))} />
          <Input type="number" min="0" header="Price" value={productData.price} placeholder="Dollars" onChange={e => handleInputChange('price', Number(e.target.value))} />
          <Input type="number" min="0" header="Discount" value={productData.discount} placeholder="Discount" onChange={e => handleInputChange('discount', Number(e.target.value))} />
          <Input header="Discounted Price" value={productData.price - productData.discount} placeholder="Discounted Price" readOnly />
          <Input header="Description" value={productData.description} placeholder="Product description" max={200} onChange={e => handleInputChange('description', e.target.value)} />
          <ModalClose>
            <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
              <Button style={{ margin: 10 }} size="s" onClick={handleSave} disabled={isSaveDisabled}>Save</Button>
              <Button style={{ margin: 10, backgroundColor: 'red' }} size="s" onClick={handleDelete}>Delete</Button>
            </div>
          </ModalClose>
        </Modal>
      }
    >
      {productData.name}
    </Cell>
  );
};
