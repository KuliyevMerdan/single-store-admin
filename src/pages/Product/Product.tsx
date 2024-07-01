import React, { ChangeEvent, useEffect, useState } from 'react';
import { List, Modal, Section, Button, Input, FileInput, Image, Pagination } from '@telegram-apps/telegram-ui';
import { CardSection } from '../../components/Card';
import { CategorySelectForCreate } from '../../components/CategorySelectForCreate';
import { useNavigate } from 'react-router-dom';
import { BackButton } from '@twa-dev/sdk/react';
import { ModalHeader } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalHeader/ModalHeader';
import { ModalClose } from '@telegram-apps/telegram-ui/dist/components/Overlays/Modal/components/ModalClose/ModalClose';
import { Icon28Close } from '@telegram-apps/telegram-ui/dist/icons/28/close';

import { useUserStore } from '../../store/userStore';
import { useProductsStore } from '../../store/productStore';
import WebApp from '@twa-dev/sdk';

import '@telegram-apps/telegram-ui/dist/styles.css';
import './Product.css';

export const Products: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();
  const token = useUserStore((state) => state.userCredentials.accessToken);
  const shopId = useUserStore((state) => state.shopId);

  const {
    inputValues,
    reload,
    setReload,
    products,
    imagePreviewUrl,
    loadProducts,
    isError,
    isLoading,
    setInputValue,
    setImagePreviewUrl,
    handleSubmit,
    totalQuantity
  } = useProductsStore();

  useEffect(() => {
    loadProducts(shopId, 1, '', '');
  }, [loadProducts, shopId, reload]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setInputValue('image', file);
      setImagePreviewUrl(URL.createObjectURL(file));
    }
  };

  useEffect(() => {
    if (!isLoading) {
      setTotalPages(Math.ceil(totalQuantity / 4));
    }
  }, [isLoading, totalQuantity]);

  const handleProductSubmit = async () => {
    if (inputValues.name && inputValues.stock && inputValues.price && inputValues.categoryId && inputValues.description && inputValues.image) {
      await handleSubmit(shopId, token);
      setReload(true);
    } else {
      WebApp.showAlert("Please fill out all fields.");
    }
  };

  useEffect(() => {
    if (reload) {
      setReload(false);
    }
  }, [reload]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <List>
      <BackButton onClick={() => navigate('/dashboard')} />
      <Section header="Manage Products">
        {products.map(product => (
          <CardSection key={product.id} product={product} token={token} />
        ))}
        {isError && (
          <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--tg-theme-text-color)' }}>
            Error loading products
          </div>
        )}
        <div className="pagination-section">
          <Pagination
            count={totalPages}
            boundaryCount={0}
            defaultPage={currentPage}
            siblingCount={0}
            onChange={(_event: ChangeEvent<unknown>, page: number) => setCurrentPage(page)}
          />
        </div>
      </Section>
      <Section style={{ position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)' }}>
        <Modal
          trigger={<Button size="l" stretched>Add a product</Button>}
          header={<ModalHeader after={<ModalClose><Icon28Close style={{ color: 'var(--tgui--plain_foreground)' }} /></ModalClose>}>Only iOS header</ModalHeader>}
        >
          <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
            <FileInput label="Add photo" onChange={handleFileChange} />
            {imagePreviewUrl && (
              <Image
              style={{padding: 20}}
                src={imagePreviewUrl}
                size={96}
                fallbackIcon={<Icon28Close />}
              />
            )}
          </div>
          <CategorySelectForCreate onSelect={(categoryId: number) => { setInputValue('categoryId', categoryId); }} />
          <Input header="Product Name" placeholder="Product name" onChange={e => setInputValue('name', e.target.value)} />
          <Input header="Stock" placeholder="Stock number" onChange={e => setInputValue('stock', Number(e.target.value))} />
          <Input header="Price" placeholder="Dollars" onChange={e => setInputValue('price', Number(e.target.value))} />
          <Input header="Discount" placeholder="Discount" onChange={e => setInputValue('discount', Number(e.target.value))} />
          <Input header="Description" placeholder="Product description" max={200} onChange={e => setInputValue('description', e.target.value)} />
          <ModalClose>
            <div style={{ display: 'flex', justifyContent: 'center', padding: 20 }}>
              <Button size="s" onClick={handleProductSubmit}>Submit</Button>
            </div>
          </ModalClose>
        </Modal>
      </Section>
    </List>
  );
};

export default Products;
