import { List, Section } from "@telegram-apps/telegram-ui";
import CustomInput from "../../../components/CustomInput";
import { useNavigate } from "react-router-dom";
import { BackButton } from "@twa-dev/sdk/react";

export const Location = () => {
    const navigate = useNavigate();
    const data = {storeType: " jk", handleAddressschange: () => {}};
    return (    
        <List>
            <BackButton onClick={() => navigate('/shop')} />
            <Section header="Write your address">
              <CustomInput
                type="text"
                name='Address'
                placeholder='Address'
                value={data.storeType}
                onChange={data.handleAddressschange}
                >
                </CustomInput>
            </Section>
            </List>
        );     
}