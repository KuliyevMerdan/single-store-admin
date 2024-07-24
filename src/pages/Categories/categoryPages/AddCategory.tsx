import { Section } from "@telegram-apps/telegram-ui"
import CustomInput from "../../../components/CustomInput"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { BackButton } from "@twa-dev/sdk/react"
import { useShopStore } from "../../../store/shopInfoStore"
import { useUserStore } from "../../../store/userStore"
import { createCategory } from "../../../api/api"
import BigButton from "../../../components/BigButton/BigButton"

export const AddCategory = () => {
    const [categoryName, setCategoryName] = useState('')
    const [touched, setTouched] = useState(false)
    const navigate = useNavigate()
    const shopId = useShopStore(state => state.shopId)
    const token = useUserStore(state => state.userCredentials.accessToken)

    useEffect(() => {
        if (categoryName == '') {
            setTouched(false)
        } else {
            setTouched(true)
        }
    }, [categoryName])

    const handleSubmit = async () => {
        if (categoryName) {
            const categoryData={
                shopId,
                name: categoryName
            }
            const response = await createCategory(categoryData, token)
            if (response !== 'error') {
                navigate('/categories')
            }
        }    
    }
    return (
        <>
        <Section 
        >
            <BackButton onClick={() => navigate('/categories')} />
            <CustomInput
            type="text"
            name="Category"
            placeholder="Category Name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            >
            </CustomInput>
            
        </Section>
        <p className="text-tg-hint text-left pt-2 px-5 text-sm">Enter category name.</p>
        <BigButton text="Submit" touched={touched} handleSave={handleSubmit} />
        </>
    )
}