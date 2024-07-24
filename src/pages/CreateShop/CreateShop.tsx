import { Avatar, List, Section, Input,  Button, Textarea } from "@telegram-apps/telegram-ui";
import { useUserStore } from '../../store/userStore';
import { useShopStore } from "../../store/shopInfoStore";
import { IconUserCircle } from "@tabler/icons-react";
import { useNavigate } from 'react-router-dom';
import '@telegram-apps/telegram-ui/dist/styles.css';
import { useEffect } from "react";

export const CreateShop = () => {
  const {
    imagePreviewUrl,
    shopValues,
    handleSubmit,  
    setInputValue,
    setImagePreviewUrl,
  } = useShopStore();
  const token = useUserStore((state) => state.userCredentials.accessToken);
  const userId = useUserStore((state) => state.userCredentials.userId);
 

  const createSuccess = useShopStore((state) => state.createSuccess);
  const createdId = useShopStore((state) => state.createdId);
  const setShopId = useShopStore((state) => state.setShopId);

  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setInputValue('image', file);
      setImagePreviewUrl(URL.createObjectURL(file));
    }
  };

  const triggerImageUpload = () => {
    const avatarUpload = document.getElementById('avatar-upload');
    if (avatarUpload) {
      avatarUpload.click();
    }
  };
  const handleShopSubmit = () => {
    handleSubmit(token, userId);
    console.log("userCredentials is",useUserStore((state) => state.userCredentials))
  }

  useEffect(() => {
    if (createSuccess === true && createdId !== 0) {
      setShopId(createdId)
      navigate('/dashboard')
    }
  }, [createSuccess]);

  return (
    <List>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
      <label htmlFor="avatar-upload">
        <Avatar size={96} src={imagePreviewUrl} style={{ marginBottom: '10px', }}/>
      </label>
      <input 
        id="avatar-upload"
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={(event) => handleFileChange(event)}
      />

      <Button
        style={{ padding: '5px' }}
        before={<IconUserCircle />}
        mode="filled"
        size="s"
        onClick={triggerImageUpload}
      >
        Add Logo
      </Button>
      </div>
      <Section>  
        <Input
          status="focused"
          header="Shop Name"
          placeholder="Shop Name"
          value={shopValues.shopName}
          onChange={(e) => setInputValue('shopName', e.target.value)}
        />
        <Input
          status="focused"
          header="Location"
          placeholder="Location"
          value={shopValues.location}
          onChange={(e) => setInputValue('location', e.target.value)}
        />

        <Textarea
          status="focused"
          header="Change Your Shop Description"
          style={{ display: "flex", width: '100%', height: '10em', marginBottom: '10px' }}
          placeholder="Shop Description"
          value={shopValues.description}
          onChange={(e) => setInputValue('description', e.target.value)}
        />
        {/* <AutoResizableTextarea
        
        ></AutoResizableTextarea> */}

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Button
            size="l"
          onClick={() => {handleShopSubmit()}}
          >
            Submit
          </Button>
        </div>
      </Section>
    </List>
  );
}
