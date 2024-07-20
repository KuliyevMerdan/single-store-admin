import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Banner, Avatar, List, Section, Cell } from '@telegram-apps/telegram-ui';
import { BackButton } from '@twa-dev/sdk/react';
import SpinnerFull from '../../components/SpinnerFull/SpinnerFull';
import CustomInput from '../../components/CustomInput';
import { useUserStore } from '../../store/userStore';
import { useShopStore } from '../../store/shopInfoStore';
import '@telegram-apps/telegram-ui/dist/styles.css';
import AutoResizableTextarea from '../../components/ScaleTextarea';
import BigButton from '../../components/BigButton/BigButton';

export const ShopInfo = () => {
  const [touched, setTouched] = useState(false);

  const {
    description,
    avatarSrc,
    shopName,
    location,
    handleNameUpdate,
    handleDescriptionSubmit,
    fetchShopData,
    handleImageUpload,
    handleDescriptionChange,
    handleNameChange,
    isLoading,
    isError,
    shopId,
    initialShopName,
    initialDescription,
  } = useShopStore();

  const token = useUserStore((state) => state.userCredentials.accessToken);
  const userId = useUserStore((state) => state.userCredentials.userId);

  useEffect(() => {
    fetchShopData(userId, token);
  }, [fetchShopData, userId, token]);

  useEffect(() => {
    if (shopName !== initialShopName || description !== initialDescription) {
      setTouched(true);
    } else {
      setTouched(false);
    }
  }, [shopName, description, initialShopName, initialDescription]);

  const handleSave = useCallback(() => {
    if (shopName !== initialShopName) {
      handleNameUpdate(shopId, shopName, token);
    }
    if (description !== initialDescription) {
      handleDescriptionSubmit(shopId, description, token);
    }
  }, [shopName, initialShopName, description, initialDescription, handleNameUpdate, handleDescriptionSubmit, shopId, token]);

  const navigate = useNavigate();

  if (isLoading) {
    return <SpinnerFull />;
  }

  if (isError) {
    return <div>
       <BackButton onClick={() => navigate('/dashboard')} />
      Error loading shop info. Please try again later.
      </div>;
    
  }

  return (
    <>
      <div>
        <BackButton onClick={() => navigate('/dashboard')} />
        <List className="overflow-x-hidden h-screen">
          <Banner
            background={<img alt="Nasa streams" src="https://www.nasa.gov/wp-content/uploads/2023/10/streams.jpg?resize=1536,864" style={{ width: '100%' }} />}
            header={shopName}
            type="section"
          >
          </Banner>
          <Section header="Profile">
            <CustomInput
              type="text"
              name="Shop Name"
              placeholder="Shop Name"
              value={shopName}
              onChange={handleNameChange}
            />
            <AutoResizableTextarea
              name="Shop Description"
              placeholder="Shop Description"
              value={description}
              onChange={handleDescriptionChange}
              maxHeight={200} // adjust as needed
            />
           
          </Section>

          <Section className='pt-3' header="Shop Info">
            <Cell onClick={() => navigate('/location')} after={<p className="text-tg-link">{location}</p>}>
              Location
            </Cell>
            <Cell onClick={() => navigate('/number')} after={<p className="text-tg-link">+99361224353</p>}>
              Number
            </Cell>
            <Cell onClick={() => navigate('/username')} after={<p className="text-tg-link">@username</p>}>
              Username
            </Cell>
          </Section>
        </List>
      </div>
      <BigButton text="Save" touched={touched} handleSave={handleSave} />
    </>
  );
};
