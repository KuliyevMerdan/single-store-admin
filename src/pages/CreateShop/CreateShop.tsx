import { Avatar, List, Section, Input,  Textarea, Button } from "@telegram-apps/telegram-ui";

import { useUserStore } from '../../store/userStore';
import { useShopStore } from "../../store/shopInfoStore";

import { IconUserCircle } from "@tabler/icons-react";

import '@telegram-apps/telegram-ui/dist/styles.css';


export const CreateShop = () => {

    const { description,
        imagePreviewUrl,
        shopName,
        handleSubmit,  
        setInputValue,
        setImagePreviewUrl,
        } = useShopStore();
        const token = useUserStore((state)=> state.userCredentials.accessToken)
        const tenantId = useUserStore((state)=> state.userCredentials.tenantId)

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

    return(
        <List>
            <label htmlFor="avatar-upload">
                <Avatar size={96} src={imagePreviewUrl} />
            </label>
            <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(event) => handleFileChange(event)}
              />

              <Button
                before={<IconUserCircle />}
                mode="filled"
                size="s"
                onClick={triggerImageUpload}
              >
                Add Logo
              </Button>
        <Section>  
             <Input
                status="focused"
                header="Input"
                placeholder="Shop Name"
                value={shopName}
                onChange={e => setInputValue('shopName', e.target.value)}
            />
            <Input
                status="focused"
                header="Input"
                placeholder="Location"
                value={shopName}
                onChange={e => setInputValue('location', e.target.value)}
            />

            <Textarea
              status="focused"
              header="Change Your Shop Description"
              style={{ display: "flex", width: '100%', height: '10em' }}
              placeholder="Shop Description"
              value={description}
              onChange={e => setInputValue('description', e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                style={{ width: '4em', marginRight: '1em', marginBottom: '1em' }}
                Component="div"
                onClick={() => handleSubmit(token, tenantId)}
              >
              </Button>
            </div>
        </Section>
        </List>
    )
} 