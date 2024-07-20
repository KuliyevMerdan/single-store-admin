import { List, Section } from "@telegram-apps/telegram-ui";
import CustomInput from "../../../components/CustomInput";
import { BackButton } from "@twa-dev/sdk/react";
import { useNavigate } from "react-router-dom";

export const UserName = ({storeType, handleStoreTypeChangeCallback } : any) => {
    const  navigate = useNavigate();
    return (    
        <List>
        <BackButton onClick={() => navigate('/shop')} />
        <Section 
        header="Write your Start Username"
        >
          <CustomInput
            type="text"
            name='@username'
            placeholder='link'
            value={storeType}
            onChange={handleStoreTypeChangeCallback}
            >
            </CustomInput>

        </Section>
        <p className="text-tg-hint text-left px-5 text-sm">Enter your username. Customers will be able to message you.</p>
        </List> 
    );
}