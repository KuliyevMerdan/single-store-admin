import  { useState } from 'react';
import { List, Section } from "@telegram-apps/telegram-ui";
import CustomInput from "../../../components/CustomInput";
import { useNavigate } from "react-router-dom";
import { BackButton } from "@twa-dev/sdk/react";

export const Number = () => {
    const [phoneNumber, setPhoneNumber] = useState('+993');
    const navigate = useNavigate();

    const handleInputChange = (e: any) => {
        const value = e.target.value;
        // Ensure the input starts with +993 and only contains digits afterwards
        if (value.startsWith('+993') && /^[+]?\d*$/.test(value)) {
            setPhoneNumber(value);
        }
    };

    return (
        <List>
            <BackButton onClick={() => navigate('/shop')} />
            <Section header="Write your Phone Number">
                <CustomInput
                    type="text"
                    name="PhoneNumber"
                    placeholder="+993"
                    value={phoneNumber}
                    onChange={handleInputChange}
                />                
            </Section>
            <p className="text-tg-hint text-left px-5 text-sm">Enter store contact number. Customers will be able to call you.</p>
        </List>
    );
};
