import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { List, Section, Pagination, Spinner } from '@telegram-apps/telegram-ui';

import { BackButton } from '@twa-dev/sdk/react';
import '@telegram-apps/telegram-ui/dist/styles.css';
import { useProductsStore } from '../../../store/productStore';
import CardSection from '../../../components/Card';
import { useShopStore } from '../../../store/shopInfoStore';

export const ProductByCategory: React.FC = () => {
    const { categoryId } = useParams();


    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const navigate = useNavigate();
    const {
        loadProducts,
        products,
        isError,
        isLoading,
        totalQuantity,
    } = useProductsStore();

    const shopId = useShopStore((state) => state.shopId);

    useEffect(() => {
        if (categoryId) {
        loadProducts(shopId, currentPage, categoryId, '');
        }
    }, [categoryId, currentPage]);

    useEffect(() => {
        if (!isLoading) {
        setTotalPages(Math.ceil(totalQuantity / 4));
        }
    }, [isLoading, totalQuantity]);

    if (isLoading) {
        return <div className='flex justify-center items-center h-screen'><Spinner size='l' /></div>;
    }

    return (
        <List>
        <BackButton onClick={() => navigate(-1)} />

        <Section>
            {products.map(product => (
            <CardSection key={product.id} product={product} />
            ))}
        </Section>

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
            onChange={(_event: React.ChangeEvent<unknown>, page: number) => setCurrentPage(page)}
            />
        </div>
        </List>
    );
};


