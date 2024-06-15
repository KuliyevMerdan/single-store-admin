import { useState } from 'react';

import { Banner,  Avatar, InlineButtons, List,  Textarea, Button } from '@telegram-apps/telegram-ui';
import { InlineButtonsItem } from '@telegram-apps/telegram-ui/dist/components/Blocks/InlineButtons/components/InlineButtonsItem/InlineButtonsItem';
//import {} from '@telegram-apps/telegram-ui/dist/components/Form/'

import '@telegram-apps/telegram-ui/dist/styles.css';
import { IconCheck, IconEditCircle, IconUserCircle } from '@tabler/icons-react';

export const ShopInfo = () => {
    const [value, setValue] = useState('');

    return(
        <>
        <List  style={{background: 'var(--tgui--secondary_bg_color)'
    }}>
        <Banner
            background={<img alt="Nasa streams" src="https://www.nasa.gov/wp-content/uploads/2023/10/streams.jpg?resize=1536,864" style={{width: '100%'}}/>}
            header="Shop Name"
            type="section"
        >
            <Avatar
            size={96}
            src="https://avatars.githubusercontent.com/u/84640980?v=4"
            />
        </Banner>
    
        <InlineButtons mode="bezeled"  style={{padding: 25}}>
            <InlineButtonsItem text="Edit Banneer">
                 <IconEditCircle />
            </InlineButtonsItem>
            <InlineButtonsItem text="Edit Logo">
                 <IconUserCircle />
            </InlineButtonsItem>
        </InlineButtons>
    
        <Textarea 
        status="focused" header="Change Your Shop Description" 
        style={{ display: "flex", width: '100%', height: '14em'}}
        placeholder="Shop Description" 
        value={value} onChange={e => setValue(e.target.value)}>
        </Textarea>
        <div style={{display: 'flex', justifyContent: 'flex-end'}}>
            <Button  style={{ width:'4em', marginRight: '1em', marginBottom: '1em' }}Component="div"
                onClick={() => setValue('')}>
                <IconCheck />
            </Button>  
        </div>
        </List>
        </>   
    )
}