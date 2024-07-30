import React, { ChangeEvent, useEffect, useState } from 'react';
import { List, Pagination, Section, SegmentedControl, Spinner } from '@telegram-apps/telegram-ui';
import { CardSection } from '../../components/Card';
import { CategoryFilter } from '../../components/CategoryFilter';
import { useShopStore } from '../../store/shopInfoStore';
import { useProductsStore } from '../../store/productStore';
import { useNavigate } from 'react-router-dom';
import { BackButton } from '@twa-dev/sdk/react';
import '@telegram-apps/telegram-ui/dist/styles.css';
import './Product.css';
import { SegmentedControlItem } from '@telegram-apps/telegram-ui/dist/components/Navigation/SegmentedControl/components/SegmentedControlItem/SegmentedControlItem';
import { fetchCategories } from '../../api/api';
import BigButton from '../../components/BigButton/BigButton';

export const Products: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [segment, setSegment] = useState("all");

  const navigate = useNavigate();
  const shopId = useShopStore((state) => state.shopId);

  const {
    reload,
    products,
    loadProducts,
    isError,
    isLoading,
    totalQuantity,
    setSelectedCategoryId
  } = useProductsStore();

  // Load products when segment, category, or page changes
  useEffect(() => {
    if(segment === "all") {
      loadProducts(shopId, currentPage, '', '');
    }
  }, [loadProducts, currentPage, shopId, segment]);

  // Fetch categories when the segment changes to "other"
  useEffect(() => {
    if(segment === "other") {
      const loadCategories = async () => {
        try {
          const data = await fetchCategories(shopId);
          console.log('Fetched categories:', data);
        } catch (error) {
          console.error('Failed to fetch categories:', error);
        }
      };

      loadCategories();
    }
  }, [segment, shopId, reload]);

  // Update total pages when products are loaded
  useEffect(() => {
    if (!isLoading) {
      setTotalPages(Math.ceil(totalQuantity / 4));
    }
  }, [isLoading, totalQuantity]);

  const handleSegmentChange = (segment: string) => {
    setSegment(segment);
    setSelectedCategory(''); // Reset selected category when segment changes
    setCurrentPage(1); // Reset to the first page
  };

  const handleCategorySelect = (categoryId: number) => {
    if (categoryId !== 0) {
      navigate(`/productsbycategory/${categoryId}`);
    }
  };

  if (isLoading) {
    return <div className='flex justify-center items-center h-screen'><Spinner size='l' /></div>;
  }

  return (
    <List>
      <BackButton onClick={() => navigate('/dashboard')} />

      <div className='m-3'>
        <SegmentedControl className='bg-tg-bg'>
          <SegmentedControlItem
            onClick={() => handleSegmentChange("all")}
            selected={segment === "all"}
          >
            All Products
          </SegmentedControlItem>
          <SegmentedControlItem
            onClick={() => handleSegmentChange("other")}
            selected={segment === "other"}
          >
            By Categories
          </SegmentedControlItem>
        </SegmentedControl>
      </div>

      <Section>
        {segment === 'all' && products.map(product => (
          <CardSection key={product.id} product={product} />
        ))}

        {segment === 'other' && (
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelect={handleCategorySelect}
          />
        )}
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
          onChange={(_event: ChangeEvent<unknown>, page: number) => setCurrentPage(page)}
        />
      </div>
      
      <BigButton
        touched={true}
        text="Add new product"
        handleSave={() => {
          navigate('/addproduct');
          setSelectedCategoryId(0);
        }}
      />
    </List>
  );
};

export default Products;
