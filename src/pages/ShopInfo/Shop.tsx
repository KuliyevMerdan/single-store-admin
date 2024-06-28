import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Banner, Avatar, InlineButtons, List, Textarea, Button, Input, Tappable } from '@telegram-apps/telegram-ui';
import { InlineButtonsItem } from '@telegram-apps/telegram-ui/dist/components/Blocks/InlineButtons/components/InlineButtonsItem/InlineButtonsItem';
import { BackButton } from '@twa-dev/sdk/react';
import { IconCheck, IconEditCircle, IconUserCircle } from '@tabler/icons-react';

import { useUserStore } from '../../store/userStore';
import { useShopStore } from '../../store/shopInfoStore';
import SpinnerFull from '../../components/SpinnerFull/SpinnerFull';

import '@telegram-apps/telegram-ui/dist/styles.css';

export const ShopInfo = ({ shopId }: { shopId: any }) => {
  const {
    description,
    avatarSrc,
    shopName,
    showInput,
    loadShopInfo,
    handleImageUpload,
    handleDescriptionChange,
    handleNameChange,
    handleNameUpdate,
    handleButtonClick,
    isLoading,
    isError,
  } = useShopStore();

  const token = useUserStore((state) => state.userCredentials.accessToken);

  useEffect(() => {
    loadShopInfo(shopId);
  }, [loadShopInfo, shopId]);

  const triggerImageUpload = () => {
    const avatarUpload = document.getElementById('avatar-upload');
    if (avatarUpload) {
      avatarUpload.click();
    }
  };

  const navigate = useNavigate();

  if (isLoading) {
    return <SpinnerFull />;
  }

  if (isError) {
    return <div>Error loading shop info. Please try again later.</div>;
  }

  return (
    <>
      <BackButton onClick={() => navigate('/dashboard')} />
      <List>
        <Banner
          background={<img alt="Nasa streams" src="https://www.nasa.gov/wp-content/uploads/2023/10/streams.jpg?resize=1536,864" style={{ width: '100%' }} />}
          header={shopName}
          type="section"
        >
          <label htmlFor="avatar-upload">
            <Avatar size={96} src={avatarSrc} />
          </label>
          <input
            id="avatar-upload"
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={(event) => handleImageUpload(event, shopId, token)}
          />
        </Banner>

        <InlineButtons mode="bezeled" style={{ padding: 25 }}>
          <InlineButtonsItem text="Edit Name" onClick={handleButtonClick}>
            <IconEditCircle />
          </InlineButtonsItem>
          <InlineButtonsItem text="Edit Logo" onClick={triggerImageUpload}>
            <IconUserCircle />
          </InlineButtonsItem>
        </InlineButtons>

        {showInput && (
          <Input
            status="focused"
            header="Input"
            placeholder="Shop Name"
            value={shopName}
            onChange={(e) => handleNameChange(e)}
            after={<Tappable Component="div" style={{ display: 'flex' }} onClick={() => handleNameUpdate({ target: { value: shopName } }, shopId, token)}><IconCheck /></Tappable>}
          />
        )}

        <Textarea
          status="focused"
          header="Change Your Shop Description"
          style={{ display: 'flex', width: '100%', height: '10em' }}
          placeholder="Shop Description"
          value={description}
          onChange={(e) => handleDescriptionChange(e, shopId, token)}
        />

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            style={{ width: '4em', marginRight: '1em', marginBottom: '1em' }}
            Component="div"
            onClick={() => handleDescriptionChange({ target: { value: description } }, shopId, token)}
          >
            <IconCheck />
          </Button>
        </div>
      </List>
    </>
  );
};
